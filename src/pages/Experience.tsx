import { Briefcase, Calendar, MapPin, CheckCircle, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Python Full Stack Development Intern',
      company: 'Brain O vision Solutions',
      location: 'Remote',
      duration: 'Dec 2024 – April 2025',
      type: 'Internship',
      status: 'Current',
      responsibilities: [
        'Developing full-stack web applications using Python, Django, and Flask frameworks',
        'Building responsive user interfaces with HTML5, CSS3, JavaScript, and React.js',
        'Implementing RESTful APIs and integrating with databases like MySQL and PostgreSQL',
        'Collaborating with team members on real-world projects and code reviews',
        'Learning industry best practices for software development and deployment',
      ],
      skills: ['Python', 'Django', 'Flask', 'React.js', 'MySQL', 'REST APIs'],
      color: 'blue',
    },
    {
      role: 'Training on Python Full Stack with AI & DSA',
      company: 'IHUB, Quality Thoughts',
      location: 'Hybrid',
      duration: 'July 2025 – Nov 2025',
      type: 'Training Program',
      status: 'Upcoming',
      responsibilities: [
        'Comprehensive training on Python programming and full-stack development',
        'Learning Artificial Intelligence and Machine Learning concepts and implementations',
        'Mastering Data Structures and Algorithms for problem-solving',
        'Building end-to-end applications with modern frameworks and tools',
        'Working on hands-on projects to apply theoretical knowledge',
      ],
      skills: ['Python', 'AI/ML', 'DSA', 'Full Stack', 'Problem Solving'],
      color: 'green',
    },
    {
      role: 'Virtual Internship on Cloud Computing',
      company: 'Tech Mindsparc',
      location: 'Remote',
      duration: 'July 2023 – Oct 2023',
      type: 'Virtual Internship',
      status: 'Completed',
      responsibilities: [
        'Gained comprehensive understanding of cloud computing concepts and architectures',
        'Learned about various cloud service models (IaaS, PaaS, SaaS)',
        'Explored cloud platforms and their services including deployment strategies',
        'Completed practical assignments on cloud infrastructure and services',
        'Obtained hands-on experience with cloud-based application development',
      ],
      skills: ['Cloud Computing', 'Azure', 'Cloud Architecture', 'Deployment'],
      color: 'purple',
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      Current: 'bg-green-100 text-green-800 border-green-200',
      Upcoming: 'bg-blue-100 text-blue-800 border-blue-200',
      Completed: 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return styles[status as keyof typeof styles] || styles.Completed;
  };

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        border: 'border-blue-500',
        bg: 'bg-blue-500',
        icon: 'text-blue-600',
        gradient: 'from-blue-50 to-blue-100',
      },
      green: {
        border: 'border-green-500',
        bg: 'bg-green-500',
        icon: 'text-green-600',
        gradient: 'from-green-50 to-green-100',
      },
      purple: {
        border: 'border-purple-500',
        bg: 'bg-purple-500',
        icon: 'text-purple-600',
        gradient: 'from-purple-50 to-purple-100',
      },
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="page-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16 animate-scale-in">
          <h1 className="section-title">Experience</h1>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
            My professional journey through internships and training programs
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-200 via-green-200 to-purple-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              const colorClasses = getColorClasses(exp.color);
              const animationClass = isEven ? 'animate-slide-in-left' : 'animate-slide-in-right';

              return (
                <div
                  key={index}
                  className={`relative ${animationClass}`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div
                    className={`flex flex-col md:flex-row gap-8 items-center ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className="w-full md:w-5/12">
                      {isEven ? (
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-lg bg-gradient-to-br ${colorClasses.gradient}`}>
                              <Briefcase className={colorClasses.icon} size={24} />
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusBadge(
                                exp.status
                              )}`}
                            >
                              {exp.status}
                            </span>
                          </div>

                          <h3 className="text-2xl font-bold text-gray-800 mb-2">
                            {exp.role}
                          </h3>
                          <p className={`text-lg font-semibold ${colorClasses.icon} mb-4`}>
                            {exp.company}
                          </p>

                          <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar size={16} />
                              <span>{exp.duration}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin size={16} />
                              <span>{exp.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Award size={16} />
                              <span>{exp.type}</span>
                            </div>
                          </div>

                          <div className="mb-6">
                            <h4 className="font-semibold text-gray-800 mb-3">
                              Key Responsibilities:
                            </h4>
                            <ul className="space-y-2">
                              {exp.responsibilities.map((resp, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-gray-600">
                                  <CheckCircle
                                    size={16}
                                    className={`mt-1 flex-shrink-0 ${colorClasses.icon}`}
                                  />
                                  <span className="text-sm">{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-semibold text-gray-800 mb-3">
                              Technologies Used:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.skills.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className={`px-3 py-1 bg-gradient-to-r ${colorClasses.gradient} text-gray-700 rounded-full text-sm font-medium`}
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="hidden md:block"></div>
                      )}
                    </div>

                    <div className="hidden md:flex w-2/12 justify-center relative z-10">
                      <div
                        className={`w-16 h-16 rounded-full ${colorClasses.bg} flex items-center justify-center shadow-lg`}
                      >
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                          <Briefcase className={colorClasses.icon} size={24} />
                        </div>
                      </div>
                    </div>

                    <div className="w-full md:w-5/12">
                      {!isEven ? (
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-lg bg-gradient-to-br ${colorClasses.gradient}`}>
                              <Briefcase className={colorClasses.icon} size={24} />
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusBadge(
                                exp.status
                              )}`}
                            >
                              {exp.status}
                            </span>
                          </div>

                          <h3 className="text-2xl font-bold text-gray-800 mb-2">
                            {exp.role}
                          </h3>
                          <p className={`text-lg font-semibold ${colorClasses.icon} mb-4`}>
                            {exp.company}
                          </p>

                          <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar size={16} />
                              <span>{exp.duration}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin size={16} />
                              <span>{exp.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Award size={16} />
                              <span>{exp.type}</span>
                            </div>
                          </div>

                          <div className="mb-6">
                            <h4 className="font-semibold text-gray-800 mb-3">
                              Key Responsibilities:
                            </h4>
                            <ul className="space-y-2">
                              {exp.responsibilities.map((resp, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-gray-600">
                                  <CheckCircle
                                    size={16}
                                    className={`mt-1 flex-shrink-0 ${colorClasses.icon}`}
                                  />
                                  <span className="text-sm">{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-semibold text-gray-800 mb-3">
                              Technologies Used:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.skills.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className={`px-3 py-1 bg-gradient-to-r ${colorClasses.gradient} text-gray-700 rounded-full text-sm font-medium`}
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="hidden md:block"></div>
                      )}
                    </div>

                    <div className="md:hidden w-full">
                      {isEven && (
                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-lg bg-gradient-to-br ${colorClasses.gradient}`}>
                              <Briefcase className={colorClasses.icon} size={24} />
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusBadge(
                                exp.status
                              )}`}
                            >
                              {exp.status}
                            </span>
                          </div>

                          <h3 className="text-2xl font-bold text-gray-800 mb-2">
                            {exp.role}
                          </h3>
                          <p className={`text-lg font-semibold ${colorClasses.icon} mb-4`}>
                            {exp.company}
                          </p>

                          <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar size={16} />
                              <span>{exp.duration}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin size={16} />
                              <span>{exp.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Award size={16} />
                              <span>{exp.type}</span>
                            </div>
                          </div>

                          <div className="mb-6">
                            <h4 className="font-semibold text-gray-800 mb-3">
                              Key Responsibilities:
                            </h4>
                            <ul className="space-y-2">
                              {exp.responsibilities.map((resp, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-gray-600">
                                  <CheckCircle
                                    size={16}
                                    className={`mt-1 flex-shrink-0 ${colorClasses.icon}`}
                                  />
                                  <span className="text-sm">{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-semibold text-gray-800 mb-3">
                              Technologies Used:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.skills.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className={`px-3 py-1 bg-gradient-to-r ${colorClasses.gradient} text-gray-700 rounded-full text-sm font-medium`}
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 md:p-12 text-white text-center animate-scale-in">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Building Experience, One Project at a Time
          </h3>
          <p className="text-lg text-blue-50 max-w-2xl mx-auto">
            Each experience has contributed to my growth as a developer, enhancing my
            skills and understanding of real-world software development.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Experience;
