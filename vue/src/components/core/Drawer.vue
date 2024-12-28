<template>
    <v-navigation-drawer
    app 
    :value="visible" 
    :width="drawerWidth"
    >
    <div class="image-container">
      <v-img 
        :src="require('../../assets/brenden.png')" 
        aspect-ratio="4/3"
        :cover="true"
        class="drawer-image"
        />
    </div>
    <v-list>
      <v-list-item-group v-if="items.length">
        <v-list-item 
          v-for="(item, index) in items" 
          :key="index" 
        >
          <router-link :to="item.link" style="text-decoration: none; color: inherit">
            <v-list-item-content>
              <v-list-item-title>{{ item.title }}</v-list-item-title>
            </v-list-item-content>
          </router-link>
        </v-list-item>
      </v-list-item-group>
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
        drawerWidth: { type: String, default: '15vw' },
    },  
    data: () => ({
        items: [
            {title: 'Home', link: '/',},
            {title: 'About', link: '/about',},
            {title: 'Projects', link: '/projects',},
            {title: 'Contact', link: '/contact',},
            {title: 'PingPong', link: '/ping',},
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
      },
}
</script>

<style scoped>
  .image-container {
    display: flex; /* Center image horizontally */
    justify-content: center;
    margin-top: 16px; /* Add space above the image */
  }

  .drawer-image {
    width: 100%; /* Image will take full width of the drawer */
    max-width: 200px; /* Optional: Limit maximum width of the image */
    border-radius: 8px; /* Optional: Make the image circular */
    object-fit: cover; /* Ensure the image fills the container */
    border: 4px solid #000; /* Add a 4px solid black border */
    padding: 5px; /* Optional: Add padding between the border and the image */
  }

  .v-navigation-drawer {
    width: 15vw !important; /* Force the width to 15% of viewport width */
  }
</style>