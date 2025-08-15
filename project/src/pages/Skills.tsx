import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Cloud, Cpu, GitBranch, Monitor } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: ['Java', 'Python', 'JavaScript'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Web Development',
      icon: Monitor,
      skills: ['HTML', 'CSS', 'MongoDB', 'Express.js', 'React.js', 'Node.js'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Databases',
      icon: Database,
      skills: ['SQL', 'MongoDB'],
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'AI/ML & Data Science',
      icon: Cpu,
      skills: ['TensorFlow', 'scikit-learn', 'NLP'],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Cloud Technologies',
      icon: Cloud,
      skills: ['AWS Foundation', 'AWS Architect', 'Cloud Computing'],
      color: 'from-indigo-500 to-purple-500'
    },
    {
      title: 'Development Tools',
      icon: GitBranch,
      skills: ['Git', 'GitHub', 'Visual Studio Code', 'Jupyter Notebook'],
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const coreSkills = [
    'Data Structures & Algorithms',
    'Object-Oriented Programming (OOP)',
    'Database Management Systems (DBMS)',
    'Operating Systems',
    'Software Development Life Cycle'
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
            Skills & Expertise
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Technical skills and technologies I work with
          </p>
        </motion.div>

        {/* Core Concepts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Core Computer Science Concepts</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {coreSkills.map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 px-6 py-3 rounded-full font-medium shadow-md hover:shadow-lg transition-all duration-300"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.8 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
                </div>
                
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 0.2 + skillIndex * 0.1, duration: 0.8 }}
                      className="bg-gray-100 rounded-full p-3"
                    >
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Coding Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Coding Profiles</h2>
          <div className="flex justify-center">
            <a
              href="https://leetcode.com/u/sadiya_08/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-3 rounded-full font-medium hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              LeetCode Profile
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;