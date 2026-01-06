import { Award, ExternalLink, CheckCircle, Trophy, Star, Calendar } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'NPTEL - Cloud Computing',
      issuer: 'National Programme on Technology Enhanced Learning',
      date: '2023',
      description:
        'Comprehensive certification covering cloud computing fundamentals, architectures, service models, and deployment strategies.',
      skills: ['Cloud Computing', 'Cloud Architecture', 'IaaS', 'PaaS', 'SaaS'],
      icon: Award,
      color: 'from-blue-500 to-cyan-500',
      verified: true,
    },
    {
      title: 'NPTEL - Advanced Computer Architecture',
      issuer: 'National Programme on Technology Enhanced Learning',
      date: '2023',
      description:
        'Advanced certification focusing on computer organization, processor design, memory hierarchies, and parallel computing.',
      skills: [
        'Computer Architecture',
        'Processor Design',
        'Memory Systems',
        'Parallel Computing',
      ],
      icon: Award,
      color: 'from-purple-500 to-pink-500',
      verified: true,
    },
    {
      title: 'Microsoft Certification in Azure Fundamentals',
      issuer: 'Microsoft',
      date: '2024',
      description:
        'Foundation-level certification demonstrating understanding of cloud concepts, Azure services, security, privacy, compliance, and pricing.',
      skills: [
        'Microsoft Azure',
        'Cloud Services',
        'Azure Resources',
        'Cloud Security',
      ],
      icon: Award,
      color: 'from-green-500 to-teal-500',
      verified: true,
    },
    {
      title: 'EdX Certification in Communication and Teamwork',
      issuer: 'EdX',
      date: '2024',
      description:
        'Professional development certification focusing on effective communication strategies, team collaboration, and workplace productivity.',
      skills: [
        'Communication',
        'Team Collaboration',
        'Leadership',
        'Professional Skills',
      ],
      icon: Award,
      color: 'from-orange-500 to-red-500',
      verified: true,
    },
  ];

  const achievements = [
    {
      icon: Trophy,
      value: '4+',
      label: 'Certifications Earned',
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
    {
      icon: Star,
      value: '100%',
      label: 'Verified Credentials',
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      icon: CheckCircle,
      value: '3+',
      label: 'Technical Domains',
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
  ];

  return (
    <div className="page-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16 animate-scale-in">
          <h1 className="section-title">Certifications</h1>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
            Professional certifications validating my technical expertise and commitment
            to continuous learning
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 animate-scale-in">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-all duration-300 card-hover"
              >
                <div className={`inline-block p-4 ${achievement.bg} rounded-full mb-4`}>
                  <Icon size={32} className={achievement.color} />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">
                  {achievement.value}
                </h3>
                <p className="text-gray-600 font-medium">{achievement.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 card-hover overflow-hidden animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`bg-gradient-to-br ${cert.color} p-8 flex items-center justify-between`}>
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                      <Icon size={32} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {cert.title}
                      </h3>
                      <p className="text-white/90 font-medium">{cert.issuer}</p>
                    </div>
                  </div>
                  {cert.verified && (
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                      <CheckCircle size={24} className="text-white" />
                    </div>
                  )}
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Calendar size={18} />
                    <span className="font-medium">Issued: {cert.date}</span>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-6">
                    {cert.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">Key Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-300 w-full justify-center">
                    <ExternalLink size={18} />
                    View Certificate
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16 animate-scale-in">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 text-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <Trophy size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Academic Excellence</h3>
                <p className="text-blue-50 leading-relaxed">
                  Multiple NPTEL certifications demonstrate strong foundation in computer
                  science fundamentals and advanced topics.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <Star size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Industry Recognition</h3>
                <p className="text-purple-50 leading-relaxed">
                  Microsoft Azure certification validates practical cloud computing skills
                  and readiness for industry challenges.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 md:p-12 text-center animate-scale-in">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Committed to Continuous Learning
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-6">
            These certifications represent my dedication to staying current with industry
            standards and continuously expanding my technical knowledge. I actively pursue
            new learning opportunities to enhance my skills.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="px-6 py-3 bg-white rounded-lg shadow-md">
              <p className="text-sm text-gray-500 mb-1">Currently Pursuing</p>
              <p className="font-semibold text-gray-800">
                Advanced Full Stack Development
              </p>
            </div>
            <div className="px-6 py-3 bg-white rounded-lg shadow-md">
              <p className="text-sm text-gray-500 mb-1">Next Goal</p>
              <p className="font-semibold text-gray-800">AI & Machine Learning</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certifications;
