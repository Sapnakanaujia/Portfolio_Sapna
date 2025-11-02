import React from 'react';
import { MdOutlineEmail } from 'react-icons/md';
import { CiLinkedin } from 'react-icons/ci';
import { FaGithub, FaPhoneAlt } from 'react-icons/fa';
import { SiLeetcode, SiX } from 'react-icons/si';

const Footer = () => {
  return (
    <div id="Contact" className='flex flex-col md:flex-row justify-around bg-[#465697] text-white p-10 md:p-12 items-start md:items-center'>
      {/* Left Section */}
      <div className='mb-6 md:mb-0'>
        <h1 className='text-2xl md:text-5xl font-bold'>Contact</h1>
        <h3 className='text-sm md:text-2xl font-normal mt-2'>
          Feel free to reach out — I’d love to connect!
        </h3>
      </div>

      {/* Right Section */}
      <ul className='text-sm md:text-lg space-y-2'>
        <li className='flex gap-2 items-center hover:opacity-80'>
          <FaPhoneAlt size={18} />
          <a href="tel:+916394006310" target='_blank' rel='noopener noreferrer'>
            +91 6394006310
          </a>
        </li>

        <li className='flex gap-2 items-center hover:opacity-80'>
          <MdOutlineEmail size={20} />
          <a href="mailto:sapnakannaujiya347@gmail.com" target='_blank' rel='noopener noreferrer'>
            sapnakannaujiya347@gmail.com
          </a>
        </li>

        <li className='flex gap-2 items-center hover:opacity-80'>
          <CiLinkedin size={22} />
          <a href="https://linkedin.com/in/sapna-kanaujia" target='_blank' rel='noopener noreferrer'>
            linkedin.com/in/sapna-kanaujia
          </a>
        </li>

        <li className='flex gap-2 items-center hover:opacity-80'>
          <FaGithub size={20} />
          <a href="https://github.com/Sapnakanaujia" target='_blank' rel='noopener noreferrer'>
            github.com/Sapnakanaujia
          </a>
        </li>

        <li className='flex gap-2 items-center hover:opacity-80'>
          <SiLeetcode size={18} />
          <a href="https://leetcode.com/u/sapnakannaujiya347/" target='_blank' rel='noopener noreferrer'>
            leetcode.com/u/sapnakannaujiya347
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Footer;
