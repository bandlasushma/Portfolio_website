import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, User, Briefcase, FolderGit2, Code, Award, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/about', label: 'About', icon: User },
    { path: '/experience', label: 'Experience', icon: Briefcase },
    { path: '/projects', label: 'Projects', icon: FolderGit2 },
    { path: '/skills', label: 'Skills', icon: Code },
    { path: '/certifications', label: 'Certifications', icon: Award },
    { path: '/contact', label: 'Contact', icon: Mail },
  ];

  const isActive = (path: string) => location.pathname === path;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navbarClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    scrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
  }`;

  const linkBaseClasses = 'flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 font-medium';

  const getLinkClasses = (path: string) => {
    const active = isActive(path);
    if (scrolled) {
      return `${linkBaseClasses} ${
        active
          ? 'text-white bg-blue-900'
          : 'text-gray-700 hover:text-white hover:bg-blue-900'
      }`;
    }
    return `${linkBaseClasses} ${
      active
        ? 'text-white bg-blue-900 shadow-md'
        : 'text-gray-800 hover:text-white hover:bg-blue-900'
    }`;
  };

  const mobileLinkClasses = (path: string) => {
    const active = isActive(path);
    return `${linkBaseClasses} w-full ${
      active
        ? 'text-blue-600 bg-blue-50'
        : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
    }`;
  };

  const logoClasses = scrolled ? 'text-blue-600' : 'text-gray-800';
  const menuButtonClasses = scrolled ? 'text-gray-800' : 'text-gray-800';

  return (
    <nav className={navbarClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className={`text-2xl font-bold transition-colors duration-300 ${logoClasses} hover:text-blue-600`}
          >
            <span className="gradient-text">Sushma Bandla</span>
          </Link>

          <div className="hidden lg:flex items-center space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={getLinkClasses(link.path)}
                >
                  <Icon size={18} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          <button
            onClick={toggleMenu}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${menuButtonClasses} hover:bg-gray-100`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden mt-4 py-4 bg-white rounded-lg shadow-xl animate-scale-in">
            <div className="flex flex-col space-y-2 px-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={mobileLinkClasses(link.path)}
                  >
                    <Icon size={18} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
