const { defineConfig } = require('@vue/cli-service');

// Dev-server host/port/TLS default to the deployed configuration. They are only
// overridden when DEV_SERVER_* are set explicitly, which the "serve:local" script
// does -- binding :80 requires root on Linux. Deliberately NOT reading PORT/HOST,
// since the hosting platform injects those and would silently change the
// deployed bind address.
const port = Number(process.env.DEV_SERVER_PORT) || 80;
const useHttps = process.env.DEV_SERVER_HTTPS !== 'false';

module.exports = defineConfig({
  transpileDependencies: ['vuetify'],

  devServer: {
    host: '0.0.0.0',
    port,
    allowedHosts: ['www.brendenrunion.com', 'brendenrunion.com', 'localhost'],
    server: useHttps ? 'https' : 'http',
  },

  pluginOptions: {
    vuetify: {},
  },
});
