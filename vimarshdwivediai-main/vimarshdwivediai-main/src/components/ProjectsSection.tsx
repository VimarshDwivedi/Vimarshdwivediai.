import { useEffect, useRef, useState } from 'react';
import { Github, ExternalLink, Zap, Brain, FileText } from 'lucide-react';

const ProjectsSection = () => {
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

  const projects = [
    {
      title: "PDF Question & Answer System",
      description: "Constructed a Retrieval-Augmented Generation (RAG) system for querying PDF documents, achieving 90% accuracy in natural language responses. Executed vector-based document search using Hugging Face embeddings and FAISS, reducing query response time by 45%.",
      icon: FileText,
      technologies: ["Python", "LangChain", "Hugging Face", "Streamlit", "FAISS"],
      metrics: ["90% accuracy", "45% faster queries", "60% user engagement boost"],
      github: "https://github.com/VimarshDwivedi",
      highlights: [
        "Retrieval-Augmented Generation (RAG) system",
        "Vector-based document search with FAISS",
        "Interactive Streamlit interface"
      ]
    },
    {
      title: "Multi-Modal Real Estate Price Prediction",
      description: "Developed hybrid CNN+LSTM neural network processing multimodal data with 92% property valuation accuracy. Optimized feature engineering pipeline with dimensionality reduction, increasing model generalization by 18%.",
      icon: Brain,
      technologies: ["Python", "TensorFlow", "CNN", "LSTM", "Flask"],
      metrics: ["92% accuracy", "18% better generalization", "Horizontal scaling"],
      github: "https://github.com/VimarshDwivedi",
      highlights: [
        "Hybrid CNN+LSTM neural network",
        "Multimodal data processing",
        "Containerized Flask API deployment"
      ]
    },
    {
      title: "Medical GenAI Assistant",
      description: "Established a medical chatbot using RAG and LLMs, achieving 93% accuracy in answering medical queries. Integrated vector database with Hugging Face embeddings, accelerating knowledge retrieval efficiency by 50%.",
      icon: Zap,
      technologies: ["Python", "LangChain", "Hugging Face", "FAISS"],
      metrics: ["93% accuracy", "50% faster retrieval", "65% accessibility improvement"],
      github: "https://github.com/VimarshDwivedi",
      highlights: [
        "Medical chatbot with RAG and LLMs",
        "Vector database integration",
        "Symptom-based query interface"
      ]
    }
  ];

  return (
    <section ref={sectionRef} id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Technical <span className="bg-gradient-primary bg-clip-text text-transparent">Projects</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-primary mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Innovative AI and machine learning solutions that demonstrate expertise in cutting-edge 
              technologies and deliver measurable real-world impact.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <div 
                  key={index}
                  className={`project-card group transition-all duration-1000 delay-${(index + 1) * 200} ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Project Icon & Title */}
                    <div className="lg:w-1/3">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 rounded-xl bg-gradient-primary/20 group-hover:bg-gradient-primary/30 transition-colors">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                      </div>
                      
                      {/* Metrics */}
                      <div className="space-y-2 mb-6">
                        {project.metrics.map((metric, metricIndex) => (
                          <div key={metricIndex} className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-gradient-secondary"></div>
                            <span className="text-sm text-secondary font-medium">{metric}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors group"
                        >
                          <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          GitHub
                        </a>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="lg:w-2/3">
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Key Highlights */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-foreground mb-3">Key Highlights</h4>
                        <ul className="space-y-2">
                          {project.highlights.map((highlight, highlightIndex) => (
                            <li key={highlightIndex} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2"></div>
                              <span className="text-muted-foreground">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-3">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <span 
                              key={techIndex}
                              className="px-3 py-1 rounded-lg bg-muted/30 text-foreground text-sm font-medium border border-muted hover:bg-muted/50 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* View More Projects */}
          <div className={`text-center mt-12 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <a
              href="https://github.com/VimarshDwivedi"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-button inline-flex items-center gap-2"
            >
              <Github className="w-5 h-5" />
              View All Projects on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;