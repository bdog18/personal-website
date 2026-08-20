// Styles
import '@mdi/font/css/materialdesignicons.css';
import 'vuetify/styles';

// Vuetify
import { createVuetify } from 'vuetify';

export default createVuetify({
  // Vuetify defaults `mobile` to anything under lg (1280px), which would push
  // small laptops into the collapsed-drawer layout. md (960px) is where this
  // layout actually runs out of room for a permanent drawer.
  display: {
    mobileBreakpoint: 'md',
  },

  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          background: '#e8ebf0', // Soft muted gray-blue (gentler than pure white)
          surface: '#d8dde4', // Balanced light gray-blue for cards
          primary: '#0457f1', // Vivid deep blue (emphasis, links)
          secondary: '#6494ed', // Cornflower blue (buttons, highlights)
          accent: '#d1d1cc', // Cool light gray (subtle highlights)
        },
      },
      dark: {
        dark: true,
        colors: {
          background: '#1a1f2a', // Dark navy-gray (not pure black)
          surface: '#2b3240', // Charcoal with subtle blue tone
          primary: '#12429b', // Navy blue (buttons, highlights)
          secondary: '#0e61fb', // Bright royal blue (emphasis, links)
          accent: '#33332e', // Charcoal gray (subtle highlights)
        },
      },
    },
  },
});
