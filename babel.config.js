module.exports = {
    presets: ['module:metro-react-native-babel-preset'],
    plugins: [
        'react-native-reanimated/plugin',
        [
            'module-resolver',
            {
                root: ['./'],
                alias: {
                    '@src': './src',
                    '@assets': './src/assets',
                    '@components': './src/components',
                    '@constants': './src/constants',
                    '@routes': './src/routes',
                    '@screens': './src/screens',
                    '@styles': './src/styles',
                    '@textinputs': './src/components/TextInput',
                    '@button' : './src/components/Button',
                    '@translations': './src/translations',
                    '@redux': './src/redux',
                    '@providers': './src/providers',
                    'env-config': './src/env-config/config.js',
                    '@services': './src/services',
                    '@api': './src/api',
                    '@storage':'./src/storage'
                },
            },
        ],
        ['module:react-native-dotenv', {
            'envName': 'APP_ENV',
            'moduleName': '@env',
            'path': '.env',
            'blocklist': null,
            'allowlist': null,
            'safe': false,
            'allowUndefined': true,
            'verbose': false
        }],
    ],
};
