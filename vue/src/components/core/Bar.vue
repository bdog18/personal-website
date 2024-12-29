<template>
  <v-app-bar :elevation="3" id="app-bar">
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
        v-model="isDark" 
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
  components: {
  },
  data: () => ({
    isDark: true,
    theme: null,
    items: [
            {title: 'Home', link: '/',},
            {title: 'About', link: '/about',},
            {title: 'Projects', link: '/projects',},
            {title: 'Contact', link: '/contact',},
            {title: 'PingPong', link: '/ping',},
        ],
  }),
  mounted() {
    // Access Vuetify instance
    this.theme = useTheme();
    // Set the initial theme based on the `isDark` state
    this.theme.global.name = this.isDark ? 'dark' : 'light';
  },
  computed: {
    themeIcon() { return this.isDark ? 'mdi-white-balance-sunny' : 'mdi-moon-waxing-crescent' }
  },
  methods: {
    toggleTheme() {
      const newTheme = this.isDark ? 'light' : 'dark'
      this.theme.global.name = newTheme
      this.isDark = !this.isDark
    },
  },
}
</script>