import React from 'react'
import { useState } from "react"

import Navbar from './components/Navbar'
import Hero from "./components/Hero"
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from "./components/Contact";
import Achievements from "./components/Achievements";
import Footer from "./components/Footer";


const App = () => {

  const [darkMode, setDarkMode] = useState(false)
  const [colorIndex, setColorIndex] = useState(0)

  // Global colors used by Navbar
  const colors = [
    "text-blue-500",
    "text-purple-500",
    "text-green-500",
    "text-orange-500",
    "text-pink-500"
  ]

  // Global theme colors
  const heroColors = [
    {
      text: "text-blue-500",
      bg: "bg-blue-500",
      border: "border-blue-500",
      hover: "hover:bg-blue-600",
      outlineHover: "hover:bg-blue-500",
      parent: "bg-blue-100"
    },
    {
      text: "text-purple-500",
      bg: "bg-purple-500",
      border: "border-purple-500",
      hover: "hover:bg-purple-600",
      outlineHover: "hover:bg-purple-500",
      parent: "bg-purple-100"
    },
    {
      text: "text-green-500",
      bg: "bg-green-500",
      border: "border-green-500",
      hover: "hover:bg-green-600",
      outlineHover: "hover:bg-green-500",
      parent: "bg-green-100"
    },
    {
      text: "text-orange-500",
      bg: "bg-orange-500",
      border: "border-orange-500",
      hover: "hover:bg-orange-600",
      outlineHover: "hover:bg-orange-500",
      parent: "bg-orange-100"
    },
    {
      text: "text-pink-500",
      bg: "bg-pink-500",
      border: "border-pink-500",
      hover: "hover:bg-pink-600",
      outlineHover: "hover:bg-pink-500",
      parent: "bg-pink-100"
    }
  ]

  // Current selected global theme
  const theme = heroColors[colorIndex]

  return (

    <div
      className={`min-h-screen px-3 py-3 md:px-10 md:py-10 transition-colors duration-300 ${darkMode
          ? "bg-dark text-white"
          : `${theme.parent} text-gray-900`
        }`}
    >

      {/* Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        colorIndex={colorIndex}
        setColorIndex={setColorIndex}
        colors={colors}
      />


      {/* Hero */}
      <section
        className={`mt-6 overflow-hidden rounded-2xl shadow-2xl ${theme.border}`}
      >
        <Hero
          colorIndex={colorIndex}
          heroColors={heroColors}
          darkMode={darkMode}
        />
      </section>


      {/* About */}
      <section
        className={`mt-8 overflow-hidden rounded-2xl shadow-2xl ${theme.border}`}
      >
        <About
          colorIndex={colorIndex}
          heroColors={heroColors}
          darkMode={darkMode}
        />
      </section>


      {/* Skills */}
      <section
        className={`mt-8 overflow-hidden rounded-2xl shadow-2xl ${theme.border}`}
      >
        <Skills
          colorIndex={colorIndex}
          heroColors={heroColors}
          darkMode={darkMode}
        />
      </section>


      {/* Projects */}
      <section
        className={`mt-8 overflow-hidden rounded-2xl shadow-2xl ${theme.border}`}
      >
        <Projects
          colorIndex={colorIndex}
          heroColors={heroColors}
          darkMode={darkMode}
        />
      </section>


      {/* Achievements */}
      <Achievements
        colorIndex={colorIndex}
        heroColors={heroColors}
        darkMode={darkMode}
      />


      {/* Contact */}
      <Contact
        colorIndex={colorIndex}
        heroColors={heroColors}
        darkMode={darkMode}
      />

      {/* Footer */}
      <Footer
        colorIndex={colorIndex}
        heroColors={heroColors}
        darkMode={darkMode}
      />
    </div>
  )
}

export default App