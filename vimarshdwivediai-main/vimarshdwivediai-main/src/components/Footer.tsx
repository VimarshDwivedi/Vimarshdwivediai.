import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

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
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                Vimarsh Dwivedi
              </h3>
              <p className="text-muted-foreground">
                AI/ML Engineer & Full Stack Developer
              </p>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-muted/20 hover:bg-primary/20 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-110 group"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                );
              })}
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end gap-2 text-muted-foreground">
                <span>© {currentYear} Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-current" />
                <span>by Vimarsh</span>
              </div>
              <p className="text-sm text-muted-foreground/60 mt-1">
                Built with React, TypeScript & Tailwind CSS
              </p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-8 pt-8 border-t border-border/30 text-center">
            <p className="text-muted-foreground text-sm">
              Open to collaborations and exciting opportunities in AI/ML and Full Stack Development
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;