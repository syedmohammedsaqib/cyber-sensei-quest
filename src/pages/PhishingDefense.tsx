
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
    sender: "netflixhelp@secureauth-verify.com",
    subject: "Your Netflix Account Has Been Suspended",
    content: "Dear Customer, We've detected unusual login activity from your Netflix account. To continue watching, please update your payment information by clicking on the button below. Failure to do so within 24 hours will result in permanent suspension of your account.",
    isPhishing: true,
    clue: "Netflix would never use a third-party domain like 'secureauth-verify.com'. The domain is a red flag."
  },
  {
    id: 2,
    sender: "newsletter@target.com",
    subject: "Your Weekly Target Deals",
    content: "Check out this week's hottest deals, exclusively for Target RedCard members. Save 15% on electronics and home goods until Sunday. View your personalized offers at target.com/deals or in the Target app.",
    isPhishing: false,
    clue: "This is a legitimate promotional email from Target with proper formatting and branding. No urgent action required."
  },
  {
    id: 3,
    sender: "irs-refund@tax-services.net",
    subject: "Unclaimed Tax Refund Notice: Immediate Action Required",
    content: "Our records indicate that you have an unclaimed tax refund of $1,247.63. To receive your refund, please fill out the attached form with your Social Security Number, date of birth, and bank account information for direct deposit.",
    isPhishing: true,
    clue: "The IRS never initiates contact via email about tax refunds, and would never ask for sensitive personal information through email attachments."
  },
  {
    id: 4,
    sender: "no-reply@ups.com",
    subject: "UPS Delivery Notification #UPS87523461",
    content: "Your package has arrived at our delivery facility. Expected delivery date: Tomorrow before 8:00 PM. Track your shipment status: ups.com/track. Reference: UPS87523461.",
    isPhishing: false,
    clue: "This is a standard UPS delivery notification with a legitimate tracking number format and no suspicious links or requests."
  },
  {
    id: 5,
    sender: "microsoft365-noreply@microsoftverify.org",
    subject: "URGENT: Microsoft Account Security Breach Detected",
    content: "We've detected multiple login attempts to your Microsoft 365 account from an unrecognized device in Romania. If this wasn't you, click here to secure your account immediately. Your files and data may be at risk.",
    isPhishing: true,
    clue: "Microsoft emails come from microsoft.com domains, not third-party domains like 'microsoftverify.org'. Also, the urgent language is designed to create panic."
  },
  {
    id: 6,
    sender: "support@apple.com",
    subject: "Your Apple ID Receipt",
    content: "Dear Customer, Thank you for your purchase. Apple Subscription - Apple Music, $9.99. Transaction Date: April 29, 2023. If you did not make this purchase, please visit appleid.apple.com to review your account.",
    isPhishing: false,
    clue: "This is a legitimate receipt from Apple with the correct domain, proper formatting, and directs you to the official Apple website."
  },
  {
    id: 7,
    sender: "service@amazonshopping-delivery.com",
    subject: "Your Amazon Order Cannot Be Shipped",
    content: "Order #85293177: We were unable to deliver your package due to an issue with your address. To receive your package, please verify your address and payment details within 12 hours: [VERIFY NOW]",
    isPhishing: true,
    clue: "Amazon emails come from amazon.com domains, not 'amazonshopping-delivery.com'. The urgent tone and request for payment details are red flags."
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
