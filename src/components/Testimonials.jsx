import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            name: 'John Doe',
            role: 'CEO, Tech Startup',
            image: '👨‍💼',
            rating: 5,
            text: 'Jessica is an exceptional developer with a keen eye for detail. Her work on our e-commerce platform exceeded all expectations. Highly recommended!'
        },
        {
            name: 'Sarah Johnson',
            role: 'Project Manager, Digital Agency',
            image: '👩‍💼',
            rating: 5,
            text: 'Working with Jessica was a pleasure. She delivered high-quality code on time and was always responsive to feedback. A true professional!'
        },
        {
            name: 'Michael Chen',
            role: 'CTO, SaaS Company',
            image: '👨‍💻',
            rating: 5,
            text: 'Jessica\'s full-stack skills are impressive. She quickly understood our requirements and implemented solutions that were both elegant and efficient.'
        },
        {
            name: 'Emily Rodriguez',
            role: 'Lead Designer, Creative Studio',
            image: '👩‍🎨',
            rating: 5,
            text: 'Jessica brings designs to life with pixel-perfect precision. Her attention to detail and understanding of UX principles make her an invaluable collaborator.'
        }
    ];

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="testimonials" className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-indigo-950 transition-colors">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">What People Say</h2>
                    <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
                </motion.div>

                <div className="max-w-4xl mx-auto relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-2xl shadow-xl"
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="text-6xl mb-4">{testimonials[currentIndex].image}</div>

                                <div className="flex mb-4">
                                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>

                                <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 italic">
                                    "{testimonials[currentIndex].text}"
                                </p>

                                <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                                    {testimonials[currentIndex].name}
                                </h4>
                                <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                                    {testimonials[currentIndex].role}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation buttons */}
                    <div className="flex justify-center items-center mt-8 space-x-4">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={prevTestimonial}
                            className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-shadow text-indigo-600 dark:text-indigo-400"
                            aria-label="Previous testimonial"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </motion.button>

                        <div className="flex space-x-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                                            ? 'bg-indigo-600 w-8'
                                            : 'bg-gray-300 dark:bg-gray-600'
                                        }`}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={nextTestimonial}
                            className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-shadow text-indigo-600 dark:text-indigo-400"
                            aria-label="Next testimonial"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </motion.button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
