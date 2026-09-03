import React from "react";
import { motion } from "framer-motion";

// Projects section component
const Projects = ({ colorIndex, heroColors, darkMode }) => {

    // Get the current global theme
    const theme = heroColors[colorIndex];

    const projects = [
        {
            title: "Personal Portfolio Website",
            description:
                "A responsive personal portfolio website showcasing my skills, projects, and professional profile.",
            technologies: ["React JS", "Tailwind CSS", "Framer Motion"],
            status: "Completed",
            image: "/projects/portfolio.png",
            link: "#home",
        },

        {
            title: "Employee Management System",
            description:
                "A full-stack employee management application for managing employee information with RESTful CRUD APIs, search, pagination, and a responsive user interface.",
            technologies: [
                "React JS",
                "Tailwind CSS",
                "Java",
                "Spring Boot",
                "JPA/Hibernate",
                "MySQL",
                "Axios",
            ],
            status: "Completed",
            image: "/projects/employee.png",
            link: "https://employee-management-frontend-azure-ten.vercel.app/#dashboard",
        },

        {
            title: "Amazon Clone",
            description:
                "A responsive Amazon-inspired website created using HTML and CSS.",
            technologies: ["HTML", "CSS"],
            status: "Completed",
            image: "/projects/amazon.png",
            link: "https://amzncloneweb.netlify.app/",
        },

        {
            title: "Rock Paper Scissors",
            description:
                "An interactive Rock Paper Scissors game built using HTML, CSS, and JavaScript.",
            technologies: ["HTML", "CSS", "JavaScript"],
            status: "Completed",
            image: "/projects/rock-paper-scissors.png",
            link: "https://play-rock-paper-scissor-game123noor.netlify.app/",
        },
    ];

    return (
        <section
            id="projects"
            className={`min-h-screen py-24 px-6 rounded-2xl border-2 ${theme.border
                } shadow-2xl ${darkMode
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-900"
                }`}
        >

            {/* Section Heading */}
            <div className="text-center mb-12">

                <h2
                    className={`text-4xl md:text-5xl font-bold ${theme.text}`}
                >
                    My Projects
                </h2>

                <p
                    className={`mt-4 text-lg ${darkMode
                            ? "text-gray-300"
                            : "text-gray-700"
                        }`}
                >
                    Some of the projects I have built
                </p>

            </div>

            {/* Project Cards */}
            <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {projects.map((project, index) => (

                    <motion.div
                        key={index}
                        initial={{
                            opacity: 0,
                            y: 60,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.6,
                            delay: index * 0.1,
                        }}
                        viewport={{
                            once: true,
                        }}
                        whileHover={{
                            y: -10,
                            scale: 1.02,
                        }}
                        className={`h-full rounded-2xl overflow-hidden border ${theme.border
                            } shadow-lg transition flex flex-col ${darkMode
                                ? "bg-gray-800"
                                : "bg-gray-100"
                            }`}
                    >

                        {/* Project Image */}
                        <div className="w-full h-52 overflow-hidden">

                            <motion.img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-500"
                                whileHover={{ scale: 1.08 }}
                            />

                        </div>

                        {/* Project Content */}
                        <div className="p-6 flex flex-col flex-1">

                            {/* Project Title */}
                            <h3
                                className={`text-2xl font-bold ${theme.text}`}
                            >
                                {project.title}
                            </h3>

                            {/* Description */}
                            <p
                                className={`mt-3 leading-7 ${darkMode
                                        ? "text-gray-300"
                                        : "text-gray-700"
                                    }`}
                            >
                                {project.description}
                            </p>

                            {/* Technologies */}
                            <div className="flex flex-wrap gap-2 mt-5">

                                {project.technologies.map(
                                    (technology, techIndex) => (

                                        <span
                                            key={techIndex}
                                            className={`px-3 py-1 rounded-full text-sm border ${theme.border
                                                } ${theme.text}`}
                                        >
                                            {technology}
                                        </span>

                                    )
                                )}

                            </div>

                            {/* View Project Button */}
                            <div className="mt-6">

                                {project.status === "Completed" ? (

                                    <motion.a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`inline-block px-6 py-3 rounded-lg ${theme.bg
                                            } text-white ${theme.hover
                                            } transition shadow-md`}
                                    >
                                        View Project →
                                    </motion.a>

                                ) : (

                                    <span
                                        className={`inline-block px-5 py-2 rounded-lg border ${theme.border
                                            } ${theme.text}`}
                                    >
                                        Coming Soon
                                    </span>

                                )}

                            </div>

                        </div>

                    </motion.div>

                ))}

            </div>

        </section>
    );
};

export default Projects;