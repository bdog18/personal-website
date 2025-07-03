<template>
  <v-container class="about-me" fluid>
    <v-card color="surface" class="pa-4">

      <v-row class="mx-auto text-center">
        <v-col>
          <!-- Photo Section -->
          <div class="d-flex justify-center">
            <div style="width: 50%;">
              <v-img
                :src="require('@/assets/brenden1.png')"
                alt="Brenden Runion Profile Picture"
                class="about-me-image"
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
          I'm a <strong>Data Scientist</strong> and <strong>Full-Stack Engineer</strong> with a deep interest in turning data into 
          actionable insights and scalable solutions. I specialize in applying statistical analysis, machine learning, and 
          modern data engineering practices to solve real-world problems in meaningful ways.
        </p>

        <!-- Experience -->
        <p>
          I bring hands-on experience with <strong>ETL pipelines</strong>, <strong>machine learning model development</strong>, and 
          <strong>end-to-end data workflows</strong>. I've built semantic search engines using Wikipedia data, designed 
          and trained deep learning models for image classification, and developed web-based data tools using 
          frameworks like C#, LINQ, and Vue.js. I work comfortably with technologies such as Python, Spark, Scikit-Learn, Pandas, and NumPy
          to build robust data systems that support business goals.
        </p>

        <p>
          I'm currently working as a <strong>Full Stack Engineer</strong>, where I build scalable web applications and backend 
          services that integrate seamlessly with data pipelines and databases. I work across the stack using technologies 
          like C#, LINQ, JavaScript, Vue.js, SQL, and REST APIs to deliver responsive, user-focused solutions. This role has sharpened 
          my ability to design systems end-to-end—from frontend components to backend architecture and data flow.
        </p>

        <p>
          In addition to my engineering work, I have hands-on experience with <strong>machine learning</strong>, 
          <strong>data analysis</strong>, and <strong>ETL development</strong>. My portfolio includes projects such as building a semantic 
          search engine using Wikipedia data and FAISS, training custom neural networks for image classification, and conducting 
          exploratory analysis on datasets like the Global Terrorism Database. I work comfortably with technologies such as 
          Python, Spark, Scikit-Learn, Pandas, and PySpark to build robust data systems that support business goals.
          I use tools like Jupyter, Git, and Docker in my daily workflow.
        </p>

        <!-- Education and Background -->
        <p>
          With a strong academic foundation—dual bachelor's degrees in Sociology and Statistics, and an 
          <strong>M.S. in Data Science from the University of Denver </strong>(4.0 GPA). 
          I combine technical expertise with a nuanced understanding of human behavior 
          and social systems. This helps me approach data challenges with both analytical rigor and contextual awareness.
        </p>

        <!-- Soft Skills and Growth Mindset -->
        <p>
          I'm a collaborative problem-solver who values communication, continuous learning, and impact. I'm currently learning 
          Spanish to broaden my communication skills, and I thrive in environments that encourage curiosity, cross-functional 
          teamwork, and innovation.
        </p>
  
      </v-row>
    </v-card>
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
  .about-me-image {
    border-radius: 8px;
    border: 4px solid #000;
  }
</style>
