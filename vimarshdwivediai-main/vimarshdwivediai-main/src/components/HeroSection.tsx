import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  console.log('HeroSection component is rendering...');

  useEffect(() => {
    console.log('HeroSection useEffect running...');
    setIsVisible(true);
  }, []);

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/VimarshDwivedi',
      label: 'GitHub'
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/vimarshdwivedi/',
      label: 'LinkedIn'
    },
    {
      icon: Mail,
      href: 'mailto:vimarshdwivedi260@gmail.com',
      label: 'Email'
    }
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="animated-background"></div>
      
      <div className="container mx-auto px-6 relative z-10 mt-16">
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Main heading with better spacing */}
          <div className="mb-8 mt-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent block">
                VIMARSH
              </span>
              <span className="text-foreground block mt-2">DWIVEDI</span>
            </h1>
            <div className="h-1 w-24 bg-gradient-primary mx-auto rounded-full"></div>
          </div>

          {/* Subtitle */}
          <p className={`text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            AI/ML Engineer & Full Stack Developer specializing in 
            <span className="text-secondary font-semibold"> Large Language Models</span>, 
            <span className="text-accent font-semibold"> RAG systems</span>, and 
            <span className="text-primary font-semibold"> scalable applications</span>
          </p>

          {/* Description */}
          <p className={`text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Currently developing LLM evaluation frameworks at CodeFeast with proven expertise in 
            TensorFlow, PyTorch, LangChain, and cloud technologies. Demonstrated track record of 
            building production-ready AI solutions with 40-90% performance improvements.
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <button className="hero-button group">
              <span className="flex items-center gap-2">
                <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Download Resume
              </span>
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-xl border border-primary/30 text-primary font-semibold hover:bg-primary/10 transition-all duration-300 hover:scale-105"
            >
              Get In Touch
            </button>
          </div>

          {/* Social Links */}
          <div className={`flex justify-center gap-6 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full border border-border/50 bg-card/30 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-110 group"
                  aria-label={social.label}
                >
                  <Icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;