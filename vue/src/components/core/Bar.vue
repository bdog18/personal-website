<template>
  <v-app-bar 
    :elevation="3" 
    id="app-bar"
  >
    <template v-slot:prepend>
      <v-app-bar-nav-icon @click="$emit('toggleDrawer')"></v-app-bar-nav-icon>
    </template>
    
    <v-app-bar-title>Brenden Runion</v-app-bar-title>

    <v-toolbar-items class="ml-auto d-flex align-center">
      <router-link 
        v-for="(item, index) in items" 
        :key="index" 
        :to="item.link" 
        class="mx-3 text-decoration-none"
        style="color: inherit"
      >
        {{ item.title }}
      </router-link>
    </v-toolbar-items>

    <template v-slot:append>
      <div class="d-flex align-center pr-4"> 
        <v-btn 
          :icon="themeIcon"
          @click="toggleTheme" 
          hide-details
        />
      </div>
    </template>
  </v-app-bar>
</template>

<script>
import { useTheme } from 'vuetify';

export default {
  name: 'core-bar',
  data() {
    return {
      items: [
        { title: 'About', link: '/about' },
        { title: 'Projects', link: '/projects' },
        { title: 'Contact', link: '/contact' },
        { title: 'HelloWorld', link: '/hello' },
        { title: 'PingPong', link: '/ping' },
      ],
    };
  },
  setup() {
    const theme = useTheme();
    return { theme };
  },
  computed: {
    isDark() {
      return this.theme.global.name.value === 'dark';
    },
    themeIcon() {
      return this.isDark ? 'mdi-weather-night' : 'mdi-weather-sunny';
    },
  },
  methods: {
    toggleTheme() {
      this.theme.global.name.value = this.isDark ? 'light' : 'dark';
    },
  },
};
</script>