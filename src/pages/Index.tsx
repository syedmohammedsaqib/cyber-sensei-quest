
import Layout from "@/components/Layout";
import GameCard from "@/components/GameCard";
import { Shield, Lock, Brain, Trophy, ArrowRight, MessageSquare, Zap, User, Gamepad, Award, FileSearch, AlertTriangle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Index = () => {
  const [username, setUsername] = useState<string | null>(null);
  const [userStats, setUserStats] = useState({
    passwordScore: 0,
    totalScore: 0,
    level: "Beginner",
    gamesPlayed: 0
  });
  
  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    setUsername(storedUsername);
    
    // Load user stats from localStorage
    const stats = localStorage.getItem("userStats");
    if (stats) {
      const parsedStats = JSON.parse(stats);
      setUserStats(parsedStats);
    }
  }, []);

  const calculateLevel = (totalScore: number) => {
    if (totalScore >= 100) return "Cyber Expert";
    if (totalScore >= 75) return "Advanced Defender";
    if (totalScore >= 50) return "Intermediate Guardian";
    if (totalScore >= 25) return "Security Apprentice";
    return "Beginner";
  };

  const stats = [
    { label: "Phishing Attempts Blocked", value: "2.4B+" },
    { label: "Account Breaches", value: "83M+" },
    { label: "Avg. Attack Cost", value: "$4.45M" },
    { label: "Ransomware Attacks", value: "5000+" },
  ];

  return (
    <Layout>
      <div className="mb-12">
        {username && (
          <div className="mb-8 p-4 bg-cyber-muted/30 border border-cyber-primary/20 rounded-lg">
            <h2 className="text-xl font-bold text-cyber-neon">
              Welcome back, <span className="text-cyber-primary">{username}</span>!
            </h2>
            <p className="mt-2 text-cyber-foreground/80">
              Continue your journey to become a cybersecurity expert.
            </p>
          </div>
        )}

        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon via-cyber-primary to-cyber-accent">
          Cyber Sensei Quest
        </h1>
        <p className="text-xl text-cyber-foreground/80 mb-8 max-w-3xl">
          Master the art of cybersecurity through interactive games, challenges, and learning. Defend against threats and become a digital security expert.
        </p>

        {/* Emergency Cyber Assistant Feature */}
        <div className="mb-12 p-6 bg-gradient-to-r from-red-900/20 via-orange-900/20 to-red-900/20 border border-red-500/30 rounded-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold flex items-center text-red-400">
                <AlertTriangle className="w-6 h-6 mr-2 animate-pulse" />
                <span>🚨 Emergency Cybersecurity Assistant</span>
              </h2>
              <p className="mt-2 text-cyber-foreground/80 max-w-2xl">
                Get immediate help with cybercrime, fraud, scams, and digital threats. Real-time guidance based on Indian cyber laws with step-by-step incident response.
              </p>
              <div className="mt-3 flex items-center text-sm text-red-300">
                <Phone className="w-4 h-4 mr-1" />
                <span>For emergencies, call 1930 immediately</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Link to="/cyber-assistant" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center transition-colors">
                Get Emergency Help
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <button 
                onClick={() => window.open('tel:1930')}
                className="border border-red-500 text-red-400 hover:bg-red-500/10 px-6 py-2 rounded-lg text-sm flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4 mr-1" />
                Call 1930
              </button>
            </div>
          </div>
        </div>
        
        {/* Stats section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="p-4 bg-cyber-muted rounded-lg border border-cyber-primary/20">
              <div className="text-3xl font-bold text-cyber-primary mb-1">{stat.value}</div>
              <div className="text-sm text-cyber-foreground/70">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* User Scoreboard */}
        {username && (
          <div className="mb-12 p-6 bg-cyber-muted/80 border border-cyber-primary/30 rounded-lg">
            <div className="flex items-center mb-4">
              <Award className="w-6 h-6 text-cyber-warning mr-2" />
              <h2 className="text-2xl font-bold text-cyber-neon">Your Progress</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-cyber-background/50 rounded-lg">
                <div className="text-2xl font-bold text-cyber-primary">{userStats.totalScore}</div>
                <div className="text-sm text-cyber-foreground/70">Total Score</div>
              </div>
              <div className="text-center p-4 bg-cyber-background/50 rounded-lg">
                <div className="text-2xl font-bold text-cyber-warning">{calculateLevel(userStats.totalScore)}</div>
                <div className="text-sm text-cyber-foreground/70">Current Level</div>
              </div>
              <div className="text-center p-4 bg-cyber-background/50 rounded-lg">
                <div className="text-2xl font-bold text-cyber-success">{userStats.passwordScore}</div>
                <div className="text-sm text-cyber-foreground/70">Password Score</div>
              </div>
              <div className="text-center p-4 bg-cyber-background/50 rounded-lg">
                <div className="text-2xl font-bold text-cyber-accent">{userStats.gamesPlayed}</div>
                <div className="text-sm text-cyber-foreground/70">Games Played</div>
              </div>
            </div>
          </div>
        )}

        {/* Game cards */}
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <Trophy className="w-6 h-6 text-cyber-warning mr-2" />
          <span>Available Challenges</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <GameCard
            title="Phishing Defense"
            description="Train your eye to spot malicious emails, texts, and websites. Learn the tactics used by scammers to steal information."
            icon={<Shield className="w-6 h-6" />}
            path="/phishing"
            difficulty="easy"
            buttonText="Start Challenge"
          />
          <GameCard
            title="Password Fortress"
            description="Create impenetrable passwords while avoiding common mistakes. Learn proper password management techniques."
            icon={<Lock className="w-6 h-6" />}
            path="/password"
            difficulty="medium"
            buttonText="Check Your Password Strength"
          />
          <GameCard
            title="Scam Message Checker"
            description="Check suspicious messages for common scam patterns and learn how to identify potential threats."
            icon={<MessageSquare className="w-6 h-6" />}
            path="/scam-checker"
            difficulty="easy"
            buttonText="Verify Your Message"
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
