import {
  ApolloClient,
  ApolloLink,
  createHttpLink,
  DefaultContext,
  FetchResult,
  GraphQLRequest,
  InMemoryCache,
  NextLink,
  Observable,
  Operation,
} from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import queryString from 'query-string';
import { REFRESH_TOKEN_MUTATION } from 'graphql/auth/refresh-token.mutation';
import { appEnv, ErrorTypes } from 'Lib/appConfig';
import { appStore } from 'Lib/appStore';
import appEmitter, { AppEmitTypes } from 'Lib/event-emitter';

const authLink = setContext((operation: GraphQLRequest, context: DefaultContext) => {
  const headers = context.headers;
  const store = appStore.get();
  const urlQuery = queryString.parse(location.search);

  if (operation.operationName === 'RefreshAccessToken') {
    return {
      headers: {
        ...headers,
      },
    };
  }

  if (operation.operationName === 'ResetPassword') {
    return {
      headers: {
        ...headers,
        authorization: `Bearer ${urlQuery.token}`,
      },
    };
  }

  if (
    !store.selectedWorkSpace &&
    store.currentUser &&
    store.listWorkspaceFetched &&
    operation.operationName !== 'AcceptInvitation'
  ) {
    appEmitter.emit(AppEmitTypes.NO_WORKSPACE_AVAILABLE);
  }

  return {
    headers: {
      ...headers,
      authorization: store.loginResponse ? `Bearer ${store.loginResponse.token}` : '',
      currentworkspaceid: store.selectedWorkSpace?.id || '',
    },
  };
});

const httpLink = createHttpLink({
  uri: `${appEnv.VITE_API_BASE_URL}/graphql`,
});

const refreshToken = async () => {
  const store = appStore.get();
  try {
    const refreshResolverResponse = await client.mutate({
      mutation: REFRESH_TOKEN_MUTATION,
      variables: {
        refreshAccessTokenInput: {
          refreshToken: store.loginResponse?.refreshToken || '',
        },
      },
    });

    const authResponse = {
      ...store.loginResponse,
      token: refreshResolverResponse.data?.refreshAccessToken.token || '',
      refreshToken: refreshResolverResponse.data?.refreshAccessToken.refreshToken || '',
    };

    store.loginResponse = authResponse as any;
    appStore.set(store);

    return refreshResolverResponse.data?.refreshAccessToken.token || '';
  } catch (err) {
    appEmitter.emit(AppEmitTypes.SESSION_EXPIRED, err);
  }
};

const refreshTokenObservable = (operation: Operation, forward: NextLink) =>
  new Observable<FetchResult<Record<string, any>>>((observer) => {
    (async () => {
      try {
        const accessToken = await refreshToken();

        operation.setContext(({ headers = {} }) => ({
          headers: {
            ...headers,
            authorization: accessToken ? `Bearer ${accessToken}` : '',
          },
        }));

        // Retry the failed request
        const subscriber = {
          next: observer.next.bind(observer),
          error: observer.error.bind(observer),
          complete: observer.complete.bind(observer),
        };

        forward(operation).subscribe(subscriber);
      } catch (err) {
        observer.error(err);
      }
    })();
  });

const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
  if (graphQLErrors && !networkError) {
    for (const err of graphQLErrors) {
      switch (err.extensions?.code) {
        case ErrorTypes.UNAUTHENTICATED:
          appEmitter.emit(AppEmitTypes.UNAUTHENTICATED);
          break;
        case ErrorTypes.TOKEN_EXPIRED:
          return refreshTokenObservable(operation, forward);
        case ErrorTypes.UNAUTHORIZED:
          appEmitter.emit(AppEmitTypes.UNAUTHORIZED);
          break;

        default:
          break;
      }
    }
  }

  if (networkError) {
    appEmitter.emit(AppEmitTypes.API_UN_AVAILABLE);
  }

  if (networkError) console.log(`[Network error]: ${networkError}`);
});

const client = new ApolloClient({
  link: ApolloLink.from([authLink, errorLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    query: {
      fetchPolicy: 'network-only',
    },
    mutate: {
      fetchPolicy: 'network-only',
    },
    watchQuery: {
      fetchPolicy: 'network-only',
    },
  },
});

export default client;
