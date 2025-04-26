
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Shield, AlertTriangle, Check, X, ChevronRight, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

interface Threat {
  id: number;
  type: string;
  description: string;
  isMalicious: boolean;
  clue: string;
}

const networkThreats: Threat[] = [
  {
    id: 1,
    type: "Port Scan",
    description: "Multiple connection attempts detected from IP 192.168.1.100 across various ports (20-80). Source claims to be system maintenance.",
    isMalicious: true,
    clue: "Legitimate system maintenance would be scheduled and come from known IPs. Random port scanning is a common reconnaissance technique."
  },
  {
    id: 2,
    type: "Software Update",
    description: "Windows system update available from official Microsoft servers. Digital signature verified. Patch addresses critical security vulnerabilities.",
    isMalicious: false,
    clue: "This is a legitimate update from Microsoft with proper digital signatures and through official channels."
  },
  {
    id: 3,
    type: "Remote Access",
    description: "Remote desktop connection request from external IP, user claims to be IT support needing urgent system access to fix critical issue.",
    isMalicious: true,
    clue: "Legitimate IT support would follow proper protocols and not request urgent unauthorized access."
  },
  {
    id: 4,
    type: "Network Traffic",
    description: "Increased network traffic to company cloud storage service during business hours. Files being accessed by authorized employee credentials.",
    isMalicious: false,
    clue: "Normal business activity during working hours using proper credentials is typically legitimate."
  },
  {
    id: 5,
    type: "DNS Request",
    description: "Multiple DNS requests to uncommon domains with random-looking names. High frequency of requests started in the last hour.",
    isMalicious: true,
    clue: "Random domain names and high-frequency DNS requests could indicate malware communication or data exfiltration."
  }
];

