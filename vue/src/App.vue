<template>
  <v-app>
    <core-bar @toggleDrawer="toggleDrawer"/>
    <v-main :style="mainStyle">
      <core-drawer v-if="drawerVisible" :visible="drawerVisible" :drawerWidth="drawerWidth"/>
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
    drawerVisible: false,
    drawerWidth: '100px'
  }),
  computed: {
    mainStyle() {
      if (this.drawerVisible) return { paddingLeft: this.drawerWidth }
      else return { paddingLeft: '0px' }
    }
  },
  methods: {
    toggleDrawer() {
      this.drawerVisible = !this.drawerVisible
    }
  }
}
</script>
