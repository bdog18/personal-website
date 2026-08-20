<template>
  <div class="pa-4">
    <h1>Test Page</h1>
    <p v-if="message">{{ message }}</p>
    <p v-else>Loading...</p>
  </div>
</template>

<script>
import testService from '@/services/testService';

export default {
  name: 'test-page',
  data() {
    return {
      message: '',
    };
  },
  mounted() {
    testService
      .getTestMessage(this.$axios)
      .then((res) => {
        this.message = res.data.message;
      })
      .catch((err) => {
        console.error('Error fetching test message:', err);
      });
  },
};
</script>
