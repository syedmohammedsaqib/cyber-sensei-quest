
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Shield, AlertTriangle, Check, ChevronRight, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

interface Threat {
  id: number;
  type: string;
  description: string;
  isMalicious: boolean;
  explanation: string;
}

const easyNetworkThreats: Threat[] = [
  {
    id: 1,
    type: "Update Notification",
    description: "A pop-up asks you to update your computer's software.",
    isMalicious: false,
    explanation: "Official software updates from trusted sources are usually safe and recommended."
  },
  {
    id: 2,
    type: "Unknown Email Attachment",
    description: "An email from an unknown sender contains an attachment.",
    isMalicious: true,
    explanation: "Attachments from unknown sources can contain malware or viruses."
  },
  {
    id: 3,
    type: "Public Wi-Fi Connection",
    description: "A free Wi-Fi network in a coffee shop appears available.",
    isMalicious: true,
    explanation: "Public Wi-Fi networks can be unsecured and may expose your data to hackers."
  }
];

const NetworkDefense = () => {
  const [currentThreat, setCurrentThreat] = useState<Threat | null>(null);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(easyNetworkThreats.length);
  const [gameStatus, setGameStatus] = useState<"playing" | "result" | "feedback">("playing");
  const [shuffledThreats, setShuffledThreats] = useState<Threat[]>([]);

  useEffect(() => {
    const shuffled = [...easyNetworkThreats].sort(() => Math.random() - 0.5);
    setShuffledThreats(shuffled);
    setCurrentThreat(shuffled[0]);
  }, []);

  const handleAnswer = (isMaliciousResponse: boolean) => {
    if (!currentThreat) return;
    
    const isCorrect = currentThreat.isMalicious === isMaliciousResponse;
    
    if (isCorrect) {
      setScore(score + 1);
      toast.success("Correct! Good network defense choice.");
    } else {
      toast.error("Oops! That wasn't the safest option.");
    }
    
    setGameStatus("feedback");
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentThreat(shuffledThreats[currentQuestion + 1]);
      setGameStatus("playing");
    } else {
      setGameStatus("result");
    }
  };

  const restartGame = () => {
    const shuffled = [...easyNetworkThreats].sort(() => Math.random() - 0.5);
    setShuffledThreats(shuffled);
    setCurrentThreat(shuffled[0]);
    setCurrentQuestion(0);
    setScore(0);
    setGameStatus("playing");
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <Shield className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">Easy Network Defense</h1>
      </div>
      
      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Learn to identify basic network security risks. Choose wisely to protect your digital environment!
        </p>
      </div>

      {gameStatus === "playing" && currentThreat && (
        <div className="cyber-card mb-8">
          <div className="p-4 mb-6 bg-cyber-background rounded-md border border-cyber-secondary/30">
            <div className="text-center">
              <div className="text-xl font-bold mb-4">{currentThreat.type}</div>
              <p className="text-cyber-foreground">{currentThreat.description}</p>
            </div>
          </div>

          <div className="text-center mb-4">
            <p className="text-xl font-bold">Is this safe or risky?</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={() => handleAnswer(true)}
              className="py-6 bg-cyber-muted border-cyber-danger border hover:bg-cyber-danger/20 hover:text-cyber-danger"
            >
              <AlertTriangle className="w-5 h-5 mr-2" />
              Risky
            </Button>
            <Button
              variant="outline"
              onClick={() => handleAnswer(false)}
              className="py-6 bg-cyber-muted border-cyber-success border hover:bg-cyber-success/20 hover:text-cyber-success"
            >
              <Check className="w-5 h-5 mr-2" />
              Safe
            </Button>
          </div>
        </div>
      )}

      {gameStatus === "feedback" && currentThreat && (
        <div className="cyber-card mb-8">
          <div className="p-4 mb-4 bg-cyber-background rounded-md border border-cyber-secondary/30">
            <div className="text-center">
              <div className="text-xl font-bold mb-4">{currentThreat.type}</div>
              <p className="text-cyber-foreground">{currentThreat.description}</p>
            </div>
          </div>

          <div className="p-4 mb-4 bg-cyber-muted rounded-md border border-cyber-primary/30">
            <h3 className="font-bold mb-2">Explanation</h3>
            <p className="text-cyber-foreground/80">{currentThreat.explanation}</p>
          </div>

          <Button onClick={nextQuestion} className="cyber-btn w-full">
            {currentQuestion + 1 < totalQuestions ? (
              <>
                Next Scenario <ChevronRight className="ml-2 w-4 h-4" />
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
          <h2 className="text-2xl font-bold mb-4">Network Defense Challenge Complete!</h2>
          <div className="text-5xl font-bold mb-6 text-cyber-neon">
            {score} / {totalQuestions}
          </div>
          <p className="mb-6 text-lg">
            {score === totalQuestions
              ? "Perfect! You're a network safety expert!"
              : score >= totalQuestions * 0.7
              ? "Great job! You're learning network security."
              : "Keep practicing to improve your network defense skills."}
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

