import { Link } from 'react-router-dom';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import profilePic from '../Profile pic .jpeg';

const Home = () => {

  const stats = [
    { label: 'Years Learning', value: '4+' },
    { label: 'Projects Completed', value: '2' },
    { label: 'Technologies', value: '8+' },
  ];

  const handleDownloadResume = () => {
    window.open('https://drive.google.com/file/d/1haTbQz9CZaPCJBpFXSnsQw8koAupQC69/view?usp=drivesdk', '_blank');
  };

  return (
    <div className="page-container">
      <div className="min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left space-y-6 order-2 lg:order-1">
              <div className="space-y-2">
                <p className="text-lg text-gray-600 font-medium">Hello, I'm</p>
                <h1 className="text-5xl md:text-6xl font-bold text-blue-900 leading-tight">
                  Sushma Bandla
                </h1>
                <h2 className="text-3xl md:text-4xl font-semibold gradient-text">
                  Full-Stack Developer
                </h2>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Recent Computer Science graduate passionate about creating innovative web
                solutions. I specialize in building responsive, user-friendly applications
                using modern technologies and best practices.
              </p>

              <div className="grid grid-cols-3 gap-4 py-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-4 shadow-md hover:shadow-xl transition-shadow duration-300"
                  >
                    <p className="text-2xl font-bold text-blue-600">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Get In Touch
                  <ArrowRight size={18} />
                </Link>
                <button
                  onClick={handleDownloadResume}
                  className="btn-outline flex items-center gap-2"
                >
                  <Download size={18} />
                  Download Resume
                </button>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <p className="text-gray-600 font-medium">Connect with me:</p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/bandlasushma"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-100 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label="GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sushma-bandla-0a6085324"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-100 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="mailto:sushmabandla057@gmail.com"
                    className="p-3 bg-gray-100 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>

            <div className="animate-slide-in-right order-1 lg:order-2">
              <div className="relative rounded-3xl p-8 shadow-2xl flex justify-center bg-gradient-to-br from-blue-50 to-cyan-50">
                <div className="w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center overflow-hidden mx-auto">
                  <img
                    src={profilePic}
                    alt="Sushma Bandla - Full-Stack Developer"
                    className="w-72 h-72 sm:w-80 sm:h-80 object-cover rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 animate-scale-in">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 md:p-12 text-white text-center shadow-2xl">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Let's Build Something Amazing Together
              </h3>
              <p className="text-lg text-blue-50 mb-6 max-w-2xl mx-auto">
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/projects" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 hover:text-white transition-all duration-300 hover:scale-105">
                  View My Work
                </Link>
                <Link to="/about" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 hover:text-white transition-all duration-300">
                  Learn More About Me
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
