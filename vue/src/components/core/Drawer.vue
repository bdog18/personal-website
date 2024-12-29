<template>
    <v-navigation-drawer
    app 
    :value="visible" 
    :width="drawerWidth"
    @update:width="emitWidth"
    >
      <div class="image-container">
        <v-img 
          :src="require('../../assets/brenden.png')" 
          aspect-ratio="4/3"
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
          <v-list-item-content>
            <div class="list-item-content">
              <v-icon>{{ item.icon }}</v-icon>
              <span>{{ item.title }}</span>
            </div>
          </v-list-item-content>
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
      drawerWidth: { type: String, default: '20vw' },
  },  
  data: () => ({
    items: [
          {title: 'Github', link: 'https://github.com/bdog18', icon: "mdi-github"},
          {title: 'LinkedIn', link: 'https://www.linkedin.com/in/brenden-runion-78869a9a', icon: "mdi-linkedin"},
      ],
  }),
  mounted() {
    this.testBackend()
  },
  methods: {
    async testBackend() {
      try {
        const response = await this.$axios.get('http://127.0.0.1:5000/api/hello');
        console.log(response.data); // Should log: { message: "Hello from the backend!" }
      } catch (error) {
        console.error('Error communicating with the backend:', error);
      }
    },
      emitWidth() {
      this.$emit('update-width', this.drawerWidth);
    },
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