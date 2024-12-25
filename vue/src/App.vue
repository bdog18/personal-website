<template>
  <v-app>
    <core-bar @toggleDrawer="toggleDrawer"/>
    <core-drawer v-if="drawer"/>

    <v-main :style="mainStyle">
      <router-view @toggleDrawer="toggleDrawer"/>
    </v-main>
  </v-app>
</template>

<script>
import coreBar from './components/core/CoreBar'
import coreDrawer from './components/core/CoreDrawer'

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
      if (this.drawer) {
        return {paddingLeft: this.drawerWidth}
      }
      else {
        return {paddingLeft: '0px'}
      }
    }
  }, 
  methods: {
    toggleDrawer() {
      this.drawer = !this.drawer
    }
  }
}
</script>

<style lang="scss">
#app_drawer{
  margin-top: 10px;
  height: 100% !important;
  top: 90px;
  max-height: calc(100% - 90px) !important;
  width: 220px !important;
}
</style>