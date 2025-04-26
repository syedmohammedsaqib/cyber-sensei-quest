
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Brain, Clock, Trophy, BarChart, RefreshCw, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: "basics" | "threats" | "best-practices" | "trends";
}

const triviaQuestions: TriviaQuestion[] = [
  {
    id: 1,
    question: "What is the most common type of cyber attack?",
    options: ["DDoS Attack", "Phishing", "Man-in-the-Middle", "SQL Injection"],
    correctAnswer: 1,
    explanation: "Phishing is the most common cyber attack method, where attackers impersonate trusted entities to steal sensitive information through deceptive emails, messages, or websites.",
    category: "threats"
  },
  {
    id: 2,
    question: "Which of the following is NOT a good practice for password security?",
    options: [
      "Using a password manager",
      "Writing passwords down in a notebook",
      "Using different passwords for different accounts",
      "Enabling two-factor authentication"
    ],
    correctAnswer: 1,
    explanation: "Writing passwords down in a notebook creates a physical security risk - anyone with access to the notebook could gain access to your accounts.",
    category: "best-practices"
  },
  {
    id: 3,
    question: "What is ransomware?",
    options: [
      "Software that tracks your browsing history",
      "Malware that encrypts your files and demands payment for decryption",
      "A hardware device that blocks unauthorized network access",
      "A fake website that mimics a legitimate one"
    ],
    correctAnswer: 1,
    explanation: "Ransomware is a type of malicious software that encrypts a victim's files. The attackers then demand a ransom from the victim to restore access to the data upon payment.",
    category: "threats"
  },
  {
    id: 4,
    question: "What does the 'https://' at the beginning of a URL indicate?",
    options: [
      "The website contains images",
      "The website uses a secure, encrypted connection",
      "The website is for educational purposes",
      "The website is hosted in the United States"
    ],
    correctAnswer: 1,
    explanation: "HTTPS (Hypertext Transfer Protocol Secure) indicates that the connection between your browser and the website is encrypted using SSL/TLS, protecting data in transit.",
    category: "basics"
  },
  {
    id: 5,
    question: "What is two-factor authentication (2FA)?",
    options: [
      "Using two different passwords",
      "Getting approval from two separate administrators",
      "Using something you know and something you have to verify identity",
      "Having two firewall layers"
    ],
    correctAnswer: 2,
    explanation: "Two-factor authentication combines two different verification methods: something you know (password) and something you have (like a phone for SMS codes or authentication app) or something you are (biometrics).",
    category: "best-practices"
  },
  {
    id: 6,
    question: "Which of these is an example of social engineering?",
    options: [
      "Sending automatic security updates",
      "Setting up a firewall",
      "Calling employees pretending to be IT support to get passwords",
      "Encrypting data on a hard drive"
    ],
    correctAnswer: 2,
    explanation: "Social engineering involves manipulating people into breaking security protocols or revealing confidential information through psychological manipulation rather than technical hacking.",
    category: "threats"
  },
  {
    id: 7,
    question: "What is a zero-day vulnerability?",
    options: [
      "A software bug that never causes problems",
      "A security hole unknown to the software vendor that hackers can exploit",
      "A security measure that blocks all attacks",
      "A day when no cyber attacks are reported"
    ],
    correctAnswer: 1,
    explanation: "A zero-day vulnerability is a software security flaw that is unknown to those who should be interested in mitigating it. It has 'zero days' of awareness before being exploited.",
    category: "trends"
  },
  {
    id: 8,
    question: "What is the primary purpose of a firewall?",
    options: [
      "To prevent physical damage to computers",
      "To monitor and control incoming and outgoing network traffic",
      "To generate secure passwords",
      "To backup data automatically"
    ],
    correctAnswer: 1,
    explanation: "A firewall is a network security device or software that monitors and filters incoming and outgoing network traffic based on an organization's security policies.",
    category: "basics"
  },
  {
    id: 9,
    question: "What does 'VPN' stand for?",
    options: [
      "Very Private Network",
      "Virtual Private Network",
      "Visual Processing Node",
      "Verified Public Network"
    ],
    correctAnswer: 1,
    explanation: "VPN stands for Virtual Private Network, which extends a private network across a public network, enabling users to send and receive data securely as if their devices were directly connected to the private network.",
    category: "basics"
  },
  {
    id: 10,
    question: "Which of these is a recommended practice for preventing malware?",
    options: [
      "Opening all email attachments to check them",
      "Installing software from any website that offers it",
      "Regularly updating your operating system and applications",
      "Disabling your antivirus during downloads to speed them up"
    ],
    correctAnswer: 2,
    explanation: "Regularly updating software and operating systems ensures you have the latest security patches, which protect against known vulnerabilities that malware might exploit.",
    category: "best-practices"
  }
];

