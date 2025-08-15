import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Target } from 'lucide-react';

const About: React.FC = () => {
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
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get to know more about my journey, passion, and aspirations in technology
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <Target className="text-white" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Career Objective</h2>
            </div>
            
            <p className="text-gray-600 leading-relaxed text-lg">
              Aspiring Software Engineer with strong computer science fundamentals and expertise in full stack development, 
              software development, and object-oriented programming (OOP). Proficient in programming languages and dedicated 
              to delivering efficient, scalable solutions. Eager to contribute technical skills and collaborate within a 
              dynamic team to drive project success and innovation. Seeking an opportunity to grow professionally while 
              making a meaningful impact.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="space-y-6"
          >
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Personal Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="text-blue-600" size={20} />
                  <span className="text-gray-700">Telaprolu, Guntur District, Andhra Pradesh</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-purple-600" size={20} />
                  <div className="flex flex-col">
                    <span className="text-gray-700">sadisadi3180@gmail.com</span>
                    <span className="text-gray-700">22bq1a42e2@vvit.net</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Interests</h3>
              <div className="flex flex-wrap gap-3">
                {['Reading Books', 'Yoga & Meditation', 'Music', 'Painting', 'Active & Well-being'].map((interest, index) => (
                  <span
                    key={index}
                    className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Current Status</h3>
              <p className="text-gray-700">
                <strong>Student</strong> at Vasireddy Venkatadri Institute of Technology
              </p>
              <p className="text-gray-600">B.Tech in Computer Science and Engineering (AI & ML)</p>
              <p className="text-gray-600">CGPA: 8.73 | Expected Graduation: June 2026</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;