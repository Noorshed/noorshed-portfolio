import React from "react";
import { motion } from "framer-motion";

const Achievements = ({ colorIndex, heroColors, darkMode }) => {

    // Global theme
    const theme = heroColors[colorIndex];

    // ⭐ Put the 6 achievement cards here
    const achievements = [
        {
            title: "Java Full Stack Development Training",
            organization: "Tata STRIVE",
            description:
                "Successfully completed Java Full Stack Development training.",
            image: "/certificates/java-full-stack.jpg",
            link: "https://drive.google.com/file/d/15F1ckpJpjL906AVUjZx5HFZpTN4Yo0he/view",
        },

        {
            title: "Web Development Certificate",
            organization: "Udemy",
            description:
                "Completed a web development course through Udemy.",
            image: "/certificates/udemy-web-development.jpg",
            link: "https://www.udemy.com/certificate/UC-b618d73e-b052-4634-8f5e-4fafb2cbe75c/",
        },

        {
            title: "Web Development Virtual Internship",
            organization: "CodSoft",
            description:
                "Successfully completed a 4-weeks virtual internship in Web Development.",
            image: "/certificates/codsoft-web-development.jpg",
            link: "https://drive.google.com/file/d/1QTa45ycCZvmn6jq6n7jHUvxySZBq3BsJ/view",
        },

        {
            title: "Java Programming Language",
            organization: "Oracle",
            description:
                "Completed a course in the Java Programming Language.",
            image: "/certificates/oracle-java.jpg",
            link: "https://drive.google.com/file/d/16a_2Km7gBUGFEK5oEZw-A8UDQe-7lUnQ/view",
        },

        {
            title: "SQL Database",
            organization: "Oracle",
            description:
                "Completed a course in SQL Database.",
            image: "/certificates/oracle-sql.jpg",
            link: "https://drive.google.com/file/d/1W-CiNA3iEetoDSLwLkGSIYrG4Yliu2r1/view",
        },

        {
            title: "Multiple Course Certificates",
            organization: "Codecademy",
            description:
                "Completed multiple courses and earned certificates through Codecademy.",
            image: "/certificates/codecademy.jpg",
            link: "https://drive.google.com/drive/folders/1dMODz3dPn9jUjdD1630LZanZGGj2enIo",
            multiple: true,
        },
    ];


    return (
        <section
            id="achievements"
            className={`min-h-screen py-24 px-6 mt-10 rounded-2xl border-2
                ${theme.border}
                shadow-2xl
                ${darkMode
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-900"
                }`}
        >

            {/* Section Heading */}
            <div className="text-center mb-12">

                <h2
                    className={`text-4xl md:text-5xl font-bold ${theme.text}`}
                >
                    Achievements & Certifications
                </h2>

                <p
                    className={`mt-4 text-lg ${darkMode
                            ? "text-gray-300"
                            : "text-gray-700"
                        }`}
                >
                    My certifications, achievements and professional learning
                </p>

            </div>


            {/* Achievement Cards */}
            <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {achievements.map((achievement, index) => (

                    <motion.div
                        key={index}

                        initial={{
                            opacity: 0,
                            y: 60
                        }}

                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            duration: 0.6,
                            delay: index * 0.1
                        }}

                        viewport={{
                            once: true
                        }}

                        whileHover={{
                            y: -10,
                            scale: 1.02
                        }}

                        className={`h-full rounded-2xl overflow-hidden border
                            ${theme.border}
                            shadow-lg
                            ${darkMode
                                ? "bg-gray-800"
                                : "bg-gray-100"
                            }`}
                    >

                        {/* Certificate Image */}
                        <div className="w-full h-56 overflow-hidden">

                            <motion.img
                                src={achievement.image}
                                alt={achievement.title}
                                className="w-full h-full object-cover"
                                whileHover={{
                                    scale: 1.05
                                }}
                                transition={{
                                    duration: 0.4
                                }}
                            />

                        </div>

                        {/* Content */}
                        <div className="p-6 flex flex-col flex-1">

                            <h3
                                className={`text-2xl font-bold ${theme.text}`}
                            >
                                {achievement.title}
                            </h3>

                            <p
                                className={`mt-2 font-medium ${darkMode
                                        ? "text-gray-200"
                                        : "text-gray-800"
                                    }`}
                            >
                                {achievement.organization}
                            </p>

                            <p
                                className={`mt-3 leading-7 ${darkMode
                                        ? "text-gray-300"
                                        : "text-gray-700"
                                    }`}
                            >
                                {achievement.description}
                            </p>

                            <div className="mt-auto pt-6">

                                <motion.a
                                    href={achievement.link}
                                    target="_blank"
                                    rel="noopener noreferrer"

                                    whileHover={{
                                        scale: 1.05,
                                        y: -2
                                    }}

                                    whileTap={{
                                        scale: 0.95
                                    }}

                                    transition={{
                                        duration: 0.2
                                    }}

                                    className={`inline-block px-6 py-3 rounded-lg
                                         ${theme.bg}
                                         text-white
                                         ${theme.hover}
                                         transition
                                         shadow-md`}
                                >
                                    {achievement.multiple
                                        ? "View Certificates →"
                                        : "View Certificate →"
                                    }
                                </motion.a>

                            </div>

                        </div>

                    </motion.div>

                ))}

            </div>

        </section>
    );
};

export default Achievements;