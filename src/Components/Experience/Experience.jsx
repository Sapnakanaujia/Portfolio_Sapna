import React from 'react';
import { FaHtml5, FaCss3, FaJs, FaReact, FaPhp, FaPython } from 'react-icons/fa';
import { SiMysql, SiTailwindcss, SiBootstrap } from 'react-icons/si';
import { FaGoogle } from 'react-icons/fa';
import { FaLaptopCode } from 'react-icons/fa';

const Experience = () => {
  return (
    <div id="Experience" className='p-10 md:p-24'>
      <h1 className='text-2xl md:text-4xl font-bold text-white mb-8'>Experience</h1>

      <div className='flex flex-wrap items-center justify-around'>

        {/* Skills Icons */}
        <div className='flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10'>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'><FaHtml5 size={50} color='#E34F26'/></span>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'><FaCss3 size={50} color='#1572b6'/></span>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'><FaJs size={50} color='#F7DF1E'/></span>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'><FaReact size={50} color='#61DAFB'/></span>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'><SiTailwindcss size={50} color='#38BDF8'/></span>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'><SiBootstrap size={50} color='#7952B3'/></span>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'><FaPhp size={50} color='#8993BE'/></span>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'><SiMysql size={50} color='#4479A1'/></span>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'><FaPython size={50} color='#3776AB'/></span>
        </div>

        {/* Internship Details */}
        <div>
          {/* Web Developer Internship */}
          <div className='flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-4 items-center'>
            <FaLaptopCode color='#00C896' size={50} />
            <span className='text-white'>
              <h2 className='leading-tight text-lg md:text-xl font-semibold'>Web Developer Intern, Adhishri R.V Productions</h2>
              <p className='text-sm leading-tight font-thin'>March 2024 – May 2024</p>
              <ul className='text-sm p-2 list-disc ml-4'>
                <li>Built 3 responsive frontend projects using HTML, CSS, and JavaScript.</li>
                <li>Improved skills in responsive design and user experience development.</li>
                <li>Collaborated on live website enhancements and bug fixes.</li>
              </ul>
            </span>
          </div>

          {/* AI & ML Internship */}
          <div className='flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-4 items-center'>
            <FaGoogle color='#4285F4' size={50} />
            <span className='text-white'>
              <h2 className='leading-tight text-lg md:text-xl font-semibold'>AI & ML Virtual Internship, Google</h2>
              <p className='text-sm leading-tight font-thin'>July 2024 – September 2024</p>
              <ul className='text-sm p-2 list-disc ml-4'>
                <li>Gained practical experience in machine learning model development and evaluation.</li>
                <li>Worked with Python libraries for data preprocessing and model building.</li>
                <li>Enhanced understanding of AI algorithms and real-world ML applications.</li>
              </ul>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
