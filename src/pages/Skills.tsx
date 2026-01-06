import { Code, Server, Database, Wrench, Layers, Brain, Sparkles } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Programming Languages',
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'SQL', level: 85 },
        { name: 'JavaScript', level: 70 },
      ],
    },
    {
      category: 'Frontend Technologies',
      icon: Layers,
      color: 'from-purple-500 to-pink-500',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'JavaScript', level: 70 },
        { name: 'Bootstrap', level: 85 },
        { name: 'React.js', level: 50 },
      ],
    },
    {
      category: 'Backend Technologies',
      icon: Server,
      color: 'from-green-500 to-teal-500',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      skills: [
        { name: 'Django', level: 70 },
        { name: 'Flask', level: 60 },
        { name: 'REST APIs', level: 60 },
        { name: 'Python', level: 90 },
      ],
    },
    {
      category: 'Databases',
      icon: Database,
      color: 'from-orange-500 to-red-500',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'MongoDB', level: 75 },
      ],
    },
    {
      category: 'Tools & Platforms',
      icon: Wrench,
      color: 'from-gray-600 to-gray-800',
      iconBg: 'bg-gray-100',
      iconColor: 'text-gray-600',
      skills: [
        { name: 'GitHub', level: 85 },
        { name: 'VS Code', level: 90 },
        { name: 'PyCharm', level: 85 },
        { name: 'Git', level: 80 },
      ],
    },
    {
      category: 'Additional Skills',
      icon: Brain,
      color: 'from-indigo-500 to-blue-500',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      skills: [
        { name: 'Cloud Computing', level: 50 },
        { name: 'Azure', level: 50 },
        { name: 'NLP (spaCy, NLTK)', level: 50 },
        { name: 'DSA', level: 50 },
      ],
    },
  ];

  const softSkills = [
    { name: 'Problem Solving', icon: Sparkles },
    { name: 'Team Collaboration', icon: Sparkles },
    { name: 'Communication', icon: Sparkles },
    { name: 'Quick Learning', icon: Sparkles },
    { name: 'Analytical Thinking', icon: Sparkles },
    { name: 'Time Management', icon: Sparkles },
  ];

  return (
    <div className="page-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16 animate-scale-in">
          <h1 className="section-title">Skills</h1>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
            A comprehensive overview of my technical expertise and competencies
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 card-hover animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 rounded-xl ${category.iconBg}`}>
                    <Icon className={category.iconColor} size={32} />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {category.category}
                  </h2>
                </div>

                <div className="space-y-6">
                  {category.skills.map((skill, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-700">
                          {skill.name}
                        </span>
                        <span className="text-sm font-medium text-gray-500">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
                          style={{
                            width: `${skill.level}%`,
                            animationDelay: `${idx * 0.1}s`,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-16 animate-scale-in">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-8 text-center">Soft Skills</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {softSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={24} className="text-cyan-300" />
                      <span className="font-semibold text-lg">{skill.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16 animate-scale-in">
          <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
            <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
              <Code size={32} className="text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">15+</h3>
            <p className="text-gray-600 font-medium">Technologies Mastered</p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
            <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
              <Layers size={32} className="text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">4+</h3>
            <p className="text-gray-600 font-medium">Years of Learning</p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
            <div className="inline-block p-4 bg-purple-100 rounded-full mb-4">
              <Brain size={32} className="text-purple-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">10+</h3>
            <p className="text-gray-600 font-medium">Projects Completed</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 md:p-12 text-center animate-scale-in">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Continuous Learning & Growth
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-6">
            I believe in continuous improvement and staying updated with the latest
            technologies. My skill set is constantly evolving as I explore new tools and
            frameworks to enhance my development capabilities.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="px-4 py-2 bg-white rounded-full text-gray-700 font-medium shadow-sm">
              Currently Learning: AI/ML
            </span>
            <span className="px-4 py-2 bg-white rounded-full text-gray-700 font-medium shadow-sm">
              Next: Advanced DSA
            </span>
            <span className="px-4 py-2 bg-white rounded-full text-gray-700 font-medium shadow-sm">
              Exploring: Cloud DevOps
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