const SecurityTrivia = () => {
  const [currentQuestion, setCurrentQuestion] = useState<TriviaQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState<TriviaQuestion[]>([]);
  const [gameStatus, setGameStatus] = useState<"playing" | "result">("playing");
  const [timeLeft, setTimeLeft] = useState(30);
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);

  // Initialize game
  useEffect(() => {
    startGame();
    return () => {
      if (timer) clearInterval(timer);
    };
  }, []);

  const startGame = () => {
    const shuffled = [...triviaQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setCurrentQuestion(shuffled[0]);
    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setGameStatus("playing");
    startTimer();
  };

  const startTimer = () => {
    setTimeLeft(30);
    if (timer) clearInterval(timer);
    
    const newTimer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(newTimer);
          if (!isAnswered) {
            handleAnswer(-1); // -1 indicates time's up
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    setTimer(newTimer);
  };

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    if (timer) clearInterval(timer);
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    if (currentQuestion && index === currentQuestion.correctAnswer) {
      setScore(score + 1);
      toast.success("Correct answer!");
    } else {
      if (index === -1) {
        toast.error("Time's up!");
      } else {
        toast.error("Wrong answer!");
      }
    }
  };

  const nextQuestion = () => {
    const nextIndex = questionIndex + 1;
    
    if (nextIndex < triviaQuestions.length) {
      setQuestionIndex(nextIndex);
      setCurrentQuestion(shuffledQuestions[nextIndex]);
      setSelectedAnswer(null);
      setIsAnswered(false);
      startTimer();
    } else {
      setGameStatus("result");
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "basics":
        return <Brain className="w-4 h-4" />;
      case "threats":
        return <BarChart className="w-4 h-4" />;
      case "best-practices":
        return <Trophy className="w-4 h-4" />;
      case "trends":
        return <Clock className="w-4 h-4" />;
      default:
        return <Brain className="w-4 h-4" />;
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case "basics":
        return "Security Basics";
      case "threats":
        return "Threat Knowledge";
      case "best-practices":
        return "Best Practices";
      case "trends":
        return "Current Trends";
      default:
        return category;
    }
  };

  const renderTimerColor = () => {
    if (timeLeft > 20) return "text-cyber-foreground";
    if (timeLeft > 10) return "text-cyber-warning";
    return "text-cyber-danger";
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <Brain className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">Security Trivia</h1>
      </div>

      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Test your cybersecurity knowledge with challenging questions across various security domains. Answer quickly for a higher score!
        </p>
      </div>

      {gameStatus === "playing" && currentQuestion && (
        <div className="cyber-card">
          {/* Timer and progress */}
          <div className="flex justify-between items-center mb-6">
            <div className="bg-cyber-muted px-3 py-1 rounded-md border border-cyber-primary/20 flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              <span className={cn("font-mono", renderTimerColor())}>
                {timeLeft.toString().padStart(2, '0')}s
              </span>
            </div>
            
            <div className="bg-cyber-muted px-3 py-1 rounded-md border border-cyber-primary/20 flex items-center">
              <Trophy className="w-4 h-4 mr-2 text-cyber-warning" />
              <span>{score}</span>
            </div>
            
            <div className="bg-cyber-muted px-3 py-1 rounded-md border border-cyber-primary/20 flex items-center">
              <span className="text-sm">
                {questionIndex + 1}/{triviaQuestions.length}
              </span>
            </div>
          </div>
          
          {/* Category badge */}
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyber-background border border-cyber-primary/30 text-xs">
              {getCategoryIcon(currentQuestion.category)}
              <span className="ml-1">{getCategoryName(currentQuestion.category)}</span>
            </span>
          </div>

          {/* Question */}
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-2">{currentQuestion.question}</h2>
          </div>

          {/* Answer options */}
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswered}
                className={cn(
                  "w-full text-left p-3 rounded-md border transition-all duration-200",
                  isAnswered && idx === currentQuestion.correctAnswer
                    ? "bg-cyber-success/20 border-cyber-success"
                    : isAnswered && idx === selectedAnswer
                    ? "bg-cyber-danger/20 border-cyber-danger"
                    : "bg-cyber-muted border-cyber-secondary/30 hover:border-cyber-primary",
                )}
              >
                <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                {option}
              </button>
            ))}
          </div>

          {/* Explanation after answering */}
          {isAnswered && (
            <div className="p-4 bg-cyber-background rounded-md border border-cyber-primary/30 mb-6">
              <h3 className="font-bold mb-2">Explanation</h3>
              <p className="text-cyber-foreground/80">{currentQuestion.explanation}</p>
            </div>
          )}

          {isAnswered && (
            <Button onClick={nextQuestion} className="cyber-btn w-full">
              Next Question
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          )}
        </div>
      )}

      {gameStatus === "result" && (
        <div className="cyber-card text-center">
          <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>
          
          <div className="mb-8">
            <div className="text-5xl font-bold mb-2 text-cyber-neon">
              {score} / {triviaQuestions.length}
            </div>
            <p className="text-lg">
              {score === triviaQuestions.length
                ? "Perfect! You're a cybersecurity expert!"
                : score >= triviaQuestions.length * 0.7
                ? "Great job! You have strong cybersecurity knowledge."
                : "Keep learning to improve your cybersecurity knowledge."}
            </p>
          </div>

          <div className="p-4 bg-cyber-muted rounded-md border border-cyber-primary/30 mb-6 text-left">
            <h3 className="font-bold mb-2">Knowledge Areas</h3>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center">
                    <Brain className="w-4 h-4 mr-1" /> Security Basics
                  </span>
                </div>
                <div className="h-2 bg-cyber-background rounded-full overflow-hidden">
                  <div className="h-full bg-cyber-primary rounded-full" style={{ width: "85%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center">
                    <BarChart className="w-4 h-4 mr-1" /> Threat Knowledge
                  </span>
                </div>
                <div className="h-2 bg-cyber-background rounded-full overflow-hidden">
                  <div className="h-full bg-cyber-primary rounded-full" style={{ width: `${(score / triviaQuestions.length) * 100}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center">
                    <Trophy className="w-4 h-4 mr-1" /> Best Practices
                  </span>
                </div>
                <div className="h-2 bg-cyber-background rounded-full overflow-hidden">
                  <div className="h-full bg-cyber-primary rounded-full" style={{ width: `${(score / triviaQuestions.length) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>

          <Button onClick={startGame} className="cyber-btn">
            <RefreshCw className="w-4 h-4 mr-2" />
            Play Again
          </Button>
        </div>
      )}
    </Layout>
  );
};

export default SecurityTrivia;
