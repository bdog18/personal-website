<template>
    <div>
      <p>{{ msg }}</p>
    </div>
  </template>
  
  <script>
  export default {
    name: 'PingPong',
    data() {
      return {
        msg: 'Hello!',
      };
    },
  };
  </script>