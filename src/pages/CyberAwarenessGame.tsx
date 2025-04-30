import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Zap, ChevronRight, RefreshCw, Check, X, Award, Shield, Lock, Smartphone, Brain } from "lucide-react";
import { cn } from "@/lib/utils";

interface Scenario {
  id: number;
  title: string;
  description: string;
  options: {
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  category: "online-safety" | "data-protection" | "device-security" | "social-engineering";
}

const scenarios: Scenario[] = [
  {
    id: 1,
    title: "Public WiFi Dilemma",
    description: "You're at a coffee shop and need to check your bank account balance. The shop offers free WiFi without a password. What should you do?",
    options: [
      {
        text: "Connect to the free WiFi and log into your banking app",
        isCorrect: false,
        explanation: "Public WiFi networks without passwords are insecure. Anyone on the same network could potentially intercept your data."
      },
      {
        text: "Ask for the shop's official WiFi password before connecting",
        isCorrect: false,
        explanation: "Even password-protected public WiFi isn't secure enough for banking activities."
      },
      {
        text: "Use your mobile data instead of WiFi for banking",
        isCorrect: true,
        explanation: "Mobile data provides a more secure connection than public WiFi for sensitive activities like banking."
      },
      {
        text: "Wait until you get home to check your balance",
        isCorrect: true,
        explanation: "Using your secure home network is the safest option for banking activities."
      }
    ],
    category: "online-safety"
  },
  {
    id: 2,
    title: "Software Update Notification",
    description: "You receive a pop-up message saying: 'Your computer is infected! Download our antivirus update now to clean your system.' What's your response?",
    options: [
      {
        text: "Click the download button to protect your computer",
        isCorrect: false,
        explanation: "This is a classic scareware tactic. Legitimate security updates don't appear as alarming pop-ups."
      },
      {
        text: "Ignore the message and close the pop-up",
        isCorrect: true,
        explanation: "This is likely a fake alert. Closing it without clicking any buttons within the pop-up is the safest action."
      },
      {
        text: "Call the provided phone number for technical support",
        isCorrect: false,
        explanation: "This could lead to tech support scams where they charge for unnecessary services or request remote access to your computer."
      },
      {
        text: "Enter your credit card information to purchase the protection",
        isCorrect: false,
        explanation: "Never provide payment information in response to unsolicited security warnings."
      }
    ],
    category: "social-engineering"
  },
  {
    id: 3,
    title: "Password Management",
    description: "You need to create passwords for multiple new accounts. What's the best approach?",
    options: [
      {
        text: "Use the same strong password for all accounts so it's easier to remember",
        isCorrect: false,
        explanation: "Using the same password for multiple accounts is risky. If one account is compromised, all your accounts become vulnerable."
      },
      {
        text: "Use simple passwords with personal information so they're easy to remember",
        isCorrect: false,
        explanation: "Simple passwords using personal information (birthdays, names) are easily guessed by attackers who have basic information about you."
      },
      {
        text: "Create unique, complex passwords and write them down in a notebook",
        isCorrect: false,
        explanation: "While better than reusing passwords, writing them down creates a physical security risk if someone finds your notebook."
      },
      {
        text: "Use a reputable password manager to generate and store unique passwords",
        isCorrect: true,
        explanation: "Password managers create strong, unique passwords for each account and securely store them, so you only need to remember one master password."
      }
    ],
    category: "data-protection"
  },
  {
    id: 4,
    title: "Suspicious Email",
    description: "You receive an email that appears to be from your bank asking you to verify your account information. The email contains a link to a website. What should you do?",
    options: [
      {
        text: "Click the link and provide the requested information",
        isCorrect: false,
        explanation: "This is likely a phishing attempt. Banks rarely request verification of account details via email links."
      },
      {
        text: "Reply to the email asking for more information",
        isCorrect: false,
        explanation: "Responding to suspicious emails confirms your email is active, potentially leading to more phishing attempts."
      },
      {
        text: "Delete the email and contact your bank directly using the phone number on your card or their official website",
        isCorrect: true,
        explanation: "This is the safest approach. Always verify requests by contacting the company directly through their official channels."
      },
      {
        text: "Forward the email to friends to warn them about potential scams",
        isCorrect: false,
        explanation: "Forwarding suspicious emails spreads potential malware and doesn't address whether it's legitimate or not."
      }
    ],
    category: "social-engineering"
  },
  {
    id: 5,
    title: "Phone Security",
    description: "What's the best way to secure your smartphone?",
    options: [
      {
        text: "Use a simple 4-digit PIN that's easy to remember",
        isCorrect: false,
        explanation: "Simple PINs are vulnerable to brute force attacks and can be easily observed when you enter them."
      },
      {
        text: "Use a complex password or biometric authentication (fingerprint/face recognition)",
        isCorrect: true,
        explanation: "Biometric authentication and complex passwords provide stronger security than simple PINs."
      },
      {
        text: "Leave the phone unlocked for convenience",
        isCorrect: false,
        explanation: "An unlocked phone gives anyone full access to your personal data, accounts, and apps."
      },
      {
        text: "Only use pattern unlock with a complex pattern",
        isCorrect: false,
        explanation: "Pattern unlocks can leave smudges on the screen and are often easier to observe over someone's shoulder than a PIN or password."
      }
    ],
    category: "device-security"
  }
];

const CyberAwarenessGame = () => {
  const [currentScenario, setCurrentScenario] = useState<Scenario | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [shuffledScenarios, setShuffledScenarios] = useState<Scenario[]>([]);
  const [gameStatus, setGameStatus] = useState<"playing" | "result">("playing");
  const [skillsLearned, setSkillsLearned] = useState<string[]>([]);

  // Initialize game
  useEffect(() => {
    startGame();
  }, []);

  const startGame = () => {
    const shuffled = [...scenarios].sort(() => Math.random() - 0.5);
    setShuffledScenarios(shuffled);
    setCurrentScenario(shuffled[0]);
    setScenarioIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setGameStatus("playing");
    setSkillsLearned([]);
  };

  const handleOptionSelect = (optionIndex: number) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    
    if (currentScenario && currentScenario.options[optionIndex].isCorrect) {
      setScore(score + 1);
      toast.success("Correct choice!");
      
      // Add to skills learned
      const skillCategory = currentScenario.category;
      let skillLearned = "";
      
      switch (skillCategory) {
        case "online-safety":
          skillLearned = "Online Safety";
          break;
        case "data-protection":
          skillLearned = "Data Protection";
          break;
        case "device-security":
          skillLearned = "Device Security";
          break;
        case "social-engineering":
          skillLearned = "Social Engineering Defense";
          break;
      }
      
      if (!skillsLearned.includes(skillLearned)) {
        setSkillsLearned([...skillsLearned, skillLearned]);
      }
    } else {
      toast.error("That's not the safest choice.");
    }
  };

