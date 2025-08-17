import { useEffect, useRef, useState } from 'react';
import { Code, Database, Cloud, Brain, Wrench, Globe } from 'lucide-react';

const SkillsSection = () => {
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

  const skillCategories = [
    {
      icon: Code,
      title: "Programming Languages",
      color: "primary",
      skills: ["Python", "JavaScript", "SQL", "C++", "Java", "HTML5", "CSS3"]
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      color: "secondary",
      skills: ["TensorFlow", "PyTorch", "Scikit-learn", "Deep Learning", "Natural Language Processing", "LangChain", "Vector Search", "Transformers"]
    },
    {
      icon: Globe,
      title: "Software Development",
      color: "accent",
      skills: ["Docker", "RESTful APIs", "Flask", "FastAPI", "React", "Node.js", "Express"]
    },
    {
      icon: Database,
      title: "Database Technologies",
      color: "primary",
      skills: ["MongoDB", "MySQL", "PostgreSQL", "Pinecone", "Firebase"]
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      color: "secondary",
      skills: ["Amazon Web Services", "Docker", "Cloud Architecture", "Microservices"]
    },
    {
      icon: Wrench,
      title: "Tools & Frameworks",
      color: "accent",
      skills: ["Git", "VS Code", "Jupyter", "Streamlit", "FAISS", "Hugging Face"]
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          iconBg: 'bg-primary/20',
          iconText: 'text-primary',
          skillBg: 'bg-primary/10 border-primary/30 text-primary',
          skillHover: 'hover:bg-primary/20'
        };
      case 'secondary':
        return {
          iconBg: 'bg-secondary/20',
          iconText: 'text-secondary',
          skillBg: 'bg-secondary/10 border-secondary/30 text-secondary',
          skillHover: 'hover:bg-secondary/20'
        };
      case 'accent':
        return {
          iconBg: 'bg-accent/20',
          iconText: 'text-accent',
          skillBg: 'bg-accent/10 border-accent/30 text-accent',
          skillHover: 'hover:bg-accent/20'
        };
      default:
        return {
          iconBg: 'bg-primary/20',
          iconText: 'text-primary',
          skillBg: 'bg-primary/10 border-primary/30 text-primary',
          skillHover: 'hover:bg-primary/20'
        };
    }
  };

  return (
    <section ref={sectionRef} id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Core <span className="bg-gradient-primary bg-clip-text text-transparent">Competencies</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-primary mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A comprehensive toolkit of modern technologies and frameworks, 
              from AI/ML to full-stack development and cloud architecture.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              const colorClasses = getColorClasses(category.color);
              
              return (
                <div 
                  key={index}
                  className={`glass-card transition-all duration-1000 delay-${(index + 1) * 150} ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl ${colorClasses.iconBg}`}>
                      <Icon className={`w-6 h-6 ${colorClasses.iconText}`} />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-300 ${colorClasses.skillBg} ${colorClasses.skillHover} hover:scale-105 cursor-default`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Skills Highlight */}
          <div className={`mt-16 glass-card text-center transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h3 className="text-2xl font-bold text-foreground mb-4">Expertise Focus</h3>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
              Specialized in <span className="text-primary font-semibold">Large Language Models</span>, 
              <span className="text-secondary font-semibold"> Retrieval-Augmented Generation (RAG)</span>, 
              and <span className="text-accent font-semibold">scalable AI applications</span>. 
              Proven track record of delivering production-ready solutions with 
              <span className="text-primary font-semibold"> 40-90% performance improvements</span> 
              across diverse projects and enterprise environments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;