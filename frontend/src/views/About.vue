<template>
  <v-container class="about-me">
    <v-row class="mx-auto text-center">
      <v-col>
        <!-- Photo Section -->
        <div class="d-flex justify-center">
          <div style="width: 50%;">
            <v-img
              :src="require('@/assets/brenden1.png')"
              alt="Brenden Runion Profile Picture"
              aspect-ratio="1"
              class="mb-4 rounded"
            />
          </div>
        </div>

        <!-- Heading -->
        <h1>About Me</h1>
      </v-col>
    </v-row>
    <v-row class="mx-auto text-left">
      
      
      <!-- Introduction -->
      <p class="text-h6 font-weight-medium">Hi, I'm Brenden Runion!</p>
      <p>
        I'm a passionate <strong>Data Scientist</strong> and <strong>Web Developer</strong> 
        with a knack for solving real-world problems through data and innovative web solutions. 
        My work involves exploring data, building insights, and creating user-friendly 
        applications that make an impact.
      </p>

      <!-- Experience -->
      <p>
        I have experience with <strong>ETL processes</strong>, <strong>data analysis</strong>, 
        and <strong>machine learning</strong>, alongside building web applications using frameworks 
        like Flask, Dash, and Angular. My portfolio includes projects ranging from exploratory 
        data analysis on datasets like the Global Terrorism Database to developing comprehensive 
        backend systems and database designs.
      </p>

      <!-- Personal Background -->
      <p>
        Originally from Wyoming, I moved for school and have built a foundation of technical expertise. 
        When I'm not coding or analyzing data, I enjoy spending time with my Argentinian tetra fish 
        and keeping up with family in Colorado.
      </p>

      <!-- Hobbies and Learning -->
      <p>
        I'm also currently learning Spanish, focusing on practical application and conversation skills. 
        I believe in continuous learning and applying my knowledge to solve challenging problems.
      </p>

    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "AboutMe",
};
</script>

<style scoped>
  .about-me {
    font-family: 'Roboto', sans-serif;
  }
  p {
    margin-bottom: 20px;
  }
</style>
