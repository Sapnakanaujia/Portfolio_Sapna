import React from 'react';
import ProjectCard from './ProjectCard';

const Projects = () => {
  return (
    <div id="Projects" className='p-10 md:p-24 text-white'>
      <h1 className='text-2xl md:text-4xl text-white font-bold'>Projects</h1>

      <div className='py-12 px-8 flex flex-wrap gap-5 justify-center'>

        {/* Project 1 */}
        <ProjectCard
          title="Online Shopping Management System"
          main="A complete e-commerce web application built using HTML, CSS, Bootstrap, JavaScript, and PHP. Features secure user authentication, product browsing, and an admin dashboard for managing inventory."
          demoLink="https://example.com/shopping-demo" // Replace with your live demo link
          codeLink="https://github.com/Sapnakanaujia/Online-Shopping-Management-System"
        />
        {/* Project 2 */}
        <ProjectCard
          title="Welcome To Pro Meet"
          main="A web-based video conferencing app developed using HTML, CSS, JavaScript, Java, Bootstrap, and jQuery. Provides smooth real-time meetings with user login and responsive UI."
          demoLink="https://example.com/pro-meet-demo" // Replace with your demo link
          codeLink="https://github.com/Sapnakanaujia/Pro-Meet"
        />

        {/* Project 3 (Portfolio Site) */}
        <ProjectCard
          title="Personal Portfolio Website"
          main="A responsive portfolio website created using React.js and Tailwind CSS to showcase my projects, skills, and experience. Features modern UI design and interactive animations."
          demoLink="https://sapnakanaujia-portfolio.netlify.app" // Replace with your deployed link
          codeLink="https://github.com/Sapnakanaujia/portfolio"
        />

      </div>
    </div>
  );
};

export default Projects;
