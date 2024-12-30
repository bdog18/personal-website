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
          background: '#F9FAFB', // Softer white for less strain
          surface: '#FFFFFF',
          primary: '#1E88E5', // Modern blue for primary
          secondary: '#FFC107', // Vibrant yellow
          error: '#D32F2F', // Stronger red
          info: '#1976D2', // Classic blue
          success: '#388E3C', // Slightly darker green
          warning: '#FBC02D', // Lighter yellow
          textPrimary: '#212121', // Darker text for contrast
          textSecondary: '#757575', // Subtle gray for secondary text
        },
      },
      dark: {
        dark: true,
        colors: {
          background: '#181818', // Slightly lighter than pure black for comfort
          surface: '#1E1E1E', // Elevated surfaces
          primary: '#90CAF9', // Softer blue for primary
          secondary: '#FFCC80', // Soft orange
          error: '#E57373', // Gentle red
          info: '#64B5F6', // Calming blue
          success: '#81C784', // Soft green
          warning: '#FFD54F', // Mellow yellow
          textPrimary: '#E0E0E0', // Light gray for readability
          textSecondary: '#BDBDBD', // Softer gray for secondary text
        },
      },
    },
  },
});
