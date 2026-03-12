import { motion } from 'framer-motion';
import { FaGraduationCap, FaTrophy, FaCertificate } from 'react-icons/fa';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Science',
      field: 'Mathematical Science (Major in Computer Science)',
      institution: 'University of Ghana',
      period: '2024 - Present',
      details: 'Developing strong foundations in mathematics, algorithms, and computer science principles',
      icon: FaGraduationCap
    },
    {
      degree: 'High School Diploma',
      field: 'General Arts',
      institution: 'OLA SHS - Ho',
      period: 'Completed',
      details: 'Strong foundation in general education with focus on humanities and sciences',
      icon: FaGraduationCap
    }
  ];

  const certifications = [
    {
      title: 'AWS Cloud Training',
      issuer: 'Amazon Web Services',
      date: 'Completed',
      description: 'Cloud concepts and core services',
      credentialUrl: '#'
    },
    {
      title: 'Cybersecurity Coursework',
      issuer: 'University of Ghana',
      date: 'In Progress',
      description: 'Security principles, risk awareness, and safe digital practices',
      credentialUrl: '#'
    },
    {
      title: 'React: The Complete Guide',
      issuer: 'Udemy',
      date: '2024',
      description: 'Advanced React development and best practices',
      credentialUrl: '#'
    },
    {
      title: 'JavaScript Mastery',
      issuer: 'Udemy',
      date: '2024',
      description: 'Core JavaScript concepts and modern features',
      credentialUrl: '#'
    },
    {
      title: 'Responsive Web Design',
      issuer: 'FreeCodeCamp',
      date: '2023',
      description: 'Mobile-first design principles',
      credentialUrl: '#'
    }
  ];

  const achievements = [
    {
      title: 'Dean\'s List',
      description: 'Consistent academic excellence',
      year: '2023-2024'
    },
    {
      title: '6+ Projects Deployed',
      description: 'Successfully deployed applications on Vercel and other platforms',
      year: '2024'
    },
    {
      title: 'Open Source Contributor',
      description: 'Contributing to community projects on GitHub',
      year: 'Ongoing'
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-6">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-indigo-600 mb-12"></div>

          <div className="grid gap-8">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-l-4 border-indigo-600"
              >
                <div className="flex items-start gap-6">
                  <div className="text-4xl text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                    <FaGraduationCap />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                      {item.degree}
                    </h3>
                    <p className="text-lg text-indigo-600 dark:text-indigo-400 font-semibold mb-2">
                      {item.field}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">{item.institution}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{item.period}</p>
                    <p className="text-gray-600 dark:text-gray-300">{item.details}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Certifications</h3>
          <div className="w-20 h-1 bg-indigo-600 mb-8"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.a
                key={index}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ translateY: -5 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 mb-4">
                  <FaCertificate className="text-2xl text-yellow-500" />
                  <span className="text-sm text-gray-500 dark:text-gray-400">{cert.date}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">{cert.title}</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">{cert.issuer}</p>
                {cert.description && <p className="text-gray-500 dark:text-gray-400 text-xs">{cert.description}</p>}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Achievements & Highlights</h3>
          <div className="w-20 h-1 bg-indigo-600 mb-8"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center"
              >
                <div className="text-3xl mb-3 flex justify-center">
                  <FaTrophy className="text-yellow-500" />
                </div>
                <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                  {achievement.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                  {achievement.description}
                </p>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                  {achievement.year}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
