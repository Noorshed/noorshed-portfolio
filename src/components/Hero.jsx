import React from 'react'
import { motion } from "framer-motion"

const Hero = ({ colorIndex, heroColors, darkMode }) => {

    const theme = heroColors[colorIndex]
    const name = "NOORSHED ALAM"

    const letterAnimation = {
        hidden: {
            opacity: 0,
            y: 50
        },
        visible: (index) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: index * 0.08,
                duration: 0.5
            }
        })
    }

    return (

        <section
            id="home"
            className={`min-h-screen flex items-center justify-center px-6 pt-24 rounded-2xl border-2 ${theme.border} shadow-2xl ${darkMode
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-900"
                }`}
        >

            <div className="text-center">

                {/* Profile Picture + Hello */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col items-center"
                >

                    <img
                        src="/profile.png"
                        alt="Noorshed Alam"
                        className={`w-32 h-32 rounded-full object-cover border-4 ${theme.border} mb-5`}
                    />

                    <p
                        className={`text-lg ${darkMode
                            ? "text-gray-300"
                            : "text-gray-700"
                            }`}
                    >
                        Hello, I'm
                    </p>

                </motion.div>


                {/* Letter-by-Letter Name */}
                <div className="flex justify-center flex-wrap mt-4">

                    {name.split("").map((letter, index) => (

                        <motion.span
                            key={index}
                            custom={index}
                            variants={letterAnimation}
                            initial="hidden"
                            animate="visible"
                            className={`text-3xl min-[350px]:text-5xl md:text-7xl font-bold ${theme.text}`}
                        >
                            {letter === " " ? "\u00A0" : letter}
                        </motion.span>

                    ))}

                </div>


                {/* Profession */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.8,
                        delay: 1.3
                    }}
                    className={`text-2xl md:text-3xl mt-5 ${darkMode
                        ? "text-gray-100"
                        : "text-gray-900"
                        }`}
                >
                    Software Engineer
                </motion.h2>


                {/* Description */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                        duration: 1,
                        delay: 1.5
                    }}
                    className={`max-w-2xl mx-auto mt-6 text-lg ${darkMode
                        ? "text-gray-300"
                        : "text-gray-700"
                        }`}
                >
                    Web Developer | Java Full-Stack | MERN Stack
                </motion.p>


                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.8,
                        delay: 1.7
                    }}
                    className="flex justify-center gap-5 mt-8 flex-wrap"
                >

                    {/* View Projects */}
                    <a
                        href="#projects"
                        className={`px-6 py-3 rounded-lg ${theme.bg} text-white ${theme.hover} transition`}
                    >
                        View Projects
                    </a>


                    {/* Contact Me */}
                    <a
                        href="#contact"
                        className={`px-6 py-3 rounded-lg border ${theme.border} ${theme.text} ${theme.outlineHover} hover:text-white transition`}
                    >
                        Contact Me
                    </a>


                    {/* Download Resume */}
                    <motion.a
                        href="/resume.pdf"
                        download="Noorshed-Alam-Resume.pdf"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-6 py-3 rounded-lg border ${theme.border} ${theme.text} ${theme.outlineHover} hover:text-white transition`}
                    >
                        Download Resume
                    </motion.a>

                </motion.div>

            </div>

        </section>

    )
}

export default Hero