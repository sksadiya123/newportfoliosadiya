import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, MapPin } from 'lucide-react';

const Education: React.FC = () => {
  const educationData = [
    {
      institution: 'Vasireddy Venkatadri Institute of Technology',
      degree: 'Bachelors Of Technology in Computer Science and Engineering (AI & ML)',
      grade: 'CGPA - 8.73',
      duration: 'June 2022 – June 2026',
      status: 'Current',
      color: 'from-blue-500 to-purple-500'
    },
    {
      institution: 'Sri Chaitanya Junior College',
      degree: 'Class XII (BIEAP)',
      grade: 'Percentage - 96.6%',
      duration: '2022',
      status: 'Completed',
      color: 'from-green-500 to-teal-500'
    },
    {
      institution: 'Sri Chaitanya School',
      degree: 'Class X (SSC)',
      grade: 'Percentage - 100%',
      duration: '2020',
      status: 'Completed',
      color: 'from-purple-500 to-pink-500'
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
            Education
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My academic journey and achievements
          </p>
        </motion.div>

        <div className="space-y-8">
          {educationData.map((education, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 * index, duration: 0.8 }}
              className="relative"
            >
              {/* Timeline Line */}
              {index < educationData.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-20 bg-gradient-to-b from-gray-300 to-transparent hidden md:block" />
              )}

              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${education.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <GraduationCap className="text-white" size={32} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2 md:mb-0">
                        {education.institution}
                      </h3>
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                        education.status === 'Current' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {education.status}
                      </span>
                    </div>

                    <p className="text-lg text-gray-700 font-medium mb-3">{education.degree}</p>

                    <div className="flex flex-col sm:flex-row gap-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Award size={18} className="text-green-600" />
                        <span className="font-medium">{education.grade}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={18} className="text-blue-600" />
                        <span>{education.duration}</span>
                      </div>
                    </div>

                    {education.institution === 'Vasireddy Venkatadri Institute of Technology' && (
                      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-2">Specialization Highlights:</h4>
                        <ul className="text-blue-700 text-sm space-y-1">
                          <li>• Artificial Intelligence & Machine Learning Focus</li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Academic Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Academic Excellence</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">100%</span>
              </div>
              <h3 className="font-bold text-gray-800">Class X</h3>
              <p className="text-gray-600">Perfect Score</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-lg font-bold">96.6%</span>
              </div>
              <h3 className="font-bold text-gray-800">Class XII</h3>
              <p className="text-gray-600">Excellent Performance</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-lg font-bold">8.73</span>
              </div>
              <h3 className="font-bold text-gray-800">B.Tech CGPA</h3>
              <p className="text-gray-600">Current Standing</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Education;