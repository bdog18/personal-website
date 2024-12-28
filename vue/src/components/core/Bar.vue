<template>
  <v-app-bar :elevation="3" id="app-bar">
      <template v-slot:prepend>
        <v-app-bar-nav-icon @click="$emit('toggleDrawer')"></v-app-bar-nav-icon>
      </template>
      
      <v-app-bar-title>Brenden Runion</v-app-bar-title>
      
      <template v-slot:append>
        <div class="d-flex align-center pr-4"> 
          <v-switch 
          v-model="isDark" 
          :label="themeLabel"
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
  }),
  mounted() {
    // Access Vuetify instance
    this.theme = useTheme();
    // Set the initial theme based on the `isDark` state
    this.theme.global.name = this.isDark ? 'dark' : 'light';
  },
  computed: {
    themeLabel() { return this.isDark ? 'Dark Mode' : 'Light Mode' }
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