const NetworkDefense = () => {
  const [currentThreat, setCurrentThreat] = useState<Threat | null>(null);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(networkThreats.length);
  const [gameStatus, setGameStatus] = useState<"playing" | "result" | "feedback">("playing");
  const [showClue, setShowClue] = useState(false);
  const [shuffledThreats, setShuffledThreats] = useState<Threat[]>([]);

  useEffect(() => {
    const shuffled = [...networkThreats].sort(() => Math.random() - 0.5);
    setShuffledThreats(shuffled);
    setCurrentThreat(shuffled[0]);
  }, []);

  const handleAnswer = (isMaliciousResponse: boolean) => {
    if (!currentThreat) return;
    
    const isCorrect = currentThreat.isMalicious === isMaliciousResponse;
    
    if (isCorrect) {
      setScore(score + 1);
      toast.success("Correct answer!");
    } else {
      toast.error("Incorrect answer!");
    }
    
    setGameStatus("feedback");
    setShowClue(true);
  };

  const nextQuestion = () => {
    setShowClue(false);
    
    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentThreat(shuffledThreats[currentQuestion + 1]);
      setGameStatus("playing");
    } else {
      setGameStatus("result");
    }
  };

  const restartGame = () => {
    const shuffled = [...networkThreats].sort(() => Math.random() - 0.5);
    setShuffledThreats(shuffled);
    setCurrentThreat(shuffled[0]);
    setCurrentQuestion(0);
    setScore(0);
    setGameStatus("playing");
    setShowClue(false);
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <Shield className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">Network Defense</h1>
      </div>
      
      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Analyze network activities and identify potential security threats. Pay attention to patterns, protocols, and suspicious behaviors.
        </p>
      </div>

      {gameStatus === "playing" && currentThreat && (
        <div className="cyber-card mb-8">
          <div className="p-4 mb-6 bg-cyber-background rounded-md border border-cyber-secondary/30">
            <div className="flex flex-col space-y-3">
              <div className="flex justify-between">
                <div className="text-sm text-cyber-foreground/70">Type:</div>
                <div className="text-sm font-medium">{currentThreat.type}</div>
              </div>
              <div className="border-t border-cyber-secondary/20 my-2"></div>
              <div className="p-3 bg-cyber-background rounded">
                <p className="text-cyber-foreground">{currentThreat.description}</p>
              </div>
            </div>
          </div>

          <div className="text-center mb-4">
            <p className="text-xl font-bold">Is this activity malicious?</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={() => handleAnswer(true)}
              className="py-6 bg-cyber-muted border-cyber-danger border hover:bg-cyber-danger/20 hover:text-cyber-danger"
            >
              <AlertTriangle className="w-5 h-5 mr-2" />
              Block Threat
            </Button>
            <Button
              variant="outline"
              onClick={() => handleAnswer(false)}
              className="py-6 bg-cyber-muted border-cyber-success border hover:bg-cyber-success/20 hover:text-cyber-success"
            >
              <Check className="w-5 h-5 mr-2" />
              Allow Traffic
            </Button>
          </div>
        </div>
      )}

      {gameStatus === "feedback" && currentThreat && (
        <div className="cyber-card mb-8">
          <div className="flex items-center mb-4">
            {currentThreat.isMalicious ? (
              <div className="flex items-center text-cyber-danger">
                <AlertTriangle className="w-5 h-5 mr-2" />
                <span className="font-bold">Malicious Activity</span>
              </div>
            ) : (
              <div className="flex items-center text-cyber-success">
                <Check className="w-5 h-5 mr-2" />
                <span className="font-bold">Legitimate Activity</span>
              </div>
            )}
          </div>

          <div className="p-4 mb-4 bg-cyber-background rounded-md border border-cyber-secondary/30">
            <div className="flex flex-col space-y-3">
              <div className="flex justify-between">
                <div className="text-sm text-cyber-foreground/70">Type:</div>
                <div className="text-sm font-medium">{currentThreat.type}</div>
              </div>
              <div className="border-t border-cyber-secondary/20 my-2"></div>
              <div className="p-3 bg-cyber-background rounded">
                <p className="text-cyber-foreground">{currentThreat.description}</p>
              </div>
            </div>
          </div>

          {showClue && (
            <div className="p-4 mb-4 bg-cyber-muted rounded-md border border-cyber-primary/30">
              <h3 className="font-bold mb-1">Analysis</h3>
              <p className="text-cyber-foreground/80">{currentThreat.clue}</p>
            </div>
          )}

          <Button onClick={nextQuestion} className="cyber-btn w-full">
            {currentQuestion + 1 < totalQuestions ? (
              <>
                Next Activity <ChevronRight className="ml-2 w-4 h-4" />
              </>
            ) : (
              <>
                See Results <ChevronRight className="ml-2 w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      )}

      {gameStatus === "result" && (
        <div className="cyber-card text-center">
          <h2 className="text-2xl font-bold mb-4">Game Complete!</h2>
          <div className="text-5xl font-bold mb-6 text-cyber-neon">
            {score} / {totalQuestions}
          </div>
          <p className="mb-6 text-lg">
            {score === totalQuestions
              ? "Perfect! You're a network security expert!"
              : score >= totalQuestions * 0.7
              ? "Great job! You have good threat detection skills."
              : "Keep practicing to improve your threat detection skills."}
          </p>
          <div className="space-y-4">
            <Link 
              to="/phishing" 
              className="cyber-btn bg-cyber-primary text-white w-full inline-flex items-center justify-center"
            >
              <Shield className="w-4 h-4 mr-2" />
              Play Phishing Defense
            </Link>
            <Button onClick={restartGame} className="cyber-btn w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      )}

      {/* Progress bar */}
      {gameStatus !== "result" && (
        <div className="mt-6">
          <div className="flex justify-between text-sm mb-1">
            <span>Progress</span>
            <span>
              {currentQuestion + 1} / {totalQuestions}
            </span>
          </div>
          <div className="h-2 bg-cyber-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyber-primary to-cyber-neon rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${((currentQuestion + 1) / totalQuestions) * 100}%`,
              }}
            />
          </div>
        </div>
      )}
    </Layout>
  );
};

export default NetworkDefense;
