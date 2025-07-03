<template>
  <v-container fluid>
    <v-card color="surface" class="pa-4">
      <v-row>
        <v-col cols="12" class="text-center">
          <h2 class="mt-4">Theme Color Showcase</h2>
        </v-col>

        <v-col
          v-for="color in colorClasses"
          :key="color"
          cols="12"
          sm="6"
          md="4"
          lg="3"
          class="px-2 pb-4"
        >
          <v-card :color="color" dark class="pa-4">
            <v-card-title class="text-h6">{{ color }}</v-card-title>
            <v-card-text>This is a card with color "{{ color }}"</v-card-text>
            <v-btn :color="color" class="mt-2" dark>Click Me</v-btn>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>


<script>
export default {
  name: 'projects-page',
  data() {
    return {
      colorClasses: [
        'primary',
        'secondary',
        'accent',
        'error',
        'info',
        'success',
        'warning',
        'background',
        'surface',
      ],
    };
  },
  computed: {
    currentTheme() {
      return this.$vuetify.theme.global.name;
    },
  },
  methods: {
  },
};
</script>

<style scoped>
h2 {
  font-weight: bold;
}
</style>
