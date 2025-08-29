import { ApolloError } from '@apollo/client';
import { errorMessageToast } from './toastMessages';

export const errorHandler = ({ error, showToast }: { error: unknown; showToast?: Boolean }) => {
  let errorMessage = '';
  if (error instanceof ApolloError) {
    errorMessage = error.graphQLErrors.map((err) => err.message).join(', ');
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  if (showToast && errorMessage) {
    errorMessageToast(errorMessage);
  }
  return errorMessage;
};
