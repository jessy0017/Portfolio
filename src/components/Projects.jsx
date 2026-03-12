import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'Responsive Portfolio Website',
      description: 'Built a responsive personal portfolio to showcase projects, skills, and contact information using HTML, CSS, JavaScript, and modern UI layout principles. Used Figma for interface planning and design, then translated the design into a clean, user-friendly frontend with responsive design for seamless experience across devices.',
      technologies: ['React', 'JavaScript', 'HTML/CSS', 'Figma', 'Responsive Design'],
      highlights: ['Responsive Design', 'Figma Design Integration', 'Clean UI', 'Mobile-First'],
      link: 'https://github.com/jessy0017',
      liveLink: '#',
      featured: true
    },
    {
      title: 'To-Do List App',
      description: 'Created a task management web app using HTML, CSS, and Python Flask. Integrated user interactivity features for seamless task management and real-time updates. Focused on creating an intuitive user interface for efficient task handling.',
      technologies: ['HTML', 'CSS', 'Python', 'Flask', 'User Interaction'],
      highlights: ['Task Management', 'User Interactivity', 'Flask Backend', 'Clean Interface'],
      link: 'https://github.com/jessy0017',
      liveLink: '#',
      featured: true
    },
    {
      title: 'Flask REST API Server',
      description: 'Developed a robust REST API backend using Python Flask with MySQL database integration. Implemented RESTful endpoints for CRUD operations, proper error handling, and request validation. Built with scalability and clean code architecture in mind.',
      technologies: ['Python', 'Flask', 'REST API', 'MySQL', 'SQLAlchemy'],
      highlights: ['RESTful Architecture', 'Database Integration', 'Error Handling', 'Request Validation'],
      link: 'https://github.com/jessy0017',
      liveLink: '#',
      featured: true
    },
    {
      title: 'Weather Dashboard App',
      description: 'Interactive weather application featuring real-time data, location search, and beautiful data visualization. Integrated with OpenWeather API to provide current weather conditions and forecast information.',
      technologies: ['React', 'Chart.js', 'OpenWeather API', 'CSS'],
      highlights: ['Real-time Data', 'Interactive Charts', 'Responsive', 'API Integration'],
      link: 'https://github.com/jessy0017',
      liveLink: '#'
    },
    {
      title: 'Campus Navigation System',
      description: 'Interactive mapping application with intuitive UI for university facility navigation and route planning. Helping students and visitors easily find locations within campus.',
      technologies: ['React', 'Google Maps API', 'CSS'],
      highlights: ['Google Maps Integration', 'Route Planning', 'Search Feature'],
      link: 'https://github.com/jessy0017',
      liveLink: '#'
    },
    {
      title: 'Task Management Dashboard',
      description: 'Clean, functional dashboard for task management with drag-and-drop functionality and real-time updates. Features task categorization and progress tracking.',
      technologies: ['React', 'CSS', 'JavaScript', 'LocalStorage'],
      highlights: ['Drag-and-Drop', 'Task Categories', 'Progress Tracking'],
      link: 'https://github.com/jessy0017',
      liveLink: '#'
    },
    {
      title: 'Recipe Browsing Application',
      description: 'Beautiful recipe discovery app with filtering, search functionality, and responsive recipe cards. Integrated with recipe API for comprehensive recipe database.',
      technologies: ['React', 'CSS', 'Recipe API', 'JavaScript'],
      highlights: ['Recipe Search', 'Filtering', 'Responsive Cards', 'API Integration'],
      link: 'https://github.com/jessy0017',
      liveLink: '#'
    },
  ];

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">My Projects</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
            Showcasing my frontend development expertise with React, CSS, and modern JavaScript
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-200 dark:border-gray-700"
            >
              <div className="h-40 bg-gradient-to-br from-indigo-400 via-indigo-500 to-purple-600 flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="text-6xl opacity-20"
                >
                  💻
                </motion.div>
                <div className="absolute top-2 right-2 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Featured
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm">{project.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">Highlights</h4>
                  <div className="space-y-1">
                    {project.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center text-gray-700 dark:text-gray-200 text-sm">
                        <span className="text-indigo-600 mr-2">▸</span>
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="text-xs bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-2.5 py-1 rounded-full font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 text-center bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors text-sm"
                  >
                    Code →
                  </motion.a>
                  {project.liveLink !== '#' && (
                    <motion.a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 text-center border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 py-2 rounded-lg font-medium hover:bg-indigo-50 dark:hover:bg-indigo-900 transition-colors text-sm"
                    >
                      Live Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Other Projects</h3>
              <div className="w-10 h-1 bg-indigo-600"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {otherProjects.map((project, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700 p-6"
                >
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="text-xs bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block text-indigo-600 dark:text-indigo-400 font-semibold hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors text-sm"
                  >
                    View on GitHub →
                  </motion.a>
                </motion.div>
              ))}
            </div>
          </>
        )}

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">Want to see more? Check out my GitHub profile</p>
          <motion.a
            href="https://github.com/jessy0017"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-gray-800 dark:bg-white text-white dark:text-gray-800 px-8 py-3 rounded-full font-medium hover:bg-gray-900 dark:hover:bg-gray-100 transition-colors"
          >
            👉 Explore More on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;