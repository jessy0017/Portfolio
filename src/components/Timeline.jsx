import { motion } from 'framer-motion';

const Timeline = () => {
    const experiences = [
        {
            year: '2024 - Present',
            title: 'Software Engineering Student',
            organization: 'University of Ghana',
            description: 'Pursuing a degree in Software Engineering with focus on full-stack development and modern web technologies.',
            icon: '🎓',
            type: 'education'
        },
        {
            year: '2023 - 2024',
            title: 'Frontend Developer Intern',
            organization: 'Tech Company',
            description: 'Developed responsive web applications using React and collaborated with design teams to implement user interfaces.',
            icon: '💼',
            type: 'work'
        },
        {
            year: '2023',
            title: 'Open Source Contributor',
            organization: 'Various Projects',
            description: 'Contributed to multiple open-source projects, improving documentation and implementing new features.',
            icon: '🌟',
            type: 'achievement'
        },
        {
            year: '2022',
            title: 'Web Development Bootcamp',
            organization: 'Online Learning Platform',
            description: 'Completed intensive bootcamp covering HTML, CSS, JavaScript, React, and Node.js fundamentals.',
            icon: '📚',
            type: 'education'
        }
    ];

    const typeColors = {
        education: 'bg-blue-500',
        work: 'bg-green-500',
        achievement: 'bg-purple-500'
    };

    return (
        <section id="timeline" className="py-20 bg-white dark:bg-gray-900 transition-colors">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">My Journey</h2>
                    <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
                </motion.div>

                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-200 dark:bg-gray-700 hidden md:block"></div>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                            >
                                {/* Content */}
                                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
                                    >
                                        <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm">{exp.year}</span>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white mt-2 mb-1">{exp.title}</h3>
                                        <h4 className="text-gray-600 dark:text-gray-400 font-medium mb-3">{exp.organization}</h4>
                                        <p className="text-gray-600 dark:text-gray-300">{exp.description}</p>
                                    </motion.div>
                                </div>

                                {/* Icon */}
                                <div className="w-full md:w-2/12 flex justify-center my-4 md:my-0">
                                    <motion.div
                                        whileHover={{ scale: 1.2, rotate: 360 }}
                                        transition={{ duration: 0.5 }}
                                        className={`w-16 h-16 ${typeColors[exp.type]} rounded-full flex items-center justify-center text-3xl shadow-lg z-10`}
                                    >
                                        {exp.icon}
                                    </motion.div>
                                </div>

                                {/* Spacer */}
                                <div className="w-full md:w-5/12"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
