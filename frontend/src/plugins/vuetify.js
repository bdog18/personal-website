// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Vuetify
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'dark',
    themes: {
      light: {
        dark: false,
        colors: {
          text: '#00010f',
          background: '#fafaff',
          primary: '#2431e5',
          secondary: '#ed6d72',
          accent: '#fcb831',
        },
      },
      dark: {
        dark: true,
        colors: {
          background: '#000005',
          surface: '#000005',
          primary: '#1a27db',
          secondary: '#911216',
          accent: '#ce8a03',
        },
      },
    },
  },
});
