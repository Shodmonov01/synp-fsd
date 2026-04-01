const moduleFederationConfig = {
  name: 'synp_fsd',
  filename: 'remoteEntry.js',
  manifest: true,
  dts: false,
  exposes: {
    './App': './src/app/App.tsx',
  },
  shared: {
    react: {
      singleton: true,
      requiredVersion: false,
    },
    'react-dom': {
      singleton: true,
      requiredVersion: false,
    },
    '@chakra-ui/react': {
      singleton: true,
      requiredVersion: false,
    },
    '@emotion/react': {
      singleton: true,
      requiredVersion: false,
    },
    '@emotion/styled': {
      singleton: true,
      requiredVersion: false,
    },
    'framer-motion': {
      singleton: true,
      requiredVersion: false,
    },
  },
} as const;

export default moduleFederationConfig;
