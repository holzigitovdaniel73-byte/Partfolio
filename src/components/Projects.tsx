import { ExternalLink, Github } from 'lucide-react';
import Project from '../assets/image.png';
import ImageCopy from '../assets/image copy.png';
import Image from '../assets/image copy 2.png';
import FreeFire from '../assets/image copy 3.png';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with cart, checkout, and payment integration',
      image: Project,
      tags: ['React', 'TypeScript', 'Tailwind'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates and team features',
      image: ImageCopy,
      tags: ['Next.js', 'React', 'Supabase'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather application with beautiful visualizations and forecasts',
      image: Image,
      tags: ['React', 'API', 'CSS3'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for tracking social media metrics across platforms',
      image: FreeFire,
      tags: ['React', 'Charts', 'Redux'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Portfolio Website',
      description: 'Modern portfolio template with smooth animations and responsive design',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'Tailwind', 'Vite'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Recipe Finder',
      description: 'Discover and save recipes with advanced search and filtering capabilities',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'API', 'LocalStorage'],
      github: '#',
      demo: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32 relative bg-white overflow-hidden">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white/50 rounded-2xl overflow-hidden border border-gray-300 hover:border-pink-400/50 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-pink-400/20"
            >
              <div className="relative h-48 overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent opacity-70"></div>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-pink-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs bg-pink-100/30 text-pink-500 rounded-full border border-pink-200/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-600 hover:text-pink-500 transition-colors"
                  >
                    <Github size={20} />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 text-gray-600 hover:text-pink-500 transition-colors"
                  >
                    <ExternalLink size={20} />
                    <span className="text-sm">Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-gray-300 rounded-full hover:bg-gradient-to-r hover:from-pink-400 hover:via-purple-500 hover:to-cyan-400 text-gray-900 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-pink-400/20"
          >
            <Github size={20} />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
