import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Award, Code } from 'lucide-react';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const education = [
    {
      degree: "Bachelor of Technology in Computer Science Engineering",
      institution: "Vellore Institute of Technology, Bhopal",
      period: "Expected May 2026",
      grade: "CGPA: 8.28/10.0"
    },
    {
      degree: "Higher Secondary Education (Class XII)",
      institution: "Kendriya Vidyalaya, Aliganj, Lucknow",
      period: "June 2021",
      grade: "Percentage: 85.6%"
    },
    {
      degree: "Secondary Education (Class X)",
      institution: "Kendriya Vidyalaya, Aliganj, Lucknow",
      period: "June 2019",
      grade: "Percentage: 82.6%"
    }
  ];

  const certifications = [
    "Full Stack Web Development, Coursera (2023)",
    "AWS Cloud Architect Associate, Amazon Web Services (2025)"
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-primary mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Passionate about leveraging cutting-edge AI and machine learning technologies 
              to solve complex real-world problems and drive innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Personal Summary */}
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <div className="glass-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <Code className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">Professional Journey</h3>
                </div>
                
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    I'm a dedicated AI/ML Engineer and Full Stack Developer with a passion for creating 
                    intelligent solutions that make a real impact. My journey in technology has been 
                    driven by curiosity and a desire to push the boundaries of what's possible with AI.
                  </p>
                  
                  <p>
                    Currently working at CodeFeast, I specialize in developing LLM evaluation frameworks 
                    and have consistently delivered solutions that improve performance by 40-90% across 
                    various projects. My expertise spans the entire AI development lifecycle, from 
                    research and prototyping to production deployment.
                  </p>
                  
                  <p>
                    I'm particularly interested in Large Language Models, Retrieval-Augmented Generation 
                    systems, and the intersection of AI with practical applications. I believe in the 
                    power of technology to solve complex problems and am always eager to take on new 
                    challenges that push the envelope of innovation.
                  </p>
                </div>
              </div>
            </div>

            {/* Education & Certifications */}
            <div className={`space-y-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              {/* Education */}
              <div className="glass-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-secondary/20">
                    <GraduationCap className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold">Education</h3>
                </div>
                
                <div className="space-y-4">
                  {education.map((edu, index) => (
                    <div key={index} className="border-l-2 border-primary/30 pl-4 pb-4 last:pb-0">
                      <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                      <p className="text-sm text-primary font-medium">{edu.institution}</p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-sm text-muted-foreground">{edu.period}</span>
                        <span className="text-sm text-accent font-medium">{edu.grade}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="glass-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-accent/20">
                    <Award className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold">Certifications</h3>
                </div>
                
                <div className="space-y-3">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-gradient-primary"></div>
                      <span className="text-muted-foreground">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;