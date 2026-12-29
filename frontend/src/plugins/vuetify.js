// Styles
import 'vuetify/styles';

// Vuetify
import { createVuetify } from 'vuetify';
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg';

// Only the icons the site uses, so visitors don't download the whole icon font.
import {
  mdiArrowLeft,
  mdiDownload,
  mdiWeatherNight,
  mdiWeatherSunny,
} from '@mdi/js';

export default createVuetify({
  // To use a new icon, import it above and add it here, then refer to it as '$name'.
  icons: {
    defaultSet: 'mdi',
    aliases: {
      ...aliases,
      'arrow-left': mdiArrowLeft,
      download: mdiDownload,
      'weather-night': mdiWeatherNight,
      'weather-sunny': mdiWeatherSunny,
    },
    sets: { mdi },
  },

  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          background: '#f5f7fa',
          surface: '#ffffff',
          raised: '#e8ecf2', // Selected nav item, chart tracks
          'on-background': '#111827',
          'on-surface': '#111827',
          muted: '#566072', // Secondary text
          primary: '#0457f1',
          link: '#0457f1', // The one accent: links, main buttons, key results
          'on-link': '#ffffff',
        },
      },
      dark: {
        dark: true,
        colors: {
          background: '#0b0d14',
          surface: '#11141c',
          raised: '#1e2330',
          'on-background': '#eef0f5',
          'on-surface': '#eef0f5',
          muted: '#a3a9b8',
          primary: '#719ff4',
          link: '#719ff4',
          // White fails contrast on this lighter blue, so buttons use dark text.
          'on-link': '#0b0d14',
        },
      },
    },
  },
});
