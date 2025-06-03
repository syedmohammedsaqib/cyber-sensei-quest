
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Gamepad, Check, X, Trophy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Question {
  id: number;
  text: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

const DigitalSafetyQuiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const { toast } = useToast();

  const baseQuestions: Question[] = [
    {
      id: 1,
      text: "What is a strong password?",
      options: [
        { id: "a", text: "Your name and birth year", isCorrect: false },
        { id: "b", text: "A long phrase with numbers, symbols, and mixed case", isCorrect: true },
        { id: "c", text: "The word 'password'", isCorrect: false },
        { id: "d", text: "Your pet's name", isCorrect: false },
      ],
      explanation: "Strong passwords contain a mix of uppercase and lowercase letters, numbers, and symbols. They should be at least 12 characters long and not include personal information."
    },
    {
      id: 2,
      text: "What should you do if you receive an email asking for your bank details?",
      options: [
        { id: "a", text: "Reply with your information if it looks official", isCorrect: false },
        { id: "b", text: "Click any links to see if it's legitimate", isCorrect: false },
        { id: "c", text: "Forward it to your friends to check", isCorrect: false },
        { id: "d", text: "Contact your bank directly using their official contact information", isCorrect: true },
      ],
      explanation: "Never share financial information in response to an email. Always contact the company directly using official contact methods you know are legitimate, not links from the email."
    },
    {
      id: 3,
      text: "What is two-factor authentication (2FA)?",
      options: [
        { id: "a", text: "Having two passwords for the same account", isCorrect: false },
        { id: "b", text: "A second security step beyond just a password", isCorrect: true },
        { id: "c", text: "Changing your password twice a year", isCorrect: false },
        { id: "d", text: "Having two different email accounts", isCorrect: false },
      ],
      explanation: "Two-factor authentication adds a second layer of security by requiring something you know (password) and something you have (like a code sent to your phone)."
    },
    {
      id: 4,
      text: "How can you check if a website is secure?",
      options: [
        { id: "a", text: "It has many advertisements", isCorrect: false },
        { id: "b", text: "The URL begins with 'https://' and has a padlock icon", isCorrect: true },
        { id: "c", text: "It asks for your personal information", isCorrect: false },
        { id: "d", text: "It has many colorful images", isCorrect: false },
      ],
      explanation: "Secure websites use HTTPS protocol (showing a padlock in the browser) which encrypts data between your browser and the website."
    },
    {
      id: 5,
      text: "What is the best way to protect your personal data online?",
      options: [
        { id: "a", text: "Share it only with trusted websites and apps", isCorrect: true },
        { id: "b", text: "Use the same password everywhere for consistency", isCorrect: false },
        { id: "c", text: "Post it on social media so friends can verify it", isCorrect: false },
        { id: "d", text: "Email it to yourself for safekeeping", isCorrect: false },
      ],
      explanation: "Minimize sharing personal data online. Before providing information, check the site's privacy policy and security measures and only share what's absolutely necessary."
    },
    {
      id: 6,
      text: "What is phishing?",
      options: [
        { id: "a", text: "A fun water sport", isCorrect: false },
        { id: "b", text: "A technique to catch digital fish", isCorrect: false },
        { id: "c", text: "Attackers pretending to be legitimate institutions to steal data", isCorrect: true },
        { id: "d", text: "A new social media platform", isCorrect: false },
      ],
      explanation: "Phishing is when attackers impersonate trusted entities to trick people into revealing sensitive information like passwords or credit card details."
    },
    {
      id: 7,
      text: "What should you do before downloading an app?",
      options: [
        { id: "a", text: "Check reviews and permissions it requests", isCorrect: true },
        { id: "b", text: "Download it immediately if it's free", isCorrect: false },
        { id: "c", text: "Share it with friends first", isCorrect: false },
        { id: "d", text: "Give it all permissions it asks for", isCorrect: false },
      ],
      explanation: "Before downloading apps, check reviews, verify the developer, and review what permissions the app requests. Only download from official app stores."
    },
    {
      id: 8,
      text: "What is a public Wi-Fi best practice?",
      options: [
        { id: "a", text: "Do all your banking while at a coffee shop", isCorrect: false },
        { id: "b", text: "Connect to any free network available", isCorrect: false },
        { id: "c", text: "Use a VPN for additional security", isCorrect: true },
        { id: "d", text: "Share the password with everyone", isCorrect: false },
      ],
      explanation: "Public Wi-Fi networks are often insecure. Using a VPN (Virtual Private Network) encrypts your data, providing additional security on public networks."
    }
  ];

  // Function to shuffle array
  const shuffleArray = (array: Question[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Shuffle questions on component mount
  useEffect(() => {
    setShuffledQuestions(shuffleArray(baseQuestions));
  }, []);

  const startQuiz = () => {
    // Shuffle questions each time quiz starts
    setShuffledQuestions(shuffleArray(baseQuestions));
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizCompleted(false);
    setAnswered(false);
    setSelectedAnswerId(null);
  };

  const handleOptionSelect = (optionId: string) => {
    if (answered) return;
    
    setSelectedAnswerId(optionId);
    setAnswered(true);
    
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const selectedOption = currentQuestion.options.find(option => option.id === optionId);
    
    if (selectedOption?.isCorrect) {
      setScore(score + 1);
      toast({
        title: "Correct!",
        description: currentQuestion.explanation,
      });
    } else {
      toast({
        title: "Incorrect",
        description: currentQuestion.explanation,
        variant: "destructive",
      });
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswerId(null);
      setAnswered(false);
    } else {
      setQuizCompleted(true);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon via-cyber-primary to-cyber-accent">
            Digital Safety Quiz
          </h1>
          <p className="text-cyber-foreground/80 mb-4">
            Test your cybersecurity knowledge with our fun, interactive quiz. Perfect for beginners to learn safety basics.
          </p>
        </div>

        {!quizStarted ? (
          <div className="p-6 bg-cyber-muted/80 border border-cyber-primary/30 rounded-lg">
            <div className="flex items-start mb-6">
              <div className="p-3 rounded-lg bg-cyber-background border border-cyber-primary/30 text-cyber-primary mr-4">
                <Gamepad className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold mb-2 text-cyber-neon">Ready to Test Your Digital Safety Knowledge?</h2>
                <p className="text-cyber-foreground/80">
                  This quiz will test your understanding of basic cybersecurity concepts and best practices. Answer all questions to see how well you understand digital safety!
                </p>
              </div>
            </div>

            <ul className="mb-6 space-y-2">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>8 questions covering essential cybersecurity topics</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>Learn about passwords, phishing, online privacy, and more</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>Explanations for each answer to improve your knowledge</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>Perfect for beginners and those wanting to refresh their skills</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyber-primary rounded-full mr-2"></div>
                <span>Questions are shuffled each time for a fresh experience</span>
              </li>
            </ul>

            <Button onClick={startQuiz} className="cyber-btn">
              Start Quiz
            </Button>
          </div>
        ) : quizCompleted ? (
          <div className="p-6 bg-cyber-muted/80 border border-cyber-primary/30 rounded-lg text-center">
            <Trophy className="w-16 h-16 text-cyber-warning mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2 text-cyber-neon">Quiz Complete!</h2>
            <p className="text-lg mb-6">Your score: {score} out of {shuffledQuestions.length}</p>
            
            <div className="mb-6">
              <div className="mb-2">Performance</div>
              <div className="w-full bg-cyber-background h-8 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${
                    score / shuffledQuestions.length >= 0.7 ? 'bg-cyber-success' : 
                    score / shuffledQuestions.length >= 0.5 ? 'bg-cyber-warning' : 
                    'bg-cyber-danger'
                  } rounded-full flex items-center justify-center text-xs text-white font-bold`}
                  style={{ width: `${(score / shuffledQuestions.length) * 100}%` }}
                >
                  {Math.round((score / shuffledQuestions.length) * 100)}%
                </div>
              </div>
            </div>
            
            {score / shuffledQuestions.length >= 0.7 ? (
              <p className="mb-6 text-cyber-success">Great job! You have a good understanding of digital safety principles.</p>
            ) : score / shuffledQuestions.length >= 0.5 ? (
              <p className="mb-6 text-cyber-warning">Good effort! You know some basics, but there's room to improve your knowledge.</p>
            ) : (
              <p className="mb-6 text-cyber-danger">You should review cybersecurity basics to better protect yourself online.</p>
            )}
            
            <div className="flex justify-center mt-6">
              <Button onClick={startQuiz} className="cyber-btn">
                Retry Quiz
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-6 bg-cyber-muted/80 border border-cyber-primary/30 rounded-lg">
            {/* Quiz progress */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span>Question {currentQuestionIndex + 1} of {shuffledQuestions.length}</span>
                <span>Score: {score}</span>
              </div>
              <Progress value={((currentQuestionIndex) / shuffledQuestions.length) * 100} className="h-2" />
            </div>
            
            {/* Question */}
            {shuffledQuestions.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-bold mb-4 text-cyber-primary">
                  {shuffledQuestions[currentQuestionIndex].text}
                </h2>
                
                <div className="space-y-3">
                  {shuffledQuestions[currentQuestionIndex].options.map((option) => {
                    const isSelected = selectedAnswerId === option.id;
                    const showResult = answered;
                    
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleOptionSelect(option.id)}
                        disabled={answered}
                        className={`w-full text-left p-4 rounded-lg border transition-colors flex items-center ${
                          isSelected && showResult
                            ? option.isCorrect
                              ? "border-cyber-success bg-cyber-success/10"
                              : "border-cyber-danger bg-cyber-danger/10"
                            : showResult && option.isCorrect
                            ? "border-cyber-success bg-cyber-success/10"
                            : isSelected
                            ? "border-cyber-primary bg-cyber-background/70"
                            : "border-cyber-foreground/30 bg-cyber-background/50 hover:border-cyber-primary"
                        }`}
                      >
                        <span className="w-8 h-8 rounded-full border flex items-center justify-center mr-3 flex-shrink-0">
                          {option.id}
                        </span>
                        <span>{option.text}</span>
                        {showResult && option.isCorrect && (
                          <Check className="ml-auto text-cyber-success" />
                        )}
                        {showResult && isSelected && !option.isCorrect && (
                          <X className="ml-auto text-cyber-danger" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            
            {answered && (
              <Button onClick={handleNext} className="cyber-btn w-full">
                {currentQuestionIndex < shuffledQuestions.length - 1 ? "Next Question" : "See Results"}
              </Button>
            )}
          </div>
        )}
        
        {/* Tips section */}
        <div className="mt-8 p-4 border border-cyber-primary/20 rounded-lg bg-cyber-background/50">
          <h3 className="text-sm font-medium text-cyber-neon mb-2">Digital Safety Tips:</h3>
          <ul className="text-xs text-cyber-foreground/80 space-y-1">
            <li>• Use unique passwords for different accounts</li>
            <li>• Enable two-factor authentication when available</li>
            <li>• Be cautious about what you share online</li>
            <li>• Update your software and apps regularly</li>
            <li>• Verify the source before clicking links or downloading files</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default DigitalSafetyQuiz;
