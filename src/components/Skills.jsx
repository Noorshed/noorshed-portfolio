import React from "react";
import { motion } from "framer-motion"; // Import motion to create animations

// Create skills array with name and brand-style SVG icon
const skills = [
    // HTML
    {
        name: "HTML",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <path
                    fill="#E34F26"
                    d="M3 2l1.6 18L12 22l7.4-2L21 2H3z"
                />
                <path
                    fill="#EF652A"
                    d="M12 20.2l6-1.7L19.3 4H12v16.2z"
                />
                <path
                    fill="#fff"
                    d="M12 8.5H7.8l.2 2.2H12v2.1H8.2l.2 2.2H12v2.6l3.5-1 .5-5.9.2-2.2H12z"
                />
            </svg>
        ),
    },

    // CSS
    {
        name: "CSS",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <path
                    fill="#1572B6"
                    d="M3 2l1.6 18L12 22l7.4-2L21 2H3z"
                />
                <path
                    fill="#33A9DC"
                    d="M12 20.2l6-1.7L19.3 4H12v16.2z"
                />
                <path
                    fill="#fff"
                    d="M7.2 6h9.7l-.3 2.2H9.7l.2 2.2h6.4l-.3 4.9-4 1.2-4-1.2-.2-2.2H10l.1.8 1.9.5 1.8-.5.1-1.3H7.7L7.2 6z"
                />
            </svg>
        ),
    },

    // JavaScript
    {
        name: "JavaScript",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <rect width="24" height="24" rx="2" fill="#F7DF1E" />
                <path
                    fill="#000"
                    d="M13.2 18.1c.5.8 1.1 1.2 2 1.2.8 0 1.3-.4 1.3-.9 0-.6-.5-.8-1.4-1.2l-.5-.2c-1.5-.6-2.5-1.3-2.5-2.8 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.6l-1.5 1c-.3-.6-.7-.8-1.2-.8s-.9.3-.9.7c0 .5.3.7 1.2 1.1l.5.2c1.8.8 2.8 1.5 2.8 3s-1.3 2.7-3.3 2.7c-1.9 0-3.1-.9-3.7-2.1l1.7-1zM6.1 11.9h1.8v5.2c0 1.1.5 1.8 1.5 1.8.9 0 1.5-.7 1.5-1.8v-5.2h1.8v5.3c0 2.1-1.2 3.4-3.3 3.4-2.1 0-3.3-1.3-3.3-3.4v-5.3z"
                />
            </svg>
        ),
    },

    // React
    {
        name: "React JS",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
                    <ellipse cx="12" cy="12" rx="10" ry="3.8" />
                    <ellipse
                        cx="12"
                        cy="12"
                        rx="10"
                        ry="3.8"
                        transform="rotate(60 12 12)"
                    />
                    <ellipse
                        cx="12"
                        cy="12"
                        rx="10"
                        ry="3.8"
                        transform="rotate(120 12 12)"
                    />
                </g>
                <circle cx="12" cy="12" r="2" fill="#61DAFB" />
            </svg>
        ),
    },

    // Express JS
    {
        name: "Express JS",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <text
                    x="12"
                    y="14"
                    textAnchor="middle"
                    fontSize="4.2"
                    fontWeight="bold"
                    fill="#FFFFFF"
                >
                    EXPRESS
                </text>
                <path
                    d="M4 17h16"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                />
            </svg>
        ),
    },

    // Node JS
    {
        name: "Node JS",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <path
                    fill="#339933"
                    d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z"
                />
                <path
                    fill="#fff"
                    d="M12 6.3l4.4 2.5v5.1L12 16.4l-4.4-2.5V8.8L12 6.3zm0 2.2L9.5 10v2.6l2.5 1.5 2.5-1.5V10L12 8.5z"
                />
            </svg>
        ),
    },

    // Tailwind CSS
    {
        name: "Tailwind CSS",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <path
                    fill="#38BDF8"
                    d="M12 5c-3.7 0-6 1.8-7 5.3 1.3-1.8 2.8-2.5 4.5-2 1 .3 1.7.9 2.5 1.7.9.9 2 2 4 2 3.7 0 6-1.8 7-5.3-1.3 1.8-2.8 2.5-4.5 2-1-.3-1.7-.9-2.5-1.7C14.1 6 13 5 12 5zM5 12c-3.7 0-6 1.8-7 5.3 1.3-1.8 2.8-2.5 4.5-2 1 .3 1.7.9 2.5 1.7.9.9 2 2 4 2 3.7 0 6-1.8 7-5.3-1.3 1.8-2.8 2.5-4.5 2-1-.3-1.7-.9-2.5-1.7C7.1 13 6 12 5 12z"
                />
            </svg>
        ),
    },

    // Bootstrap
    {
        name: "Bootstrap",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <rect width="24" height="24" rx="4" fill="#7952B3" />
                <text
                    x="12"
                    y="17"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fill="#fff"
                >
                    B
                </text>
            </svg>
        ),
    },

    // Java
    {
        name: "Java",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <path
                    d="M8 15c0 2.5 8 2.5 8 0"
                    fill="none"
                    stroke="#E76F00"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M9 12c-2 2 6 3 6 0"
                    fill="none"
                    stroke="#5382A1"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M12 3c3 2-2 3 1 5"
                    fill="none"
                    stroke="#E76F00"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M6 18c2 2 10 2 12 0"
                    fill="none"
                    stroke="#5382A1"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },

    // Spring Boot
    {
        name: "Spring Boot",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <path
                    fill="#6DB33F"
                    d="M20.5 3.5c-5.4.7-9.6 2.4-11.9 5.5-1.5 2-1.6 4.1-.5 6.2-2 .8-3.8.3-5.1-.8.3 3.5 3.1 6 6.6 6 5.8 0 10.4-5.1 10.4-11.2 0-2-.1-3.8.5-5.7z"
                />
                <path
                    d="M5 19c3-3 6-5 10-7"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },

    // MySQL
    {
        name: "MySQL",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <path
                    fill="#00758F"
                    d="M4 16c2-5 5-8 9-8 3 0 4 2 5 4-2-1-4-1-6 0-2 1-3 3-3 5-2 0-3-.3-5-1z"
                />
                <path
                    fill="#F29111"
                    d="M16 15c2-1 3-1 4 0-1 1-2 2-3 3 1 0 2 0 3 1-2 0-4 0-5-1 1-1 1-2 1-3z"
                />
            </svg>
        ),
    },

    // MongoDB
    {
        name: "MongoDB",
        icon: (
            <svg viewBox="0 0 24 24" className="w-12 h-12">
                <path
                    fill="#47A248"
                    d="M12 2c-1 4.5-4.5 6.8-4.5 11.1 0 3.2 1.8 6.2 4.5 8.9 2.7-2.7 4.5-5.7 4.5-8.9C16.5 8.8 13 6.5 12 2z"
                />
                <path
                    fill="#fff"
                    d="M12 6v13"
                    stroke="#fff"
                    strokeWidth="1"
                />
            </svg>
        ),
    },
];

