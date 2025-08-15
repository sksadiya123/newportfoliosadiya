import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Server, Globe, Database, Smartphone } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'AyuStream: AYUSH Startup Integration & Growth',
      description: 'A secure, user-friendly portal to simplify and accelerate AYUSH startup registrations with comprehensive management features.',
      technologies: ['MySQL', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
      category: 'Full-Stack Web',
      icon: Server,
      color: 'from-blue-500 to-cyan-500',
      status: 'In Development',
      features: [
        'Secure user authentication system',
        'Streamlined registration process',
        'Comprehensive startup management',
        'Admin dashboard and analytics'
      ],
      githubLink: 'https://github.com/shaiksadiya/ayustream-portal',
      liveLink: null
    },
    {
      title: 'Education Platform for Underserved Communities',
      description: 'A full-stack web platform providing educational access to people with no formal education access, featuring AI/ML integration and predictive analytics.',
      technologies: ['React.js', 'Node.js', 'PostgreSQL', 'AI/ML', 'Cloud Computing'],
      category: 'EdTech Platform',
      icon: Globe,
      color: 'from-green-500 to-teal-500',
      status: 'Completed',
      features: [
        'AI-powered personalized learning paths',
        'Real-time progress tracking',
        'Interactive learning modules',
        'Scalable cloud infrastructure'
      ],
      githubLink: 'https://github.com/shaiksadiya/education-platform',
      liveLink: null
    },
    {
      title: 'Hospital Management System',
      description: 'A comprehensive hospital management system with patient records, appointment scheduling, and staff management built using Java OOP principles.',
      technologies: ['Java', 'MySQL', 'JDBC', 'Swing', 'OOP'],
      category: 'Desktop Application',
      icon: Database,
      color: 'from-purple-500 to-pink-500',
      status: 'Completed',
      features: [
        'Patient record management',
        'Appointment scheduling system',
        'Staff and inventory management',
        'Report generation and analytics'
      ],
      githubLink: 'https://github.com/shaiksadiya/hospital-management-system',
      liveLink: null
    }
  ];

  const miniProjects = [
    {
      title: 'Amazon Clone',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      description: 'E-commerce website clone with shopping cart functionality',
      githubLink: 'https://github.com/shaiksadiya/amazon-clone'
    },
    {
      title: 'Personal Portfolio Website',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      description: 'Responsive personal portfolio with modern design',
      githubLink: 'https://github.com/shaiksadiya/portfolio-website'
    }
  ];

  return (
    <div className="relative z-10 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing my development skills through real-world applications and innovative solutions
          </p>
        </motion.div>

        {/* Major Projects */}
        <div className="space-y-12 mb-16">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index, duration: 0.8 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${project.color} rounded-full flex items-center justify-center`}>
                        <Icon className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800">{project.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          project.status === 'Completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {project.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="text-gray-600 flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-4">
                      <a
                        href="https://github.com/sksadiya123/educonnect-platform"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        <Github size={16} />
                        Code
                      </a>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-800 mb-2">Category</h5>
                      <p className="text-gray-600 text-sm">{project.category}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mini Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Mini Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {miniProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/sksadiya123/educonnect-platform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  <Github size={16} />
                  View Code
                </a>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;