import { ExternalLink, Github, Folder, Code, Database, Brain } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'AI-Powered Interview Bot',
      description:
        'An intelligent web application that simulates interview scenarios, provides instant feedback, and analyzes resumes for job seekers. The bot uses Natural Language Processing to evaluate answers and deliver personalized recommendations.',
      longDescription:
        'This comprehensive platform helps job seekers prepare for interviews by simulating real-world scenarios. The application features resume analysis, question generation based on job roles, and detailed feedback on responses.',
      technologies: [
        'Python',
        'Flask',
        'HTML5',
        'CSS3',
        'JavaScript',
        'MySQL',
        'spaCy',
        'NLTK',
      ],
      features: [
        'Responsive UI with smooth user experience',
        'Backend APIs for interview simulation',
        'NLP integration for answer analysis',
        'Resume parsing and skills extraction',
        'Personalized feedback generation',
        'MySQL database for data storage',
      ],
      icon: Brain,
      color: 'from-blue-500 to-cyan-500',
      category: 'Full-Stack',
    },
  ];

  const additionalProjects = [
    {
      title: 'Portfolio Website',
      description: 'Modern, responsive personal portfolio showcasing projects and skills',
      technologies: ['React.js', 'Tailwind CSS', 'TypeScript'],
      icon: Code,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Cloud Computing Labs',
      description: 'Hands-on projects demonstrating cloud infrastructure and deployment',
      technologies: ['Azure', 'Cloud Architecture', 'DevOps'],
      icon: Database,
      color: 'from-green-500 to-teal-500',
    },
    {
      title: 'Data Structures Implementation',
      description: 'Comprehensive implementation of DSA concepts in Python',
      technologies: ['Python', 'Algorithms', 'Problem Solving'],
      icon: Folder,
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="page-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16 animate-scale-in">
          <h1 className="section-title">Projects</h1>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
            A showcase of my technical projects and practical implementations
          </p>
        </div>

        <div className="mb-16 animate-scale-in">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Featured Project</h2>
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className={`bg-gradient-to-br ${project.color} p-12 flex flex-col justify-center items-center text-white`}>
                    <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-12 mb-6">
                      <Icon size={80} className="text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-center mb-3">
                      {project.title}
                    </h3>
                    <p className="text-lg text-white/90 text-center">
                      {project.category}
                    </p>
                  </div>

                  <div className="p-8 lg:p-12 flex flex-col justify-between">
                    <div>
                      <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                        {project.description}
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {project.longDescription}
                      </p>

                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-800 mb-3 text-lg">
                          Key Features:
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {project.features.map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-gray-600"
                            >
                              <span className="text-blue-600 mt-1">•</span>
                              <span className="text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-800 mb-3 text-lg">
                          Technologies Used:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-4 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 text-gray-700 rounded-lg text-sm font-medium border border-blue-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
                        <Github size={20} />
                        View Code
                      </button>
                      <button className="flex items-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-all duration-300">
                        <ExternalLink size={20} />
                        Live Demo
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="animate-scale-in">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Other Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 card-hover overflow-hidden"
                >
                  <div className={`bg-gradient-to-br ${project.color} p-8 flex justify-center items-center`}>
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                      <Icon size={48} className="text-white" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors duration-300">
                        <Github size={16} />
                        Code
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors duration-300">
                        <ExternalLink size={16} />
                        Demo
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 md:p-12 animate-scale-in">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              More Projects Coming Soon
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
              I'm constantly working on new projects and learning new technologies. Stay
              tuned for more exciting work!
            </p>
            <a
              href="https://github.com/bandlasushma"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-all duration-300 hover:scale-105"
            >
              <Github size={20} />
              View All on GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
