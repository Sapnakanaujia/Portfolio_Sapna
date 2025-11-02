import React from 'react';
import avatar from '../../Image/avatar.png';
import TextChange from '../../TextChange';

function Home() {
  return (
    <div className="text-white flex w-full justify-between items-start p-10 md:p-20">
      <div className='md:w-2/4 md:pt-10'>
        <h1 className='text-3xl md:text-6xl font-bold flex leading-normal tracking-tighter'>
          <TextChange />
        </h1>
        <p className='text-sm md:text-2xl tracking-tight mt-4'>
          I’m <span className="font-semibold text-[#465697]">Sapna Kanaujia</span>, a passionate 
          <span className="text-[#9ca3f9] font-medium"> Web Developer</span> and 
          <span className="text-[#9ca3f9] font-medium"> AI & ML enthusiast</span> pursuing 
          <span className="font-semibold"> B.Tech in Computer Science (AI & ML)</span> at 
          GL Bajaj Institute of Technology and Management.
        </p>
        <p className='text-sm md:text-xl mt-3 text-gray-300'>
          Skilled in Java, Python, PHP, and React.js — I love building responsive, user-friendly 
          web applications and continuously improving my coding and problem-solving skills.
        </p>
        <button className='mt-6 text-white py-1 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85
          duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]'>
          Contact Me
        </button>
      </div>
      <div>
        <img className="w-56 md:w-72 rounded-full shadow-lg" src={avatar} alt="Sapna Kanaujia" /> 
      </div>
    </div>
  );
}

export default Home;
