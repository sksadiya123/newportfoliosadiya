import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, Building } from 'lucide-react';

const Certifications: React.FC = () => {
  const certifications = [
    {
      title: 'Programming in Java',
      provider: 'NPTEL',
      category: 'Programming',
      description: 'Comprehensive Java programming course covering OOP concepts and advanced topics',
      color: 'from-blue-500 to-indigo-500',
      link: 'https://nptel.ac.in/courses/106/105/106105191/'
    },
    {
      title: 'Cloud Computing',
      provider: 'NPTEL',
      category: 'Cloud Technology',
      description: 'Fundamentals of cloud computing, architecture, and deployment models',
      color: 'from-purple-500 to-blue-500',
      link: 'https://nptel.ac.in/courses/106/105/106105222/'
    },
    {
      title: 'AWS Cloud Foundations',
      provider: 'Amazon Web Services',
      category: 'Cloud Certification',
      description: 'Fundamental understanding of AWS cloud services and architecture',
      color: 'from-orange-500 to-yellow-500',
      link: 'https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/'
    },
    {
      title: 'AWS Cloud Architect',
      provider: 'Amazon Web Services',
      category: 'Cloud Architecture',
      description: 'Advanced AWS architectural principles and best practices',
      color: 'from-orange-600 to-red-500',
      link: 'https://aws.amazon.com/training/path-architecting/'
    },
    {
      title: 'SQL Fundamentals',
      provider: 'Scaler Academy',
      category: 'Database',
      description: 'Database design, SQL queries, and database optimization techniques',
      color: 'from-green-500 to-teal-500',
      link: 'https://www.scaler.com/topics/sql/'
    },
    {
      title: 'Full Stack Development',
      provider: 'Infosys Springboard',
      category: 'Web Development',
      description: 'Complete full-stack web development using modern technologies',
      color: 'from-cyan-500 to-blue-500',
      link: 'https://infyspringboard.onwingspan.com/web/en/page/infosys-springboard'
    }
  ];

  const specialCertifications = [
    {
      title: 'Development, Data Analytics, Cyber Security Job Simulation',
      provider: 'Deloitte (via Forage)',
      category: 'Professional Simulation',
      description: 'Hands-on experience in enterprise-level development, data analytics, and cybersecurity practices',
      color: 'from-purple-600 to-indigo-600',
      link: 'https://www.theforage.com/virtual-internships/prototype/YPWCiGNTkr6QxcpEu/Technology%20Virtual%20Experience'
    },
    {
      title: 'Introduction to Web Development with HTML5, CSS3, and JavaScript',
      provider: 'IBM via edX',
      category: 'Web Fundamentals',
      description: 'Foundational web development skills with modern HTML5, CSS3, and JavaScript from IBM',
      color: 'from-red-500 to-pink-500',
      link: 'https://www.edx.org/course/introduction-to-web-development-with-html-css-javascrip'
    },
    {
      title: 'Natural Language Processing with Azure AI Language',
      provider: 'Microsoft Learn',
      category: 'AI/ML Certification',
      description: 'Microsoft certified in NLP solutions using Azure AI Language services',
      color: 'from-blue-600 to-cyan-600',
      link: 'https://learn.microsoft.com/en-us/training/paths/develop-language-solutions-azure-ai/'
    },
    {
      title: 'Applied AI Lab',
      provider: 'WorldQuant University',
      category: 'Artificial Intelligence',
      description: 'Practical application of AI and machine learning techniques',
      color: 'from-indigo-500 to-purple-500',
      link: 'https://www.wqu.edu/programs/applied-ai-lab/'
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
            Certifications
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional certifications and achievements that validate my technical expertise
          </p>
        </motion.div>

        {/* Core Certifications */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Core Technical Certifications</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.8 }}
                className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${cert.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Award className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      {cert.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-800 mb-2">{cert.title}</h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <Building size={14} className="text-gray-500" />
                  <span className="text-sm font-medium text-gray-600">{cert.provider}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Special Certifications */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Specialized Certifications</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {specialCertifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 * index, duration: 0.8 }}
                className="bg-white/70 backdrop-blur-sm rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Award className="text-white" size={28} />
                  </div>

                  <div className="flex-1">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 block">
                      {cert.category}
                    </span>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{cert.title}</h3>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <Building size={16} className="text-gray-500" />
                      <span className="text-sm font-medium text-gray-600">{cert.provider}</span>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-4">{cert.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Internships */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Virtual Internships</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">AWS Cloud Virtual Internship</h3>
              <div className="flex items-center gap-2 mb-3">
                <Calendar size={16} className="text-gray-600" />
                <span className="text-gray-600">April 2024 - June 2024</span>
              </div>
              <p className="text-gray-700">Hands-on experience with AWS cloud services, architecture design, and deployment strategies.</p>
            </div>

            <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Web Full Stack Developer Internship</h3>
              <div className="flex items-center gap-2 mb-3">
                <Calendar size={16} className="text-gray-600" />
                <span className="text-gray-600">October 2024 - December 2024</span>
              </div>
              <p className="text-gray-700">Complete full-stack web development experience using modern frameworks and technologies.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Certifications;