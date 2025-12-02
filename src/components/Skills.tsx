import { useState, useEffect } from "react";
import { motion } from "framer-motion";

type CategoryKey = "frontend" | "tools" | "other";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("frontend");
  const [progress, setProgress] = useState<Record<CategoryKey, number[]>>({
    frontend: Array(6).fill(0),
    tools: Array(6).fill(0),
    other: Array(6).fill(0),
  });

  const skillCategories: Record<CategoryKey, { name: string; level: number }[]> = {
    frontend: [
      { name: "React", level: 70 },
      { name: "TypeScript", level: 50 },
      { name: "JavaScript", level: 70 },
      { name: "HTML5/CSS3", level: 98 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Next.js", level: 80 },
    ],
    tools: [
      { name: "Git", level: 90 },
      { name: "Webpack", level: 50 },
      { name: "Vite", level: 88 },
      { name: "Figma", level: 99 },
      { name: "VS Code", level: 95 },
      { name: "npm/yarn", level: 90 },
    ],
    other: [
      { name: "REST API", level: 75 },
      { name: "Responsive Design", level: 95 },
      { name: "Performance Optimization", level: 85 },
      { name: "Cross-browser Testing", level: 87 },
      { name: "Accessibility", level: 83 },
      { name: "Agile/Scrum", level: 80 },
    ],
  };

  const categories = [
    { key: "frontend" as CategoryKey, label: "Frontend" },
    { key: "tools" as CategoryKey, label: "Tools" },
    { key: "other" as CategoryKey, label: "Other" },
  ];

  // Прогресс анимациясы
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        [activeCategory]: prev[activeCategory].map((p, i) =>
          p < skillCategories[activeCategory][i].level ? p + 1 : p
        ),
      }));
    }, 20);
    return () => clearInterval(interval);
  }, [activeCategory]);

  return (
    <section id="skills" className="py-20 md:py-32 relative bg-white overflow-hidden">
      {/* Динамик фон эффекттери */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 2 }}
        className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] rounded-full bg-pink-200/30 blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 2 }}
        className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] rounded-full bg-cyan-200/30 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-gradientText">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        {/* Категориялар */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveCategory(category.key)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.key
                  ? "bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 text-white shadow-lg shadow-pink-400/30"
                  : "bg-slate-100 text-gray-700 hover:text-white hover:bg-slate-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Skills Progress */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skillCategories[activeCategory].map((skill, index) => (
            <div key={skill.name} className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-gray-800 font-medium">{skill.name}</span>
                <span className="text-pink-400">{progress[activeCategory][index]}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 rounded-full"
                  animate={{ width: `${progress[activeCategory][index]}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Статистика */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { number: "95%", label: "Client Satisfaction" },
            { number: "100%", label: "On-Time Delivery" },
            { number: "50+", label: "Projects Completed" },
            { number: "24/7", label: "Support Available" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-gray-300 hover:border-pink-400/50 transition-all duration-300"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <p className="text-gray-700">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

