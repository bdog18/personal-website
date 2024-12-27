<template>
    <v-navigation-drawer
    app 
    :value="visible" 
    :width="drawerWidth" 
    temporary
    >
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
        drawerWidth: { type: String },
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