import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Full-Stack Web Development',
      description: 'End-to-end web applications built with React, Node.js, Django, and PostgreSQL. Responsive, fast, and production-ready.',
      icon: '🚀',
      benefits: ['Scalable architecture', 'Performance optimized', 'RESTful APIs']
    },
    {
      title: 'Frontend Development',
      description: 'Modern, interactive user interfaces with React. Pixel-perfect designs, smooth animations, and excellent UX.',
      icon: '💎',
      benefits: ['React expertise', 'Responsive design', 'Modern tooling']
    },
    {
      title: 'Backend Development',
      description: 'Robust server-side applications with Python, Node.js, and Django. Database design, API development, and deployment.',
      icon: '⚙️',
      benefits: ['Clean code', 'Database design', 'Cloud deployment']
    },
    {
      title: 'Technical Consultation',
      description: 'Architecture review, code optimization, and technology recommendations. Help scale your applications.',
      icon: '🧠',
      benefits: ['Best practices', 'Performance tuning', 'Code quality']
    },
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">What I Offer</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Comprehensive development solutions tailored to bring your ideas to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-indigo-600 dark:hover:border-indigo-400 transition-all"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{service.description}</p>
              <div className="space-y-2">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center text-gray-700 dark:text-gray-200">
                    <span className="text-indigo-600 mr-3 font-bold">✓</span>
                    {benefit}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;