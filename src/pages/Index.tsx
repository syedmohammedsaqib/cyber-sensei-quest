
import Layout from "@/components/Layout";
import GameCard from "@/components/GameCard";
import { Shield, Lock, Brain, Trophy, ArrowRight, MessageSquare, WifiOff } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const stats = [
    { label: "Phishing Attempts Blocked", value: "2.4B+" },
    { label: "Account Breaches", value: "83M+" },
    { label: "Avg. Attack Cost", value: "$4.45M" },
    { label: "Ransomware Attacks", value: "5000+" },
  ];

  return (
    <Layout>
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon via-cyber-primary to-cyber-accent">
          Cyber Sensei Quest
        </h1>
        <p className="text-xl text-cyber-foreground/80 mb-8 max-w-3xl">
          Master the art of cybersecurity through interactive games, challenges, and learning. Defend against threats and become a digital security expert.
        </p>
        
        {/* Stats section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="p-4 bg-cyber-muted rounded-lg border border-cyber-primary/20">
              <div className="text-3xl font-bold text-cyber-primary mb-1">{stat.value}</div>
              <div className="text-sm text-cyber-foreground/70">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Game cards */}
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <Trophy className="w-6 h-6 text-cyber-warning mr-2" />
          <span>Available Challenges</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GameCard
            title="Phishing Defense"
            description="Train your eye to spot malicious emails, texts, and websites. Learn the tactics used by scammers to steal information."
            icon={<Shield className="w-6 h-6" />}
            path="/phishing"
            difficulty="easy"
            className="animate-float"
          />
          <GameCard
            title="Password Fortress"
            description="Create impenetrable passwords while avoiding common mistakes. Learn proper password management techniques."
            icon={<Lock className="w-6 h-6" />}
            path="/password"
            difficulty="medium"
            className="animate-float [animation-delay:0.5s]"
          />
          <GameCard
            title="Network Defense"
            description="Analyze network activities and identify potential security threats. Protect your systems from unauthorized access."
            icon={<Shield className="w-6 h-6" />}
            path="/network"
            difficulty="easy"
            className="animate-float [animation-delay:0.75s]"
          />
          <GameCard
            title="Security Trivia"
            description="Test your cybersecurity knowledge with challenging questions across various security domains."
            icon={<Brain className="w-6 h-6" />}
            path="/trivia"
            difficulty="hard"
            className="animate-float [animation-delay:1s]"
          />
          <GameCard
            title="Scam Message Checker"
            description="Check suspicious messages for common scam patterns and learn how to identify potential threats."
            icon={<MessageSquare className="w-6 h-6" />}
            path="/scam-checker"
            difficulty="easy"
            className="animate-float [animation-delay:1.25s]"
          />
          <GameCard
            title="WiFi Security Check"
            description="Learn to identify secure and risky WiFi networks. Practice making safe connection choices."
            icon={<WifiOff className="w-6 h-6" />}
            path="/wifi-checker"
            difficulty="easy"
            className="animate-float [animation-delay:1.5s]"
          />
        </div>
      </div>

      {/* Learning resources */}
      <div className="p-6 bg-cyber-muted rounded-lg border border-cyber-primary/30 mt-10">
        <h3 className="text-xl font-bold mb-3">Learn Cybersecurity Fundamentals</h3>
        <p className="text-cyber-foreground/80 mb-4">
          Enhance your knowledge with our comprehensive educational resources.
        </p>
        <Link
          to="/learn"
          className="inline-flex items-center text-cyber-neon hover:underline"
        >
          Explore Resources <ArrowRight className="ml-1 w-4 h-4" />
        </Link>
      </div>
    </Layout>
  );
};

export default Index;
