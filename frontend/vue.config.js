const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: ['vuetify'],

  devServer: {
    host: '0.0.0.0',  // Listen on all network interfaces
    port: 80,        // Ensure the correct port is exposed
    allowedHosts: [
      'www.brendenrunion.com',  // Add the custom domain here
      'brendenrunion.com'       // You can also add the non-www version if needed
    ],
    server: 'https', 
  },

  pluginOptions: {
    vuetify: {
			// https://github.com/vuetifyjs/vuetify-loader/tree/next/packages/vuetify-loader
		}
  }
});