// Receive the global color settings from App
const Skills = ({ colorIndex, heroColors, darkMode }) => {

    // Get the current global theme
    const theme = heroColors[colorIndex]

  return (
     <>

          {/* Skills section */}
          <section
              id="skills"
              className={`min-h-screen px-6 py-24 rounded-2xl border-2 ${theme.border
                  } shadow-2xl ${darkMode
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-900"
                  }`}
          >

              <div className="max-w-6xl mx-auto px-6">

                  {/* Skills heading uses the global theme color */}
                  <h2 className={`text-4xl md:text-5xl font-bold text-center ${theme.text}`}>
                      My Skills
                  </h2>

                  {/* Skills subtitle uses the global theme color */}
                  <p className={`mt-4 text-center ${theme.text}`}>
                      Technologies and tools I work with
                  </p>

                  {/* Create skill cards using map() */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12 ">

                      {/* Create a card for each skill */}
                      {skills.map((skill, index) => (
                          <motion.div
                              key={index}
                              // Card starts invisible and 100px below
                              initial={{ opacity: 0, y: 100 }}

                              // Card moves to its normal position
                              animate={{ opacity: 1, y: 0 }}

                              // Delay each card based on its index
                              transition={{ duration: 0.6, delay: index * 0.1 }}

                              // Change icon/name appearance when card is hovered
                              whileHover={{
                                  scale: 1.08,
                                  y: -8,
                              }}
                              className={`${darkMode
                                      ? "bg-gray-800 text-white"
                                      : "bg-gray-100 text-gray-900"
                                  } border ${theme.border} rounded-2xl p-6 flex flex-col items-center gap-3 ${darkMode
                                      ? "hover:bg-gray-700"
                                      : "hover:bg-gray-200"
                                  } hover:shadow-lg transition duration-300`}
                          >
                              {/* Display skill icon */}
                              {skill.icon}

                              {/* Display skill name */}
                              <span>{skill.name}</span>
                          </motion.div>
                      ))}

                  </div>

              </div>

          </section>

     </>
        
  )
}

export default Skills