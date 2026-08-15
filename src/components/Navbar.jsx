import React from 'react'

import { motion } from "framer-motion"
import { useState } from "react"


const Navbar = (
    {
        darkMode,
        setDarkMode,
        colorIndex,
        setColorIndex,
        colors
    }
) => {
     

    const [menuOpen, setMenuOpen] = useState(false)

    const changeColor = () => {
        setColorIndex((colorIndex + 1) % colors.length)
    }

    return (
        <motion.nav
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className={`w-full px-10 py-4 flex justify-between items-center
                    fixed top-0 left-0 z-50
                    backdrop-blur-md
                    ${
                        darkMode
                         ? "bg-gray-700/80 text-white"
                        : "bg-gray-300/80 text-gray-900"
                     }`}
        >

            {/* Logo */}
            <motion.img
                src="/logo.png"
                alt="NOOR Logo"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
                className="w-14 h-14 object-contain rounded-[10px] cursor-pointer "
            />


            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">

                {["Home", "About", "Skills", "Projects", "Achievements", "Contact"].map((item) => (

                    <motion.a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="relative group"
                    >

                        <span className="group-hover:text-blue-500 transition-colors duration-300">
                            {item}
                        </span>

                        <span
                            className="absolute left-0 -bottom-2 w-0 h-[2px]
                             bg-blue-500 group-hover:w-full
                            transition-all duration-300"
                        />

                    </motion.a>

                ))}

            </div>

            {/* Mobile Menu Button */}
            <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden text-2xl"
            >
                {menuOpen ? "✕" : "☰"}
            </motion.button>

            {/* Right Side */}
            <div className="hidden md:flex items-center gap-5">

                {/* GitHub */}
                <motion.a
                    href="https://github.com/Noorshed"
                    whileHover={{ y: -3, scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    className="relative group"
                >
                    <span className="group-hover:text-blue-500 transition-colors duration-300">
                        GitHub
                    </span>

                    <span
                        className="absolute left-0 -bottom-2 w-0 h-[2px]
                         bg-blue-500 group-hover:w-full
                         transition-all duration-300"
                    />
                </motion.a>


                {/* LinkedIn */}
                <motion.a
                    href="https://www.linkedin.com/in/noor001/"
                    whileHover={{ y: -3, scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    className="relative group"
                >
                    <span className="group-hover:text-blue-500 transition-colors duration-300">
                        LinkedIn
                    </span>

                    <span
                        className="absolute left-0 -bottom-2 w-0 h-[2px]
                         bg-blue-500 group-hover:w-full
                            transition-all duration-300"
                    />
                </motion.a>

                {/* Color Changer */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={changeColor}
                    className="text-xl"
                >
                    🎨
                </motion.button>

                {/* Dark / Light Mode */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setDarkMode(!darkMode)}
                    className="text-xl"
                >
                    {darkMode ? "☀️" : "🌙"}
                </motion.button>

            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <motion.div
                    initial={{
                        opacity: 0,
                        y: -10
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    className={`absolute top-full left-0 w-full
                             flex flex-col items-center gap-5 py-6
                             md:hidden
                             ${darkMode
                            ? "bg-gray-800 text-white"
                            : "bg-gray-200 text-gray-900"
                        }`}
                >

                    {[
                        "Home",
                        "About",
                        "Skills",
                        "Projects",
                        "Achievements",
                        "Contact"
                    ].map((item) => (

                        <motion.a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={() => setMenuOpen(false)}
                            whileHover={{ scale: 1.05 }}
                            className="font-medium"
                        >
                            {item}
                        </motion.a>

                    ))}

                </motion.div>
            )}

        </motion.nav>
    )
}

export default Navbar