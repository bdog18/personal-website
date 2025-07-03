<template>
  <v-app>
    <core-bar ref="coreBar" @toggleDrawer="toggleDrawer" color="primary"/>
    <v-main :style="mainStyle">
      <core-drawer 
        v-if="drawerVisible" 
        :visible="drawerVisible"
        @update-width="updateDrawerWidth"
      />
      <v-container fluid :style="contentDisplay">
        <router-view @toggleDrawer="toggleDrawer"/>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import coreBar from './components/core/Bar.vue'
import coreDrawer from './components/core/Drawer.vue'

export default {
  name: 'App',

  components: {
    coreBar,
    coreDrawer
  },
  data: () => ({
    drawerVisible: true,
    drawerWidth: null,
    coreBarHeight: 0,
  }),
  mounted() {
    this.$nextTick(() => {
      if (this.$refs.coreBar && this.$refs.coreBar.$el) {
        this.coreBarHeight = this.$refs.coreBar.$el.offsetHeight;
      }
    })
  },
  computed: {
    mainStyle() {
      return { 
        paddingLeft: `${this.drawerWidth}px`,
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
      this.updateDrawerWidth()
    },
    updateDrawerWidth(width) {
      this.drawerWidth = width != undefined ? width : 0
    },
  },
}
</script>

<style>
  html, body {
    margin: 0;
    padding: 0;
    height: 100%;
  }

  .v-main {
    padding-left: min(20vw, 200px);
  }
</style>