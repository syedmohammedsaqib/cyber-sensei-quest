
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CirclePlay, CircleStop, Gamepad } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface BreachStep {
  id: number;
  title: string;
  description: string;
  options: {
    id: string;
    text: string;
    correct: boolean;
    feedback: string;
  }[];
  timeLimit: number;
}

const DataBreachSimulator = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [gameSuccess, setGameSuccess] = useState(false);
  const { toast } = useToast();

  const breachSteps: BreachStep[] = [
    {
      id: 1,
      title: "Breach Detection",
      description: "Your organization's monitoring system has detected unusual database activity at 3 AM. What should be your first step?",
      options: [
        { id: "a", text: "Immediately shut down all servers", correct: false, feedback: "Shutting down all servers might destroy valuable evidence and disrupt business operations unnecessarily." },
        { id: "b", text: "Notify your security team and isolate the affected systems", correct: true, feedback: "Correct! Notifying the security team and isolating affected systems helps contain the breach while preserving evidence." },
        { id: "c", text: "Delete the affected database", correct: false, feedback: "Deleting the database would destroy evidence and potentially cause data loss." },
        { id: "d", text: "Ignore it as it's probably a false alarm", correct: false, feedback: "Ignoring potential security incidents can lead to extensive damage. Always investigate unusual activity." }
      ],
      timeLimit: 20
    },
    {
      id: 2,
      title: "Evidence Collection",
      description: "You've confirmed a breach has occurred. What should you collect to investigate?",
      options: [
        { id: "a", text: "Only server logs from the last 24 hours", correct: false, feedback: "Looking at only 24 hours of logs might miss earlier signs of the breach." },
        { id: "b", text: "Server logs, access records, network traffic, and system images", correct: true, feedback: "Correct! Collecting comprehensive evidence helps identify the attack vector and extent of the breach." },
        { id: "c", text: "Just take screenshots of error messages", correct: false, feedback: "Screenshots alone are insufficient for a thorough investigation." },
        { id: "d", text: "Employee email communications only", correct: false, feedback: "While emails might be relevant, you need much more technical data to investigate properly." }
      ],
      timeLimit: 25
    },
    {
      id: 3,
      title: "Containment Strategy",
      description: "The breach involves your customer database. How do you contain it?",
      options: [
        { id: "a", text: "Immediately take the website offline", correct: false, feedback: "Taking the entire website offline might be an overreaction that causes business disruption." },
        { id: "b", text: "Change all passwords in the organization", correct: false, feedback: "While password changes may be necessary, this alone won't contain an active breach." },
        { id: "c", text: "Isolate affected systems, block suspicious IP addresses, and revoke compromised credentials", correct: true, feedback: "Correct! This targeted approach contains the breach while minimizing disruption." },
        { id: "d", text: "Format all servers and restore from backup", correct: false, feedback: "This extreme measure would cause unnecessary downtime and might not address the root cause." }
      ],
      timeLimit: 20
    },
    {
      id: 4,
      title: "Notification Requirements",
      description: "Customer data including names, emails, and encrypted passwords was exposed. Who should be notified?",
      options: [
        { id: "a", text: "Only the IT department", correct: false, feedback: "Many more stakeholders need to be informed of a data breach." },
        { id: "b", text: "Affected customers, relevant regulatory authorities, and internal stakeholders", correct: true, feedback: "Correct! Transparent notification is legally required and builds trust." },
        { id: "c", text: "No one, until we're sure what happened", correct: false, feedback: "Delaying notification can violate regulations and damage customer trust." },
        { id: "d", text: "Only the company CEO", correct: false, feedback: "While executive leadership should be informed, they aren't the only ones who need to know." }
      ],
      timeLimit: 25
    },
    {
      id: 5,
      title: "Recovery Planning",
      description: "The immediate breach is contained. What's your next step?",
      options: [
        { id: "a", text: "Close the incident and return to normal operations immediately", correct: false, feedback: "Rushing to close the incident without proper remediation could leave vulnerabilities." },
        { id: "b", text: "Conduct a thorough investigation, address vulnerabilities, document lessons learned, and update security measures", correct: true, feedback: "Correct! A thorough post-breach process helps prevent future incidents." },
        { id: "c", text: "Fire the IT security team", correct: false, feedback: "Blaming the security team doesn't solve the underlying issues and loses valuable institutional knowledge." },
        { id: "d", text: "Delete all logs related to the incident", correct: false, feedback: "Deleting logs destroys valuable evidence and violates best practices for incident response." }
      ],
      timeLimit: 30
    }
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameStarted && !gameOver && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (gameStarted && timeLeft === 0 && !gameOver && selectedOption === null) {
      // Time's up for this question
      toast({
        title: "Time's up!",
        description: "You ran out of time for this question.",
        variant: "destructive",
      });
      handleNextStep();
    }

    return () => clearTimeout(timer);
  }, [gameStarted, timeLeft, gameOver, selectedOption]);

  const startGame = () => {
    setGameStarted(true);
    setCurrentStep(0);
    setScore(0);
    setGameOver(false);
    setGameSuccess(false);
    setSelectedOption(null);
    setTimeLeft(breachSteps[0].timeLimit);
    toast({
      title: "Simulation Started",
      description: "A data breach has been detected! Respond quickly to minimize damage.",
    });
  };

  const handleOptionSelect = (optionId: string) => {
    if (selectedOption) return; // Prevent multiple selections
    
    setSelectedOption(optionId);
    const currentQuestion = breachSteps[currentStep];
    const selectedOptionData = currentQuestion.options.find(opt => opt.id === optionId);
    
    if (selectedOptionData?.correct) {
      setScore(score + 1);
      toast({
        title: "Correct!",
        description: selectedOptionData.feedback,
        variant: "default",
      });
    } else {
      toast({
        title: "Incorrect",
        description: selectedOptionData?.feedback,
        variant: "destructive",
      });
    }
  };

  const handleNextStep = () => {
    if (currentStep < breachSteps.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedOption(null);
      setTimeLeft(breachSteps[currentStep + 1].timeLimit);
    } else {
      // Game is complete
      setGameOver(true);
      const passThreshold = breachSteps.length * 0.6; // 60% to pass
      const success = score >= passThreshold;
      setGameSuccess(success);
      
      if (success) {
        toast({
          title: "Simulation Complete!",
          description: `You successfully handled the breach with a score of ${score}/${breachSteps.length}!`,
          variant: "default",
        });
      } else {
        toast({
          title: "Simulation Failed",
          description: `You scored ${score}/${breachSteps.length}. More training is needed.`,
          variant: "destructive",
        });
      }
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon via-cyber-primary to-cyber-accent">
            Data Breach Simulator
          </h1>
          <p className="text-cyber-foreground/80 mb-4">
            Experience a simulated data breach and learn how to respond effectively to protect sensitive information.
          </p>
        </div>

        {!gameStarted ? (
          <div className="p-6 bg-cyber-muted/80 border border-cyber-primary/30 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-cyber-neon">Simulation Overview</h2>
            <p className="mb-4">
              In this simulation, you'll experience a data breach scenario and make critical decisions to protect your organization's data. You'll be tested on:
            </p>
            <ul className="mb-6 space-y-2">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>Breach detection and initial response</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>Evidence collection and documentation</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>Containment strategies</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>Notification requirements</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>Recovery and lessons learned</span>
              </li>
            </ul>
            <p className="mb-6 italic text-cyber-foreground/70">
              Each decision must be made within a time limit. Choose wisely as your organization's data security depends on it!
            </p>
            <Button onClick={startGame} className="cyber-btn">
              <CirclePlay className="mr-2 h-4 w-4" />
              Start Simulation
            </Button>
          </div>
        ) : gameOver ? (
          <div className="p-6 bg-cyber-muted/80 border border-cyber-primary/30 rounded-lg">
            <h2 className={`text-2xl font-bold mb-4 ${gameSuccess ? 'text-cyber-success' : 'text-cyber-danger'}`}>
              {gameSuccess ? 'Breach Contained Successfully!' : 'Breach Response Needs Improvement'}
            </h2>
            <p className="mb-4">
              {gameSuccess 
                ? 'You successfully contained the breach and minimized damage. Your quick thinking and proper procedures protected sensitive data.'
                : 'Your response to the breach could be improved. Review the correct procedures to ensure better protection next time.'}
            </p>
            
            <div className="mb-6">
              <p className="text-lg font-semibold mb-2">Your Score:</p>
              <div className="flex items-center">
                <div className="w-full bg-cyber-background h-8 rounded-full overflow-hidden mr-3">
                  <div 
                    className={`h-full ${gameSuccess ? 'bg-cyber-success' : 'bg-cyber-danger'} rounded-full flex items-center justify-center text-xs text-white font-bold`}
                    style={{ width: `${(score / breachSteps.length) * 100}%` }}
                  >
                    {Math.round((score / breachSteps.length) * 100)}%
                  </div>
                </div>
                <span className="font-bold text-lg">{score}/{breachSteps.length}</span>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <Button onClick={startGame} className="cyber-btn">
                <CirclePlay className="mr-2 h-4 w-4" />
                Retry Simulation
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-6 bg-cyber-muted/80 border border-cyber-primary/30 rounded-lg">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs text-cyber-foreground/70 block">STEP {currentStep + 1} OF {breachSteps.length}</span>
                <h2 className="text-xl font-bold text-cyber-primary">{breachSteps[currentStep].title}</h2>
              </div>
              <div className="text-right">
                <span className="text-xs text-cyber-foreground/70 block">SCORE</span>
                <span className="text-lg font-bold">{score}/{currentStep}</span>
              </div>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-1">
                <span>Time Remaining</span>
                <span className="font-medium">{timeLeft} seconds</span>
              </div>
              <Progress value={(timeLeft / breachSteps[currentStep].timeLimit) * 100} className="h-2" />
            </div>
            
            <p className="text-cyber-foreground mb-6 p-4 bg-cyber-background/50 border border-cyber-primary/20 rounded-lg">
              {breachSteps[currentStep].description}
            </p>
            
            <div className="space-y-3 mb-6">
              {breachSteps[currentStep].options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(option.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${
                    selectedOption === option.id
                      ? option.correct
                        ? "border-cyber-success bg-cyber-success/10"
                        : "border-cyber-danger bg-cyber-danger/10"
                      : selectedOption
                        ? "border-cyber-foreground/30 bg-cyber-background/50 opacity-70"
                        : "border-cyber-foreground/30 bg-cyber-background/50 hover:border-cyber-primary"
                  }`}
                  disabled={selectedOption !== null}
                >
                  <div className="flex items-start">
                    <span className="w-6 h-6 rounded-full border border-cyber-foreground/50 flex items-center justify-center mr-3 flex-shrink-0">
                      {option.id}
                    </span>
                    <span>{option.text}</span>
                  </div>
                </button>
              ))}
            </div>
            
            {selectedOption && (
              <Button onClick={handleNextStep} className="cyber-btn w-full">
                {currentStep < breachSteps.length - 1 ? "Next Step" : "Complete Simulation"}
              </Button>
            )}
          </div>
        )}

        <div className="mt-8 p-4 border border-cyber-primary/20 rounded-lg bg-cyber-background/50">
          <h3 className="text-sm font-medium text-cyber-neon mb-2">Data Breach Facts:</h3>
          <ul className="text-xs text-cyber-foreground/80 space-y-1">
            <li>• The average cost of a data breach globally is $4.45 million</li>
            <li>• 74% of data breaches involve the human element</li>
            <li>• Organizations with incident response teams reduce breach costs by 58%</li>
            <li>• The average time to identify a breach is 197 days</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default DataBreachSimulator;
