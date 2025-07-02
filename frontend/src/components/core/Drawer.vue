<template>
    <v-navigation-drawer
    app 
    :value="visible" 
    :width="drawerWidth"
    @update:width="emitWidth"
    >
      <div class="image-container">
        <v-img 
          :src="require('@/assets/brenden_zoom.png')" 
          aspect-ratio="1/1"
          :cover="true"
          class="drawer-image"
          
          />
      </div>

      <v-list class="list-container">
        <v-list-item
          v-for="(item, index) in items"
          :key="index"
          :href="item.link"
          target="_blank"
          rel="noopener noreferrer"
          dense
        >
          <div class="list-item-content">
            <v-icon>{{ item.icon }}</v-icon>
            <span>{{ item.title }}</span>
          </div>
        </v-list-item>
      </v-list>

    </v-navigation-drawer>
</template>

<script>

export default {
  name: 'core-drawer',
  components: {
  },
  props: {
      visible: Boolean,
    },  
  data: () => ({
    drawerWidth: '20vw',
    drawerMax: 200,
    items: [
        {title: 'Github', link: 'https://github.com/bdog18', icon: "mdi-github"},
        {title: 'LinkedIn', link: 'https://www.linkedin.com/in/brenden-runion-78869a9a', icon: "mdi-linkedin"},
        {title: 'Contact Me', link: 'mailto:brendenrunion@gmail.com', icon: "mdi-email"}
      ],
    }),
    mounted() {
      this.emitWidth() // Call emitWidth on mount to trigger the event initially
    },
    computed: {
    drawerWidthInPx() {
      const width = Math.min((parseFloat(this.drawerWidth) * window.innerWidth) / 100, this.drawerMax)
      return width
    }
  },
  methods: {
    emitWidth() {
      this.$emit('update-width', this.drawerWidthInPx)
    },
  },
  watch: {
    visible() {
      this.emitWidth()
    }
  },
}
</script>

<style scoped>
  .image-container {
    display: flex;
    justify-content: center;
    margin-top: 5%;
    margin-left: 5%;
    margin-right: 5%;
  }

  .drawer-image {
    width: 100%;
    max-width: 200px;
    border-radius: 8px;
    border: 4px solid #000;
  }

  .v-navigation-drawer {
    width:20vw !important;
    max-width: 200px;
  }

  .list-container{
    margin-left: 5%;
  }

  .list-item-content {
    display: flex;
    align-items: center;
    column-gap: 5px;
  }
</style>