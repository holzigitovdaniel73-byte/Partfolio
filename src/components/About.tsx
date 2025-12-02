import { Code2, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useState, MouseEvent } from "react";

const About = () => {
  const features = [
    {
      icon: <Code2 size={32} />,
      title: "Clean Code",
      description:
        "Writing maintainable and scalable code following best practices",
    },
    {
      icon: <Zap size={32} />,
      title: "Fast Performance",
      description:
        "Optimizing applications for speed and excellent user experience",
    },
    {
      icon: <Users size={32} />,
      title: "User-Focused",
      description:
        "Creating intuitive interfaces that users love to interact with",
    },
  ];

  const handleContact = () => {
    window.location.href = "#contact"; // Contact секциясына өтүү
  };

  const handleProjects = () => {
    window.location.href = "#projects"; // Projects секциясына өтүү
  };

  // Курсорго жараша фон түстөрүн өзгөртүү логикасы
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      id="about"
      className="relative py-24 md:py-36 bg-white overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Динамик фон эффекттери */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2 }}
        className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-pink-200/40 blur-3xl"
        style={{
          transform: `translate(${mousePos.x / 30}px, ${mousePos.y / 30}px)`,
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2 }}
        className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-cyan-200/40 blur-3xl"
        style={{
          transform: `translate(${mousePos.x / -40}px, ${mousePos.y / -40}px)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-gradientText">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-gray-800 text-lg leading-relaxed">
              I'm a passionate frontend developer who loves creating seamless
              web experiences. My expertise spans modern web technologies,
              turning ideas into reality with clean, efficient code.
            </p>
            <p className="text-gray-800 text-lg leading-relaxed">
              Skilled in responsive design, state management, and constantly
              learning new technologies to deliver cutting-edge solutions.
            </p>
            <p className="text-gray-800 text-lg leading-relaxed">
              Outside of coding, I enjoy exploring frameworks, contributing to
              open-source projects, and sharing knowledge with the developer
              community.
            </p>

            <div className="flex gap-4 mt-6 flex-wrap">
              <button
                onClick={handleProjects}
                className="px-6 py-3 bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
              >
                View Projects
              </button>
              <button
                onClick={handleContact}
                className="px-6 py-3 border border-pink-400 text-pink-400 font-semibold rounded-xl hover:bg-pink-400 hover:text-white transition-all duration-300"
              >
                Contact Me
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="aspect-square w-80 md:w-96 rounded-3xl bg-gradient-to-br from-pink-200/30 to-cyan-200/30 backdrop-blur-md p-10 flex flex-col items-center justify-center border border-pink-400/20 hover:scale-105 transition-transform duration-500">
              <div className="text-center space-y-5">
                <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                  3+
                </div>
                <p className="text-xl md:text-2xl text-gray-700">
                  Monthly Experience
                </p>
                <div className="grid grid-cols-2 gap-6 pt-8">
                  <div>
                    <div className="text-4xl font-bold text-pink-400">20+</div>
                    <p className="text-sm text-gray-500">Projects</p>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-pink-400">10+</div>
                    <p className="text-sm text-gray-500">Clients</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="p-8 rounded-3xl bg-white/50 backdrop-blur-md border border-gray-300 hover:border-pink-400/50 transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <div className="text-pink-400 mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
