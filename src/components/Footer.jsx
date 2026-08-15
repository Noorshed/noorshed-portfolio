import React from "react";
import { motion } from "framer-motion";

const Footer = ({ colorIndex, heroColors, darkMode }) => {

    const theme = heroColors[colorIndex];

    return (
        <footer
            className={`${darkMode
                ? "bg-gray-950 text-white"
                : "bg-gray-100 text-gray-900"
                } border-t-2 ${theme.border} mt-10`}
        >

            <div className="max-w-6xl mx-auto px-6 py-10">

                {/* Main Footer Content */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* Name & Profession */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center md:text-left"
                    >
                        <h2 className={`text-2xl font-bold ${theme.text}`}>
                            NOORSHED ALAM
                        </h2>

                        <p className={`mt-2 ${darkMode
                            ? "text-gray-400"
                            : "text-gray-600"
                            }`}
                        >
                            Software Engineer | Web Developer
                        </p>
                    </motion.div>


                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-5"
                    >

                        <a href="#home" className={`${theme.text} hover:underline`}>
                            Home
                        </a>

                        <a href="#about" className={`${theme.text} hover:underline`}>
                            About
                        </a>

                        <a href="#skills" className={`${theme.text} hover:underline`}>
                            Skills
                        </a>

                        <a href="#projects" className={`${theme.text} hover:underline`}>
                            Projects
                        </a>

                        <a href="#contact" className={`${theme.text} hover:underline`}>
                            Contact
                        </a>

                    </motion.div>

                </div>


                {/* Divider */}
                <div className={`border-t ${theme.border} my-8`}></div>


                {/* Bottom Footer */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">

                    <p
                        className={`text-sm ${darkMode
                            ? "text-gray-400"
                            : "text-gray-600"
                            }`}
                    >
                        © 2026 NOORSHED ALAM. All Rights Reserved.
                    </p>


                    {/* Back To Top */}
                    <motion.a
                        href="#home"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-4 py-2 rounded-lg ${theme.bg} text-white ${theme.hover} transition`}
                    >
                        ↑ Back to Top
                    </motion.a>

                </div>

            </div>

        </footer>
    );
};

export default Footer;