import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: [
        { name: 'Python', level: 85, color: 'bg-blue-500' },
        { name: 'JavaScript', level: 92, color: 'bg-yellow-400' },
        { name: 'SQL', level: 88, color: 'bg-orange-500' },
        { name: 'HTML/CSS', level: 95, color: 'bg-red-500' },
      ]
    },
    {
      category: 'Web Development',
      skills: [
        { name: 'React', level: 92, color: 'bg-cyan-500' },
        { name: 'Node.js', level: 85, color: 'bg-green-600' },
        { name: 'REST APIs', level: 87, color: 'bg-purple-500' },
        { name: 'Flask', level: 82, color: 'bg-indigo-500' },
      ]
    },
    {
      category: 'Database & Tools',
      skills: [
        { name: 'MongoDB', level: 80, color: 'bg-purple-600' },
        { name: 'MySQL', level: 85, color: 'bg-red-600' },
        { name: 'Git/GitHub', level: 90, color: 'bg-gray-800' },
        { name: 'Visual Studio Code', level: 92, color: 'bg-blue-600' },
      ]
    },
    {
      category: 'Design & Cloud',
      skills: [
        { name: 'Figma', level: 85, color: 'bg-pink-500' },
        { name: 'AWS Cloud', level: 78, color: 'bg-orange-600' },
        { name: 'Problem-Solving', level: 90, color: 'bg-yellow-600' },
        { name: 'Team Collaboration', level: 92, color: 'bg-green-700' },
      ]
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
            Proficient in Python, JavaScript, web development, and cloud technologies with strong problem-solving abilities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></span>
                {category.category}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: catIndex * 0.1 + index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 dark:text-gray-200 font-semibold">{skill.name}</span>
                      <span className="text-sm text-indigo-600 dark:text-indigo-400 font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: catIndex * 0.1 + index * 0.1, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className={`h-full rounded-full ${skill.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-indigo-600 dark:bg-indigo-900 text-white rounded-2xl p-10 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Continuously Growing & Learning</h3>
          <p className="text-indigo-50 dark:text-indigo-100 text-lg max-w-3xl mx-auto">
            Passionate about exploring new technologies and frameworks. Currently pursuing cybersecurity coursework 
            and expanding knowledge in cloud infrastructure, full-stack development, and software architecture.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;