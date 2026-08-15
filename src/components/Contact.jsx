import React, { useState } from "react";
import { motion } from "framer-motion";

// Contact section component
const Contact = ({ colorIndex, heroColors, darkMode }) => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email";
        }

        // Subject validation
        if (!formData.subject.trim()) {
            newErrors.subject = "Subject is required";
        }

        // Message validation
        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        }

        // If errors exist, stop submission
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setSubmitted(false);
            return;
        }

        // Successful submission
        console.log("Form Data:", formData);

        setErrors({});
        setSubmitted(true);

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
        });

        setTimeout(() => {
            setSubmitted(false);
        }, 3000);
    };
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    // Get the current global theme
    const theme = heroColors[colorIndex];

    return (
        <section
            id="contact"
            className={`min-h-screen mt-10 py-24 px-6 rounded-2xl border-2 ${theme.border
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
                    Contact Me
                </h2>

                <p
                    className={`mt-4 text-lg ${darkMode
                        ? "text-gray-300"
                        : "text-gray-700"
                        }`}
                >
                    Let's connect and build something amazing together.
                </p>

            </div>


            {/* Contact Content */}
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

                {/* Left Side - Contact Information */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: -60
                    }}

                    whileInView={{
                        opacity: 1,
                        x: 0
                    }}

                    transition={{
                        duration: 0.6
                    }}

                    viewport={{
                        once: true
                    }}

                    className={`rounded-2xl border ${theme.border
                        } p-8 shadow-lg ${darkMode
                            ? "bg-gray-800"
                            : "bg-gray-100"
                        }`}
                >

                    <h3
                        className={`text-3xl font-bold ${theme.text}`}
                    >
                        Let's Talk
                    </h3>

                    <p
                        className={`mt-4 leading-7 ${darkMode
                            ? "text-gray-300"
                            : "text-gray-700"
                            }`}
                    >
                        I am always open to discussing new projects,
                        opportunities and ideas. Feel free to reach out
                        to me.
                    </p>


                    {/* Email */}
                    <div className="mt-8">

                        <h4 className={`font-semibold ${theme.text}`}>
                            Email 
                        </h4>

                        <p
                            className={`mt-1 ${darkMode
                                ? "text-gray-300"
                                : "text-gray-700"
                                }`}
                        >
                            nurshedkne@gmai.com
                        </p>

                    </div>


                    {/* Phone */}
                    <div className="mt-6">

                        <h4 className={`font-semibold ${theme.text}`}>
                            Phone
                        </h4>

                        <p
                            className={`mt-1 ${darkMode
                                ? "text-gray-300"
                                : "text-gray-700"
                                }`}
                        >
                            +91 9572 1536 02
                        </p>

                    </div>


                    {/* Location */}
                    <div className="mt-6">

                        <h4 className={`font-semibold ${theme.text}`}>
                            Location
                        </h4>

                        <p
                            className={`mt-1 ${darkMode
                                ? "text-gray-300"
                                : "text-gray-700"
                                }`}
                        >
                            New Delhi, India
                        </p>

                    </div>

                    {/* Follow Me */}
                    <div className="mt-10">

                        <h4 className={`text-xl font-semibold ${theme.text}`}>
                            Follow Me
                        </h4>

                        <div className="flex flex-wrap gap-4 mt-5">

                            {/* GitHub */}
                            <motion.a
                                href="https://github.com/Noorshed"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className={`w-11 h-11 flex items-center justify-center rounded-full border ${theme.border} ${theme.text} transition`}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill={darkMode ? "#ffffff" : "#181717"}
                                    className="w-6 h-6 text-black dark:text-white"
                                >
                                    <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.2-3.37-1.2-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1.01.08 1.54 1.06 1.54 1.06.9 1.58 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 7.9c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.35 4.81-4.58 5.06.36.32.68.94.68 1.9v2.83c0 .27.18.59.69.48A10.23 10.23 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
                                </svg>
                            </motion.a>


                            {/* LinkedIn */}
                            <motion.a
                                href="https://www.linkedin.com/in/noor001/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className={`w-11 h-11 flex items-center justify-center rounded-full border ${theme.border} ${theme.text} transition`}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="w-5 h-5 text-[#0A66C2]"
                                >
                                    <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.01 2.01 0 1 0 5.25 7.02 2.01 2.01 0 0 0 5.25 3ZM20.44 13.4c0-3.47-1.85-5.09-4.32-5.09-1.99 0-2.88 1.1-3.38 1.87V8.5H9.36V20h3.38v-5.69c0-1.5.28-2.95 2.14-2.95 1.83 0 1.85 1.72 1.85 3.05V20h3.38l.33-6.6Z" />
                                </svg>
                            </motion.a>


                            {/* Instagram */}
                            <motion.a
                                href="https://www.instagram.com/er._noor_siddiqui._?igsh=eTB3NHhtbGd3Yndm&igsi=eTB3NHhtbGd3Yndm"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className={`w-11 h-11 flex items-center justify-center rounded-full border ${theme.border} ${theme.text} transition`}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    className="w-6 h-6"
                                >
                                    <defs>
                                        <linearGradient
                                            id="instagramGradient"
                                            x1="0%"
                                            y1="100%"
                                            x2="100%"
                                            y2="0%"
                                        >
                                            <stop offset="0%" stopColor="#F58529" />
                                            <stop offset="30%" stopColor="#DD2A7B" />
                                            <stop offset="60%" stopColor="#8134AF" />
                                            <stop offset="100%" stopColor="#515BD4" />
                                        </linearGradient>
                                    </defs>

                                    <rect
                                        x="3"
                                        y="3"
                                        width="18"
                                        height="18"
                                        rx="5"
                                        fill="none"
                                        stroke="url(#instagramGradient)"
                                        strokeWidth="2"
                                    />

                                    <circle
                                        cx="12"
                                        cy="12"
                                        r="4"
                                        fill="none"
                                        stroke="url(#instagramGradient)"
                                        strokeWidth="2"
                                    />

                                    <circle
                                        cx="17.5"
                                        cy="6.5"
                                        r="1.2"
                                        fill="#DD2A7B"
                                    />
                                </svg>
                            </motion.a>


                            {/* Facebook */}
                            <motion.a
                                href="https://www.facebook.com/share/1JjJg9tALG/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className={`w-11 h-11 flex items-center justify-center rounded-full border ${theme.border} ${theme.text} transition`}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="w-6 h-6 text-[#1877F2]"
                                >
                                    <path d="M14 8h3V4h-3c-2.76 0-5 2.24-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9c0-.55.45-1 1-1Z" />
                                </svg>
                            </motion.a>


                            {/* X / Twitter */}
                            <motion.a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className={`w-11 h-11 flex items-center justify-center rounded-full border ${theme.border} ${theme.text} transition`}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill={darkMode ? "#ffffff" : "#000000"}
                                    className="w-5 h-5 text-black dark:text-white"
                                >
                                    <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.36l7.24-8.28L2.8 2h6.4l4.42 5.84L18.9 2Zm-1.1 17.8h1.73L8.3 4.1H6.44L17.8 19.8Z" />
                                </svg>
                            </motion.a>

                        </div>

                    </div>

                </motion.div>


                {/* Right Side - Contact Form */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: 60
                    }}

                    whileInView={{
                        opacity: 1,
                        x: 0
                    }}

                    transition={{
                        duration: 0.6
                    }}

                    viewport={{
                        once: true
                    }}

                    className={`rounded-2xl border ${theme.border}
                                 p-8 shadow-lg ${darkMode
                            ? "bg-gray-800"
                            : "bg-gray-100"
                        }`}
                >

                    {/* Success Message */}
                    {submitted && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: -15,
                                scale: 0.95
                            }}

                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1
                            }}

                            transition={{
                                duration: 0.3
                            }}

                            exit={{
                                opacity: 0,
                                y: -10
                            }}

                            className={`mb-6 px-4 py-3 rounded-lg border
                             ${theme.border}
                             ${darkMode
                                    ? "bg-gray-900 text-gray-200"
                                    : "bg-gray-50 text-gray-800"
                                }`}
                        >
                            <span className={theme.text}>
                                ✓
                            </span>

                            <span className="ml-2">
                                Message sent successfully!
                            </span>
                        </motion.div>
                    )}
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        {/* Name */}
                        <div>

                             
                            <label
                                className={`block mb-2 font-medium ${darkMode
                                    ? "text-gray-200"
                                    : "text-gray-800"
                                    }`}
                            >
                                Your Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                className={`w-full px-4 py-3 rounded-lg
                                 border ${
                                    errors.name
                                        ? "border-red-500"
                                        : theme.border
                                        }               
                                 ${darkMode
                                        ? "bg-gray-900 text-white placeholder-gray-400"
                                        : "bg-white text-gray-900 placeholder-gray-500"
                                    }
                                 outline-none transition
                                 focus:ring-2 ${theme.text}`}
                            /> 
                            {errors.name && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.name}
                                </p>
                            )}

                        </div>


                        {/* Email */}
                        <div>

                            <label
                                className={`block mb-2 font-medium ${darkMode
                                    ? "text-gray-200"
                                    : "text-gray-800"
                                    }`}
                            >
                                Your Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className={`w-full px-4 py-3 rounded-lg
                                 border ${
                                    errors.email
                                        ? "border-red-500"
                                        : theme.border
                                        }
                                 ${darkMode
                                        ? "bg-gray-900 text-white placeholder-gray-400"
                                        : "bg-white text-gray-900 placeholder-gray-500"
                                    }
                                 outline-none transition
                                 focus:ring-2 ${theme.text}`}
                            />
                            {errors.email && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.email}
                                </p>
                            )}
                        </div>


                        {/* Subject */}
                        <div>

                            <label
                                className={`block mb-2 font-medium ${darkMode
                                    ? "text-gray-200"
                                    : "text-gray-800"
                                    }`}
                            >
                                Subject
                            </label>

                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Enter subject"
                                className={`w-full px-4 py-3 rounded-lg
                                 border ${
                                    errors.message
                                        ? "border-red-500"
                                        : theme.border
                                        }
                                 ${darkMode
                                        ? "bg-gray-900 text-white placeholder-gray-400"
                                        : "bg-white text-gray-900 placeholder-gray-500"
                                    }
                                 outline-none transition
                                 focus:ring-2 ${theme.text}`}
                            />
                            {errors.subject && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.subject}
                                </p>
                            )}

                        </div>


                        {/* Message */}
                        <div>

                            <label
                                className={`block mb-2 font-medium ${darkMode
                                    ? "text-gray-200"
                                    : "text-gray-800"
                                    }`}
                            >
                                Your Message
                            </label>

                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="6"
                                placeholder="Write your message..."
                                className={`w-full px-4 py-3 rounded-lg
                                 border ${
                                    errors.message
                                        ? "border-red-500"
                                        : theme.border
                                        }
                                 ${darkMode
                                        ? "bg-gray-900 text-white placeholder-gray-400"
                                        : "bg-white text-gray-900 placeholder-gray-500"
                                    }
                                 outline-none resize-none transition
                                 focus:ring-2 ${theme.border} focus:ring-offset-2 ${darkMode ? "focus:ring-offset-gray-800" : "focus:ring-offset-gray-100"}`}
                            ></textarea>

                            {errors.message && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.message}
                                </p>
                            )}

                        </div>


                        {/* Send Button */}
                        <motion.button
                            type="submit"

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

                            className={`px-7 py-3 rounded-lg
                             ${theme.bg}
                             text-white
                             ${theme.hover}
                             transition
                             shadow-lg`}
                        >
                            Send Message →
                        </motion.button>

                    </form>

                </motion.div>

            </div>

        </section>
    );
};

export default Contact;