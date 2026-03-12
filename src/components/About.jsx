import React from 'react';
import { motion } from 'framer-motion';
import portforlio from '../assets/background.jpg';

const About = () => {
  const strengths = [
    { icon: '✨', title: 'Modern Frontend', description: 'React, JavaScript, HTML/CSS expertise with responsive design principles' },
    { icon: '⚡', title: 'Performance Focused', description: 'Optimized components, fast load times, and smooth user interactions' },
    { icon: '🎨', title: 'UI/UX Aware', description: 'Creating beautiful, intuitive interfaces with accessibility in mind' },
    { icon: '🛠️', title: 'Tool Proficiency', description: 'Vite, Tailwind CSS, Git, and modern development workflows' },
  ];

  const highlights = [
    { label: 'Featured Projects', value: '6+' },
    { label: 'Frontend Tech', value: '10+' },
    { label: 'GitHub Repos', value: '15+' },
    { label: 'Deployed Apps', value: '8+' },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/3 flex justify-center"
          >
            <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-2xl dark:shadow-gray-700 border-4 border-indigo-100 dark:border-indigo-900">
              <img
                src={portforlio}
                alt="Jessica Zunuo Puozaa"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/20 to-transparent"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-2/3"
          >
            <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Jessica Zunuo Puozaa</h3>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
              Motivated and detail-oriented Computer Science student, passionate about software and web development. 
              Skilled in Python, JavaScript, SQL, Git/GitHub, and Figma, with AWS cloud training completed and 
              cybersecurity coursework in progress. Strong in leadership, teamwork, and problem-solving.
            </p>
            
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Currently studying Mathematical Science (Major in Computer Science) at the University of Ghana, 
              I am actively expanding my technical skills while maintaining a strong commitment to community leadership 
              and professional development.
            </p>

            <div className="grid grid-cols-4 gap-4 mb-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-indigo-50 dark:bg-indigo-900/30 rounded-lg p-4 text-center border border-indigo-200 dark:border-indigo-800"
                >
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{highlight.value}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300 font-semibold mt-2">{highlight.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
            >
              📧 Get In Touch
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Core Strengths</h3>
          <div className="w-10 h-1 bg-indigo-600 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {strengths.map((strength, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-600 dark:hover:border-indigo-400 transition-all"
              >
                <div className="text-4xl mb-4">{strength.icon}</div>
                <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">{strength.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{strength.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;