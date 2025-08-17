import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Building } from 'lucide-react';

const ExperienceSection = () => {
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

  const experiences = [
    {
      company: "CodeFeast",
      role: "Software Engineer",
      period: "July 2025 - Present",
      location: "Remote",
      type: "Full-time",
      achievements: [
        "Collaborate directly with enterprise clients to resolve complex Python logical reasoning challenges for LLM testing and training initiatives",
        "Spearheaded development of comprehensive Python solutions for LLM evaluation frameworks, boosting model assessment accuracy by 40%"
      ],
      technologies: ["Python", "LLM Evaluation", "Enterprise Solutions", "Machine Learning"]
    },
    {
      company: "Nexyom",
      role: "Data Science Intern",
      period: "March 2025 - July 2025",
      location: "Remote",
      type: "Internship",
      achievements: [
        "Engineered comprehensive PDF editor with features for rotation, watermarking, and security controls (locking/unlocking), increasing client document handling efficiency by 55%",
        "Architected RAG-based document pipelines using LangChain and vector databases that improved information extraction accuracy by 40%",
        "Implemented a document forgery detection framework using LLMs and metadata analysis to identify tampered legal and medical documents",
        "Built AI-driven healthcare tools using LLM agents and GenAI models for clinical NLP and document processing"
      ],
      technologies: ["Python", "LangChain", "Vector Databases", "RAG", "NLP", "Healthcare AI", "Document Processing"]
    }
  ];

  return (
    <section ref={sectionRef} id="experience" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Professional <span className="bg-gradient-primary bg-clip-text text-transparent">Experience</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-primary mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Building innovative AI solutions and driving technological advancement through hands-on experience 
              with cutting-edge technologies and enterprise-level projects.
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent opacity-30"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div 
                  key={index}
                  className={`relative transition-all duration-1000 delay-${(index + 1) * 300} ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 rounded-full bg-gradient-primary shadow-glow"></div>
                  
                  {/* Experience Card */}
                  <div className="ml-20">
                    <div className="glass-card group">
                      {/* Header */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                        <div>
                          <h3 className="text-2xl font-bold text-foreground mb-2">{exp.role}</h3>
                          <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                            <Building className="w-5 h-5" />
                            {exp.company}
                          </div>
                        </div>
                        
                        <div className="flex flex-col md:items-end gap-2">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            {exp.period}
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            {exp.location}
                          </div>
                          <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium">
                            {exp.type}
                          </span>
                        </div>
                      </div>

                      {/* Achievements */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold mb-4 text-foreground">Key Achievements</h4>
                        <ul className="space-y-3">
                          {exp.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-gradient-primary mt-2 flex-shrink-0"></div>
                              <span className="text-muted-foreground leading-relaxed">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="text-lg font-semibold mb-4 text-foreground">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, techIndex) => (
                            <span 
                              key={techIndex}
                              className="px-3 py-1 rounded-lg bg-accent/20 text-accent text-sm font-medium border border-accent/30 hover:bg-accent/30 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;