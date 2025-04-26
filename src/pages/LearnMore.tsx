
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Info, Shield, Lock, Brain, FileText, Eye, Users, Bookmark, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResourceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
}

const ResourceCard = ({ title, description, icon, className }: ResourceCardProps) => (
  <div className={cn("cyber-card", className)}>
    <div className="flex items-start mb-4">
      <div className="p-3 rounded-lg bg-cyber-background border border-cyber-primary/30 text-cyber-primary mr-4">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
    </div>
    <p className="text-cyber-foreground/80">{description}</p>
  </div>
);

const LearnMore = () => {
  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <Info className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">Cybersecurity Resources</h1>
      </div>

      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Enhance your cybersecurity knowledge with these educational resources and best practices. 
          Stay informed to better protect yourself and your organization from cyber threats.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <Shield className="w-5 h-5 text-cyber-primary mr-2" />
          Security Fundamentals
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <ResourceCard
            title="What is Cybersecurity?"
            description="Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. These attacks are usually aimed at accessing, changing, or destroying sensitive information; extorting money; or interrupting business processes."
            icon={<Shield className="w-5 h-5" />}
          />
          
          <ResourceCard
            title="Common Cyber Threats"
            description="Malware, phishing, ransomware, social engineering, and man-in-the-middle attacks are some of the most common threats in the digital landscape. Understanding these threats is the first step in defending against them."
            icon={<Eye className="w-5 h-5" />}
          />
        </div>

        <h2 className="text-xl font-bold mb-4 flex items-center">
          <Lock className="w-5 h-5 text-cyber-primary mr-2" />
          Personal Security Best Practices
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <ResourceCard
            title="Strong Authentication"
            description="Use strong, unique passwords for each account. Consider a password manager to keep track of them. Enable two-factor authentication wherever possible to add an extra layer of security."
            icon={<Lock className="w-5 h-5" />}
          />
          
          <ResourceCard
            title="Software Updates"
            description="Keep your operating systems, applications, and devices updated with the latest security patches. Many cyber attacks exploit known vulnerabilities in outdated software."
            icon={<FileText className="w-5 h-5" />}
          />
        </div>

        <h2 className="text-xl font-bold mb-4 flex items-center">
          <Brain className="w-5 h-5 text-cyber-primary mr-2" />
          Advanced Topics
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <ResourceCard
            title="Social Engineering Awareness"
            description="Social engineering attacks manipulate people into breaking security protocols or giving away sensitive information. Learn to recognize these tactics to avoid falling victim to them."
            icon={<Users className="w-5 h-5" />}
          />
          
          <ResourceCard
            title="Data Privacy Fundamentals"
            description="Understand how your data is collected, used, and protected online. Learn about privacy settings, data minimization, and how to make informed decisions about sharing your information."
            icon={<FileText className="w-5 h-5" />}
          />
        </div>
      </div>

      <div className="p-6 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <h3 className="text-xl font-bold mb-4">External Resources</h3>
        
        <div className="space-y-4">
          <div className="flex items-start">
            <Bookmark className="w-5 h-5 text-cyber-primary mr-3 mt-0.5" />
            <div>
              <h4 className="font-bold">CISA - Cybersecurity & Infrastructure Security Agency</h4>
              <p className="text-sm text-cyber-foreground/80 mb-1">
                Official government resources for cybersecurity awareness and best practices.
              </p>
              <a 
                href="https://www.cisa.gov/cybersecurity" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-cyber-neon text-sm flex items-center hover:underline"
              >
                Visit Resource <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
          </div>
          
          <div className="flex items-start">
            <Bookmark className="w-5 h-5 text-cyber-primary mr-3 mt-0.5" />
            <div>
              <h4 className="font-bold">National Cyber Security Alliance</h4>
              <p className="text-sm text-cyber-foreground/80 mb-1">
                Resources for online safety education and cybersecurity awareness.
              </p>
              <a 
                href="https://staysafeonline.org/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-cyber-neon text-sm flex items-center hover:underline"
              >
                Visit Resource <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
          </div>
          
          <div className="flex items-start">
            <Bookmark className="w-5 h-5 text-cyber-primary mr-3 mt-0.5" />
            <div>
              <h4 className="font-bold">SANS Security Awareness</h4>
              <p className="text-sm text-cyber-foreground/80 mb-1">
                Free resources and security awareness materials for individuals and organizations.
              </p>
              <a 
                href="https://www.sans.org/security-awareness-training/resources/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-cyber-neon text-sm flex items-center hover:underline"
              >
                Visit Resource <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default LearnMore;
