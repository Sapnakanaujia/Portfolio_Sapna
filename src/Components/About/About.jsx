import React from 'react';
import AboutImg from '../../Image/about.png';
import { IoArrowForward } from 'react-icons/io5';

function About() {
  return (
    <div id="About" className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12">
      <div>
        <h2 className='text-2xl md:text-4xl font-bold mb-6'>About Me</h2>

        <div className='md:flex flex-wrap flex-col md:flex-row items-center'>
          <img className='md:h-80 rounded-2xl shadow-lg' src={AboutImg} alt="About Sapna" />

          <ul className='mt-6 md:mt-0 md:ml-10'>
            {/* Frontend Developer */}
            <div className='flex gap-3 py-4'>
              <IoArrowForward size={30} className="md:mt-1 text-[#9ca3f9]" />
              <span className='w-96'>
                <h1 className='text-xl md:text-2xl font-semibold leading-normal'>Frontend Developer</h1>
                <p className='text-sm md:text-base text-gray-300'>
                  I have hands-on experience in building responsive and user-friendly websites 
                  using <span className='font-medium text-white'>HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, and React.js</span>.  
                  I focus on creating smooth, interactive UI designs that deliver a great user experience.
                </p>
              </span>
            </div>

            {/* Backend Developer */}
            <div className='flex gap-3 py-4'>
              <IoArrowForward size={30} className="md:mt-1 text-[#9ca3f9]" />
              <span className='w-96'>
                <h1 className='text-xl md:text-2xl font-semibold leading-normal'>Backend Developer</h1>
                <p className='text-sm md:text-base text-gray-300'>
                  Skilled in <span className='font-medium text-white'>PHP, MySQL, and Spring Boot</span>, 
                  I can build secure and scalable backend systems.  
                  I’ve developed projects that include authentication, product management, and real-time communication features.
                </p>
              </span>
            </div>

            {/* AI & ML Enthusiast */}
            <div className='flex gap-3 py-4'>
              <IoArrowForward size={30} className="md:mt-1 text-[#9ca3f9]" />
              <span className='w-96'>
                <h1 className='text-xl md:text-2xl font-semibold leading-normal'>AI & ML Enthusiast</h1>
                <p className='text-sm md:text-base text-gray-300'>
                  Completed a <span className='font-medium text-white'>Google Virtual Internship in AI & ML</span>, 
                  where I gained experience building and evaluating ML models using Python.  
                  I’m passionate about exploring data-driven solutions and intelligent systems.
                </p>
              </span>
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
