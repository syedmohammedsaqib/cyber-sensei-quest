
import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { WifiOff, Shield, AlertTriangle, Check, ChevronRight, RefreshCw } from "lucide-react";

interface WifiCheck {
  id: number;
  name: string;
  description: string;
  isSafe: boolean;
  explanation: string;
}

const wifiScenarios: WifiCheck[] = [
  {
    id: 1,
    name: "Free Airport WiFi",
    description: "An open network named 'Free_Airport_WiFi' with no password required.",
    isSafe: false,
    explanation: "Public WiFi without password protection is highly vulnerable to attacks. Use a VPN or mobile data instead."
  },
  {
    id: 2,
    name: "Home Network",
    description: "Your home WiFi network protected with WPA3 encryption and a strong password.",
    isSafe: true,
    explanation: "WPA3 encryption with a strong password provides good security for home networks."
  },
  {
    id: 3,
    name: "Coffee Shop WiFi",
    description: "A coffee shop network that requires a password from the staff.",
    isSafe: false,
    explanation: "While password-protected, shared passwords mean anyone can intercept your data. Use a VPN for sensitive tasks."
  },
  {
    id: 4,
    name: "Hotel WiFi Portal",
    description: "Hotel WiFi requiring room number and last name to connect.",
    isSafe: false,
    explanation: "Hotel networks can be spoofed. Avoid accessing sensitive information unless using a VPN."
  }
];

const WifiChecker = () => {
  const [currentScenario, setCurrentScenario] = useState<WifiCheck | null>(null);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalQuestions] = useState(wifiScenarios.length);
  const [gameStatus, setGameStatus] = useState<"playing" | "result" | "feedback">("playing");
  const [shuffledScenarios, setShuffledScenarios] = useState<WifiCheck[]>([]);

  useState(() => {
    const shuffled = [...wifiScenarios].sort(() => Math.random() - 0.5);
    setShuffledScenarios(shuffled);
    setCurrentScenario(shuffled[0]);
  });

  const handleAnswer = (isSafeResponse: boolean) => {
    if (!currentScenario) return;
    
    const isCorrect = currentScenario.isSafe === isSafeResponse;
    
    if (isCorrect) {
      setScore(score + 1);
      toast.success("Correct! Good security awareness.");
    } else {
      toast.error("Not quite right. Let's learn why.");
    }
    
    setGameStatus("feedback");
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentScenario(shuffledScenarios[currentQuestion + 1]);
      setGameStatus("playing");
    } else {
      setGameStatus("result");
    }
  };

  const restartGame = () => {
    const shuffled = [...wifiScenarios].sort(() => Math.random() - 0.5);
    setShuffledScenarios(shuffled);
    setCurrentScenario(shuffled[0]);
    setCurrentQuestion(0);
    setScore(0);
    setGameStatus("playing");
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <Shield className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">WiFi Security Check</h1>
      </div>

      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Learn to identify secure and risky WiFi networks. Your online safety starts with choosing the right connection!
        </p>
      </div>

      {gameStatus === "playing" && currentScenario && (
        <div className="cyber-card mb-8">
          <div className="p-4 mb-6 bg-cyber-background rounded-md border border-cyber-secondary/30">
            <div className="text-center">
              <div className="text-xl font-bold mb-4">{currentScenario.name}</div>
              <p className="text-cyber-foreground">{currentScenario.description}</p>
            </div>
          </div>

          <div className="text-center mb-4">
            <p className="text-xl font-bold">Is this network safe to use?</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={() => handleAnswer(false)}
              className="py-6 bg-cyber-muted border-cyber-danger border hover:bg-cyber-danger/20 hover:text-cyber-danger"
            >
              <WifiOff className="w-5 h-5 mr-2" />
              Risky
            </Button>
            <Button
              variant="outline"
              onClick={() => handleAnswer(true)}
              className="py-6 bg-cyber-muted border-cyber-success border hover:bg-cyber-success/20 hover:text-cyber-success"
            >
              <Check className="w-5 h-5 mr-2" />
              Safe
            </Button>
          </div>
        </div>
      )}

      {gameStatus === "feedback" && currentScenario && (
        <div className="cyber-card mb-8">
          <div className="p-4 mb-4 bg-cyber-muted rounded-md border border-cyber-primary/30">
            <h3 className="font-bold mb-2">Explanation</h3>
            <p className="text-cyber-foreground/80">{currentScenario.explanation}</p>
          </div>

          <Button onClick={nextQuestion} className="cyber-btn w-full">
            {currentQuestion + 1 < totalQuestions ? (
              <>
                Next Network <ChevronRight className="ml-2 w-4 h-4" />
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
          <h2 className="text-2xl font-bold mb-4">WiFi Security Challenge Complete!</h2>
          <div className="text-5xl font-bold mb-6 text-cyber-neon">
            {score} / {totalQuestions}
          </div>
          <p className="mb-6 text-lg">
            {score === totalQuestions
              ? "Perfect! You're a WiFi security expert!"
              : score >= totalQuestions * 0.7
              ? "Great job! You have good security awareness."
              : "Keep practicing to improve your WiFi security knowledge."}
          </p>
          <Button onClick={restartGame} className="cyber-btn">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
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

export default WifiChecker;
