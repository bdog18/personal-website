const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: ['vuetify'],

  devServer: {
    host: '0.0.0.0',
    port: 80,
    allowedHosts: [
      'www.brendenrunion.com',
      'brendenrunion.com'
    ],
    server: 'https', 
  },

  pluginOptions: {
    vuetify: {
		}
  }
});
