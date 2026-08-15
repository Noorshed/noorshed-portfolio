import React from 'react'
import { motion } from 'framer-motion'

const About = ({ colorIndex, heroColors, darkMode }) => {

    const theme = heroColors[colorIndex]

  return (
    
      <section
          id="about"
          className={`min-h-screen flex items-center justify-center px-6 py-24
            rounded-2xl border-2 ${theme.border} shadow-2xl
            ${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
      >
          <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">

              {/* ================= IMAGE ================= */}
              <motion.div
                  initial={{ opacity: 0, x: -100, rotate: -5 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                  transition={{ duration: 0.9 }}
                  viewport={{ once: true }}
                  className="flex justify-center"
              >

                  <motion.div
                      whileHover={{
                          scale: 1.04,
                          rotate: 2
                      }}
                      transition={{ duration: 0.3 }}
                      className={`p-2 rounded-2xl border-4 ${theme.border} shadow-xl`}
                  >

                      <motion.img
                          src="/about.png"
                          alt="Noorshed Alam"
                          className="w-80 h-[450px] object-cover rounded-xl"
                          animate={{
                              y: [0, -8, 0]
                          }}
                          transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut"
                          }}
                      />

                  </motion.div>

              </motion.div>


              {/* ================= CONTENT ================= */}
              <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9 }}
                  viewport={{ once: true }}
              >

                  <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      viewport={{ once: true }}
                      className={`text-lg font-semibold ${theme.text}`}
                  >
                      Get to know me
                  </motion.p>


                  <motion.h2
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.2 }}
                      viewport={{ once: true }}
                      className={`text-4xl md:text-5xl font-bold mt-2 ${theme.text}`}
                  >
                      About Me
                  </motion.h2>


                  <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.4 }}
                      viewport={{ once: true }}
                      className={`mt-6 text-lg leading-8 ${darkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                  >
                      I am a Software Engineer and Web Developer with a strong
                      interest in building responsive and user-friendly web
                      applications.
                  </motion.p>


                  <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.6 }}
                      viewport={{ once: true }}
                      className={`mt-4 text-lg leading-8 ${darkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                  >
                      I have knowledge of Java Full-Stack and MERN Stack
                      development and enjoy creating modern web experiences.
                  </motion.p>


                  {/* Button */}
                  <motion.a
                      href="#contact"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.8 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`inline-block mt-8 px-6 py-3 rounded-lg
              ${theme.bg} text-white ${theme.hover}
              transition`}
                  >
                      Let's Connect
                  </motion.a>

              </motion.div>

          </div>

      </section> 
  )
}

export default About