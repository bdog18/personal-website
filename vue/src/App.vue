<template>
  <v-app>
    <core-bar @toggleDrawer="toggleDrawer"/>
    <v-main :style="mainStyle">
      <core-drawer v-if="drawer"/>
      <router-view @toggleDrawer="toggleDrawer"/>
    </v-main>
  </v-app>
</template>

<script>
import coreBar from './components/core/CoreBar.vue'
import coreDrawer from './components/core/CoreDrawer.vue'

export default {
  name: 'App',

  components: {
    coreBar,
    coreDrawer
  },

  data: () => ({
    drawer: false,
    drawerWidth: '220px'
  }),
  computed: {
    mainStyle() {
      if (this.drawer) return { paddingLeft: this.drawerWidth }
      else return { paddingLeft: '0px' }
    }
  },
  methods: {
    toggleDrawer() {
      this.drawer = !this.drawer
    }
  }
}
</script>
