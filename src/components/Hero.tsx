import { useEffect, useState } from "react";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import Me from '../assets/image copy 4.png'

const Hero = () => {
  const roles = ["Frontend Developer", "UI/UX Designer", "React Developer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  // Рольдөрдү автоматтык өзгөртүү
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
      setDisplayText("");
      setIndex(0);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Тирүү жазуу эффектиси
  useEffect(() => {
    if (index < roles[roleIndex].length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + roles[roleIndex][index]);
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-gray-100 to-white">
      {/* Background FX */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.4, scale: 1.2 }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "mirror" }}
          className="absolute w-[400px] h-[400px] bg-pink-200/30 rounded-full blur-3xl -top-32 -left-32"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.3, scale: 1.1 }}
          transition={{ duration: 5, repeat: Infinity, repeatType: "mirror" }}
          className="absolute w-[500px] h-[500px] bg-cyan-200/30 rounded-full blur-3xl bottom-[-150px] right-[-150px]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 7, repeat: Infinity, repeatType: "mirror" }}
          className="absolute inset-0 bg-white/20"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl px-6 py-24 text-center flex flex-col items-center justify-center gap-6">

        {/* Profile Image */}
        <motion.img
          src={Me} // Бул жерде сенин сүрөтүңдү кой
          alt="Daniel"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-pink-400 shadow-lg mb-4"
        />

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gray-700 tracking-widest uppercase text-sm sm:text-base"
        >
          Hello, I'm
        </motion.h2>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-6xl sm:text-7xl md:text-8xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400"
        >
          Daniel
        </motion.h1>

        {/* Typing Text */}
        <div className="h-14 flex items-center justify-center mt-2">
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800 flex items-center gap-2"
          >
            {displayText}
            <span className="w-1 h-8 bg-gray-800 animate-pulse"></span>
          </motion.h3>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="max-w-xl text-gray-600 text-lg sm:text-xl leading-relaxed mt-4"
        >
          Crafting modern, responsive, and elegant web experiences using the latest technologies.
        </motion.p>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex justify-center gap-6 mt-6"
        >
          {[
            { link: "https://github.com/holzigitovdaniel73-byte/Eczamen-29-Novomber", Icon: Github },
            { link: "https://linkedin.com", Icon: Linkedin },
            { link: "holzigitovdaniel73@gmail.com", Icon: Mail },
          ].map(({ link, Icon }, i) => (
            <motion.a
              key={i}
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white/50 border border-gray-200 shadow-lg rounded-full backdrop-blur-md hover:shadow-pink-300/50 transition-all"
            >
              <Icon size={26} className="text-gray-800" />
            </motion.a>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex gap-6 flex-wrap justify-center mt-10"
        >
          <motion.a
            whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(239,68,68,0.5)" }}
            whileTap={{ scale: 0.95 }}
            href="#about"
            className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 text-white font-semibold shadow-lg"
          >
            View My Work
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(16,185,129,0.5)" }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-10 py-4 rounded-full bg-gradient-to-r from-green-400 to-teal-500 text-white font-semibold shadow-lg"
          >
            Contact Me
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(99,102,241,0.5)" }}
            whileTap={{ scale: 0.95 }}
            href="/resume.pdf"
            target="_blank"
            className="px-10 py-4 rounded-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-semibold shadow-lg"
          >
            Download Resume
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.a
        initial={{ opacity: 0, y: 10 }}
        animate={{ y: [0, 10, 0], opacity: 1 }}
        transition={{ repeat: Infinity, duration: 2, delay: 1.2 }}
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
      >
        <ChevronDown size={38} className="text-gray-800" />
      </motion.a>
    </section>
  );
};

export default Hero;






