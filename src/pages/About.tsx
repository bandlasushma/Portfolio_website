import { GraduationCap, Heart, Target, Lightbulb, Trophy, Users } from 'lucide-react';

const About = () => {
  const educationData = [
    {
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'Sree Venkateswara College of Engineering',
      duration: '2021 - 2025',
      percentage: '84%',
      icon: GraduationCap,
    },
    {
      degree: 'Intermediate Education (MPC)',
      institution: "ST. Mary's Junior College",
      duration: '2019 - 2021',
      percentage: '89%',
      icon: GraduationCap,
    },
  ];

  const interests = [
    {
      icon: Target,
      title: 'Problem Solving',
      description: 'Love tackling complex challenges and finding elegant solutions',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Always exploring new technologies and creative approaches',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Enjoy working in teams and learning from others',
    },
    {
      icon: Trophy,
      title: 'Continuous Learning',
      description: 'Committed to staying updated with industry trends',
    },
  ];

  const highlights = [
    {
      title: 'Technical Expertise',
      description: 'Strong foundation in both frontend and backend development with hands-on experience in modern frameworks and tools.',
    },
    {
      title: 'Academic Excellence',
      description: 'Consistent academic performance with a strong understanding of computer science fundamentals.',
    },
    {
      title: 'Practical Experience',
      description: 'Completed multiple internships and training programs to gain real-world development experience.',
    },
    {
      title: 'Quick Learner',
      description: 'Adaptable and eager to learn new technologies to solve problems efficiently.',
    },
  ];

  return (
    <div className="page-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16 animate-scale-in">
          <h1 className="section-title">About Me</h1>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
            A passionate and dedicated Full-Stack Developer with a strong foundation in
            Computer Science
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="animate-slide-in-left space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Heart className="text-blue-600" size={24} />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">My Story</h2>
              </div>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  I am a recent graduate from Sree Venkateswara College of Engineering with
                  a Bachelor's degree in Computer Science and Engineering. My journey in
                  technology has been driven by curiosity and a genuine passion for
                  creating impactful solutions.
                </p>
                <p>
                  Throughout my academic journey, I developed a strong interest in both
                  Front-End and Back-End technologies. I believe in writing clean,
                  efficient code and building applications that provide exceptional user
                  experiences.
                </p>
                <p>
                  I'm constantly learning and adapting to new technologies, frameworks, and
                  best practices. My goal is to contribute to innovative projects while
                  growing as a professional developer in a dynamic team environment.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 card-hover"
                >
                  <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-slide-in-right space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <GraduationCap className="text-blue-600" size={28} />
                Education
              </h2>
              <div className="space-y-6">
                {educationData.map((edu, index) => {
                  const Icon = edu.icon;
                  return (
                    <div
                      key={index}
                      className="border-l-4 border-blue-600 pl-6 py-4 hover:bg-gray-50 transition-colors duration-300 rounded-r-lg"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-800 text-lg">
                          {edu.degree}
                        </h3>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          {edu.percentage}
                        </span>
                      </div>
                      <p className="text-gray-600 font-medium">{edu.institution}</p>
                      <p className="text-gray-500 text-sm mt-1">{edu.duration}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 text-white shadow-lg">
              <h2 className="text-2xl font-bold mb-2">Career Objective</h2>
              <p className="leading-relaxed text-blue-50">
                To secure a challenging IT position that leverages my strong foundation in
                Computer Science and Engineering. Eager to contribute my technical skills,
                passion for problem-solving, and dedication to continuous learning to a
                dynamic team, while gaining practical experience and developing my
                expertise in software development.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16 animate-scale-in">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            What Drives Me
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest, index) => {
              const Icon = interest.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 card-hover"
                >
                  <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                    <Icon className="text-blue-600" size={32} />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">{interest.title}</h3>
                  <p className="text-sm text-gray-600">{interest.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 md:p-12 text-center animate-scale-in">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Ready to Make an Impact
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            I'm excited to bring my skills, enthusiasm, and fresh perspective to a
            forward-thinking organization. Let's create something remarkable together!
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
