
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Shield, AlertTriangle, Check, X, ChevronRight, RefreshCw } from "lucide-react";

interface Email {
  id: number;
  sender: string;
  subject: string;
  content: string;
  isPhishing: boolean;
  clue: string;
}

const phishingEmails: Email[] = [
  {
    id: 1,
    sender: "security@bankofamerica-secure.net",
    subject: "Urgent: Your Account Has Been Compromised",
    content: "Dear Valued Customer, We have detected unusual activity on your account. Click here to verify your identity and secure your account immediately. Failure to verify within 24 hours will result in account suspension.",
    isPhishing: true,
    clue: "Look at the sender's email domain - legitimate banks don't use hyphenated domains that look similar to real ones."
  },
  {
    id: 2,
    sender: "customer.service@amazon.com",
    subject: "Your Amazon Order #8732941",
    content: "Thank you for your Amazon purchase. Your order #8732941 has been shipped and is expected to arrive on April 29. You can track your package using the order number on your account page.",
    isPhishing: false,
    clue: "This is a legitimate email from Amazon with proper formatting, no suspicious links, and no urgent action required."
  },
  {
    id: 3,
    sender: "noreply@docusign.com",
    subject: "Document Ready for Signature",
    content: "You have a document ready for signature. Please review and sign the attached document: Contract_2023.doc",
    isPhishing: true,
    clue: "DocuSign doesn't send .doc attachments; they provide links to their secure platform. The attachment is likely malware."
  },
  {
    id: 4,
    sender: "help@spotify.com",
    subject: "Your Spotify Premium Subscription",
    content: "Your monthly Spotify Premium subscription has been processed successfully. The next payment of $9.99 will be charged on May 26, 2023. You can view your payment history and subscription details in your account settings.",
    isPhishing: false,
    clue: "This is a legitimate transactional email from Spotify with proper information about your subscription."
  },
  {
    id: 5,
    sender: "paypal@mail-secure-notification.com",
    subject: "PayPal: Unauthorized Login Attempt",
    content: "Dear Customer, We've detected a login attempt from an unknown device. If this wasn't you, please click here to secure your account immediately. Your account has been temporarily limited until you verify your identity.",
    isPhishing: true,
    clue: "The email domain is suspicious. PayPal would use paypal.com, not a domain with 'mail-secure-notification' in it."
  }
];

const PhishingDefense = () => {
  const [currentEmail, setCurrentEmail] = useState<Email | null>(null);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(phishingEmails.length);
  const [gameStatus, setGameStatus] = useState<"playing" | "result" | "feedback">("playing");
  const [showClue, setShowClue] = useState(false);
  const [shuffledEmails, setShuffledEmails] = useState<Email[]>([]);

  // Shuffle emails when component mounts
  useEffect(() => {
    const shuffled = [...phishingEmails].sort(() => Math.random() - 0.5);
    setShuffledEmails(shuffled);
    setCurrentEmail(shuffled[0]);
  }, []);

  const handleAnswer = (isPhishingResponse: boolean) => {
    if (!currentEmail) return;
    
    const isCorrect = currentEmail.isPhishing === isPhishingResponse;
    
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
      setCurrentEmail(shuffledEmails[currentQuestion + 1]);
      setGameStatus("playing");
    } else {
      setGameStatus("result");
    }
  };

  const restartGame = () => {
    const shuffled = [...phishingEmails].sort(() => Math.random() - 0.5);
    setShuffledEmails(shuffled);
    setCurrentEmail(shuffled[0]);
    setCurrentQuestion(0);
    setScore(0);
    setGameStatus("playing");
    setShowClue(false);
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <Shield className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">Phishing Defense</h1>
      </div>
      
      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Identify which emails are legitimate and which are phishing attempts. Pay close attention to details like email addresses, language used, and what the email is asking you to do.
        </p>
      </div>

      {gameStatus === "playing" && currentEmail && (
        <div className="cyber-card mb-8">
          {/* Email UI */}
          <div className="p-4 mb-6 bg-cyber-background rounded-md border border-cyber-secondary/30">
            <div className="flex flex-col space-y-3">
              <div className="flex justify-between">
                <div className="text-sm text-cyber-foreground/70">From:</div>
                <div className="text-sm font-medium">{currentEmail.sender}</div>
              </div>
              <div className="flex justify-between">
                <div className="text-sm text-cyber-foreground/70">Subject:</div>
                <div className="text-sm font-medium">{currentEmail.subject}</div>
              </div>
              <div className="border-t border-cyber-secondary/20 my-2"></div>
              <div className="p-3 bg-cyber-background rounded">
                <p className="text-cyber-foreground">{currentEmail.content}</p>
              </div>
            </div>
          </div>

          <div className="text-center mb-4">
            <p className="text-xl font-bold">Is this a phishing attempt?</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={() => handleAnswer(true)}
              className="py-6 bg-cyber-muted border-cyber-danger border hover:bg-cyber-danger/20 hover:text-cyber-danger"
            >
              <AlertTriangle className="w-5 h-5 mr-2" />
              Phishing
            </Button>
            <Button
              variant="outline"
              onClick={() => handleAnswer(false)}
              className="py-6 bg-cyber-muted border-cyber-success border hover:bg-cyber-success/20 hover:text-cyber-success"
            >
              <Check className="w-5 h-5 mr-2" />
              Legitimate
            </Button>
          </div>
        </div>
      )}

      {gameStatus === "feedback" && currentEmail && (
        <div className="cyber-card mb-8">
          <div className="flex items-center mb-4">
            {currentEmail.isPhishing ? (
              <div className="flex items-center text-cyber-danger">
                <AlertTriangle className="w-5 h-5 mr-2" />
                <span className="font-bold">Phishing Email</span>
              </div>
            ) : (
              <div className="flex items-center text-cyber-success">
                <Check className="w-5 h-5 mr-2" />
                <span className="font-bold">Legitimate Email</span>
              </div>
            )}
          </div>

          <div className="p-4 mb-4 bg-cyber-background rounded-md border border-cyber-secondary/30">
            <div className="flex flex-col space-y-3">
              <div className="flex justify-between">
                <div className="text-sm text-cyber-foreground/70">From:</div>
                <div className="text-sm font-medium">{currentEmail.sender}</div>
              </div>
              <div className="flex justify-between">
                <div className="text-sm text-cyber-foreground/70">Subject:</div>
                <div className="text-sm font-medium">{currentEmail.subject}</div>
              </div>
              <div className="border-t border-cyber-secondary/20 my-2"></div>
              <div className="p-3 bg-cyber-background rounded">
                <p className="text-cyber-foreground">{currentEmail.content}</p>
              </div>
            </div>
          </div>

          {showClue && (
            <div className="p-4 mb-4 bg-cyber-muted rounded-md border border-cyber-primary/30">
              <h3 className="font-bold mb-1">Analysis</h3>
              <p className="text-cyber-foreground/80">{currentEmail.clue}</p>
            </div>
          )}

          <Button onClick={nextQuestion} className="cyber-btn w-full">
            {currentQuestion + 1 < totalQuestions ? (
              <>
                Next Email <ChevronRight className="ml-2 w-4 h-4" />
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
              ? "Perfect! You're a phishing detection expert!"
              : score >= totalQuestions * 0.7
              ? "Great job! You have good phishing detection skills."
              : "Keep practicing to improve your phishing detection skills."}
          </p>
          <Button onClick={restartGame} className="cyber-btn">
            <RefreshCw className="w-4 h-4 mr-2" />
            Play Again
          </Button>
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

export default PhishingDefense;