  const nextScenario = () => {
    const nextIndex = scenarioIndex + 1;
    
    if (nextIndex < scenarios.length) {
      setScenarioIndex(nextIndex);
      setCurrentScenario(shuffledScenarios[nextIndex]);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setGameStatus("result");
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "online-safety":
        return <Shield className="w-4 h-4 mr-1" />;
      case "data-protection":
        return <Lock className="w-4 h-4 mr-1" />;
      case "device-security":
        return <Smartphone className="w-4 h-4 mr-1" />;
      case "social-engineering":
        return <Brain className="w-4 h-4 mr-1" />;
      default:
        return <Shield className="w-4 h-4 mr-1" />;
    }
  };

  // Need to import these icons
  const Shield = Lock = Smartphone = Brain = Zap;

  const getCategoryName = (category: string): string => {
    switch (category) {
      case "online-safety":
        return "Online Safety";
      case "data-protection":
        return "Data Protection";
      case "device-security":
        return "Device Security";
      case "social-engineering":
        return "Social Engineering";
      default:
        return category;
    }
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <Zap className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">Cyber Awareness Training</h1>
      </div>

      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Enhance your cybersecurity awareness through realistic scenarios. Choose the safest action in each situation to build your cyber defense skills.
        </p>
      </div>

      {gameStatus === "playing" && currentScenario && (
        <div className="cyber-card">
          {/* Score and progress */}
          <div className="flex justify-between items-center mb-6">
            <div className="bg-cyber-muted px-3 py-1 rounded-md border border-cyber-primary/20">
              <span>Scenario {scenarioIndex + 1}/{scenarios.length}</span>
            </div>
            
            <div className="bg-cyber-muted px-3 py-1 rounded-md border border-cyber-primary/20 flex items-center">
              <Award className="w-4 h-4 mr-2 text-cyber-warning" />
              <span>Score: {score}</span>
            </div>
          </div>
          
          {/* Category badge */}
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyber-background border border-cyber-primary/30 text-xs">
              {getCategoryIcon(currentScenario.category)}
              <span className="ml-1">{getCategoryName(currentScenario.category)}</span>
            </span>
          </div>

          {/* Scenario */}
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-2">{currentScenario.title}</h2>
            <p className="text-cyber-foreground/90">{currentScenario.description}</p>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {currentScenario.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                disabled={isAnswered}
                className={cn(
                  "w-full text-left p-3 rounded-md border transition-all duration-200",
                  isAnswered && option.isCorrect
                    ? "bg-cyber-success/20 border-cyber-success"
                    : isAnswered && idx === selectedOption
                    ? "bg-cyber-danger/20 border-cyber-danger"
                    : "bg-cyber-muted border-cyber-secondary/30 hover:border-cyber-primary",
                )}
              >
                <div className="flex justify-between">
                  <span>{option.text}</span>
                  {isAnswered && option.isCorrect && <Check className="w-5 h-5 text-cyber-success" />}
                  {isAnswered && !option.isCorrect && idx === selectedOption && <X className="w-5 h-5 text-cyber-danger" />}
                </div>
              </button>
            ))}
          </div>

          {/* Explanation after answering */}
          {isAnswered && selectedOption !== null && (
            <div className="p-4 bg-cyber-background rounded-md border border-cyber-primary/30 mb-6">
              <h3 className="font-bold mb-2">Explanation</h3>
              <p className="text-cyber-foreground/80">
                {currentScenario.options[selectedOption].explanation}
              </p>
            </div>
          )}

          {isAnswered && (
            <Button onClick={nextScenario} className="cyber-btn w-full">
              {scenarioIndex + 1 < scenarios.length ? "Next Scenario" : "See Results"}
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          )}
        </div>
      )}

      {gameStatus === "result" && (
        <div className="cyber-card text-center">
          <h2 className="text-2xl font-bold mb-4">Training Complete!</h2>
          
          <div className="mb-8">
            <div className="text-5xl font-bold mb-2 text-cyber-neon">
              {score} / {scenarios.length}
            </div>
            <p className="text-lg">
              {score === scenarios.length
                ? "Perfect! You're a cybersecurity expert!"
                : score >= scenarios.length * 0.7
                ? "Great job! You have strong cyber awareness skills."
                : "Keep learning to strengthen your cyber awareness skills."}
            </p>
          </div>

          <div className="p-6 bg-cyber-muted rounded-md border border-cyber-primary/30 mb-6 text-left">
            <h3 className="font-bold mb-4 text-center">Skills Learned</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillsLearned.map((skill, index) => (
                <div key={index} className="flex items-center p-3 bg-cyber-background rounded-md">
                  <Check className="w-5 h-5 text-cyber-success mr-2" />
                  <span>{skill}</span>
                </div>
              ))}
              
              {skillsLearned.length === 0 && (
                <div className="col-span-2 text-center p-3">
                  <p>Complete more scenarios correctly to earn skills!</p>
                </div>
              )}
            </div>
          </div>

          <Button onClick={startGame} className="cyber-btn">
            <RefreshCw className="w-4 h-4 mr-2" />
            Play Again
          </Button>
        </div>
      )}

      {/* Progress bar */}
      {gameStatus === "playing" && (
        <div className="mt-6">
          <div className="flex justify-between text-sm mb-1">
            <span>Progress</span>
            <span>
              {scenarioIndex + 1} / {scenarios.length}
            </span>
          </div>
          <div className="h-2 bg-cyber-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyber-primary to-cyber-neon rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${((scenarioIndex + 1) / scenarios.length) * 100}%`,
              }}
            />
          </div>
        </div>
      )}
    </Layout>
  );
};

// Helper function for tailwind conditional classes
const cn = (...classes: any[]) => {
  return classes.filter(Boolean).join(" ");
};

export default CyberAwarenessGame;
