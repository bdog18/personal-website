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
          <router-link :to="item.link" style="text-decoration: none;">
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
        drawerWidth: { type: String, default: '250px' },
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
}
</script>