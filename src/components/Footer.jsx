import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-2">Jessica Zunuo Puozaa</h2>
            <p className="text-gray-400">Full-Stack Developer & Problem Solver</p>
            <p className="text-gray-500 text-sm mt-2">Building amazing digital experiences</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-indigo-400 transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-indigo-400 transition-colors">About</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-indigo-400 transition-colors">Projects</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-indigo-400 transition-colors">Contact</a></li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold mb-4 text-lg">Connect</h3>
            <div className="flex gap-3">
              <motion.a
                href="https://github.com/jessy0017"
                whileHover={{ y: -3, scale: 1.1 }}
                className="bg-gray-800 hover:bg-indigo-600 p-3 rounded-full transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
              >
                <FaGithub className="text-lg" />
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/jessica-zunuo-puozaa"
                whileHover={{ y: -3, scale: 1.1 }}
                className="bg-gray-800 hover:bg-blue-600 p-3 rounded-full transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                <FaLinkedin className="text-lg" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Jessica Zunuo Puozaa. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs">
              Crafted with ❤️ using React, Tailwind CSS & Framer Motion
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
