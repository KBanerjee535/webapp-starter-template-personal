import { CodegenConfig } from '@graphql-codegen/cli';
import { appEnv } from './src/Lib/appConfig';

const config: CodegenConfig = {
  schema: appEnv.VITE_API_BASE_URL + '/graphql',
  documents: ['src/graphql/**/*.ts'],
  generates: {
    './src/gql/': {
      preset: 'client',
    },
  },
};

export default config;
