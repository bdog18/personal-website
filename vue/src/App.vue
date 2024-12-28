<template>
  <v-app>
    <core-bar ref="coreBar" @toggleDrawer="toggleDrawer"/>
    <v-main :style="mainStyle">
      <core-drawer v-if="drawerVisible" :visible="drawerVisible" :drawerWidth="drawerWidth"/>
      <v-container fluid :style="contentDisplay">
        <router-view @toggleDrawer="toggleDrawer"/>
      </v-container>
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
    drawerWidth: '100px',
    coreBarHeight: 0,
  }),
  mounted() {
    this.coreBarHeight = this.$refs.coreBar.$el.offsetHeight
    console.log(this.coreBarHeight)
  },
  computed: {
    mainStyle() {
      return {
        paddingLeft: this.drawerVisible ? this.drawerWidth : '0px',
      }
    },
    contentDisplay() {
      return {
        height: `calc(100vh - ${this.coreBarHeight}px)`,
      }
    }
  },
  methods: {
    toggleDrawer() {
      this.drawerVisible = !this.drawerVisible
    },
  },
}
</script>

<style scoped>
  html, body {
    margin: 0;
    padding: 0;
    height: 100%;
  }
</style>