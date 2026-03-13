import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import portforlio from '../assets/portforlio.jpg';
import AvailabilityBadge from './AvailabilityBadge';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const titles = ['Frontend Developer', 'React Specialist', 'UI Enthusiast', 'Web Creator'];
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentTitle.length) {
          setTypedText(currentTitle.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(currentTitle.slice(0, typedText.length - 1));
        } else {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, titleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-indigo-950 pt-20 transition-colors">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 mb-10 md:mb-0"
        >
          <AvailabilityBadge />

          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 dark:text-white mb-4 mt-4">
            I'm <span className="text-indigo-600 dark:text-indigo-400">Jessica Zunuo Puozaa</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-indigo-600 dark:text-indigo-400 mb-6 h-12 font-semibold">
            {typedText}<span className="animate-pulse">|</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg text-lg leading-relaxed">
            Motivated Computer Science student passionate about software and web development. Skilled in Python, JavaScript, React, 
            and modern web technologies. Eager to solve complex problems and contribute to innovative projects.
          </p>

          <div className="flex flex-wrap gap-4 mb-6">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-indigo-600 text-white px-8 py-3 rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
            >
              View My Work
            </motion.a>
            <motion.a
              href="/Jessica_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-emerald-600 text-white px-8 py-3 rounded-full font-medium hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl"
            >
              📄 View Resume
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-8 py-3 rounded-full font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              💼 Let's Talk
            </motion.a>
          </div>

          <div className="flex space-x-4">
            <motion.a
              href="https://github.com/jessy0017"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              className="text-2xl text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <FaGithub />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/jessica-zunuo-puozaa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              className="text-2xl text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <FaLinkedin />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 flex flex-col items-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-indigo-100 dark:border-indigo-900 shadow-xl mb-6">
            <img
              src={portforlio}
              alt="Jessica Zunuo Puozaa"
              className="w-full h-full object-cover"
            />
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 border-2 border-dashed border-indigo-200 dark:border-indigo-800 rounded-full"
            />
          </div>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 px-6 py-3 rounded-full font-medium hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors"
          >
            Contact Me
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <a href="#about" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
