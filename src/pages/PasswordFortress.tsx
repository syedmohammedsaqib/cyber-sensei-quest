import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Lock, Check, X, Shield, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

const PasswordFortress = () => {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);
  const [safetyPercentage, setSafetyPercentage] = useState(0);
  const [feedback, setFeedback] = useState<string[]>([]);
  const [requirements, setRequirements] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
    noCommon: true,
  });
  const [gameComplete, setGameComplete] = useState(false);

  const evaluatePassword = (pwd: string) => {
    const updatedRequirements = {
      length: pwd.length >= 12,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      special: /[^A-Za-z0-9]/.test(pwd),
      noCommon: !commonPasswords.some(
        (commonPwd) => 
          pwd.toLowerCase().includes(commonPwd) || 
          commonPwd.includes(pwd.toLowerCase())
      ),
    };
    setRequirements(updatedRequirements);

    const newFeedback: string[] = [];
    if (!updatedRequirements.length) 
      newFeedback.push("Password should be at least 12 characters long");
    if (!updatedRequirements.uppercase) 
      newFeedback.push("Include at least one uppercase letter");
    if (!updatedRequirements.lowercase) 
      newFeedback.push("Include at least one lowercase letter");
    if (!updatedRequirements.number) 
      newFeedback.push("Include at least one number");
    if (!updatedRequirements.special) 
      newFeedback.push("Include at least one special character");
    if (!updatedRequirements.noCommon) 
      newFeedback.push("Avoid common words and sequences");

    const metRequirements = Object.values(updatedRequirements).filter(Boolean).length;
    const newStrength = Math.min(100, Math.round((metRequirements / 6) * 100));
    
    // Calculate safety percentage based on multiple factors
    let safety = 0;
    if (pwd.length >= 8) safety += 20;
    if (pwd.length >= 12) safety += 20;
    if (pwd.length >= 16) safety += 10;
    if (updatedRequirements.uppercase) safety += 10;
    if (updatedRequirements.lowercase) safety += 10;
    if (updatedRequirements.number) safety += 10;
    if (updatedRequirements.special) safety += 10;
    if (updatedRequirements.noCommon) safety += 10;
    
    setStrength(newStrength);
    setSafetyPercentage(Math.min(100, safety));
    setFeedback(newFeedback);
    
    if (Object.values(updatedRequirements).every(Boolean) && pwd.length >= 12) {
      setGameComplete(true);
    } else {
      setGameComplete(false);
    }
  };

  useEffect(() => {
    evaluatePassword(password);
  }, [password]);

  const getStrengthColor = () => {
    if (strength < 33) return "bg-cyber-danger";
    if (strength < 67) return "bg-cyber-warning";
    return "bg-cyber-success";
  };

  const getSafetyColor = () => {
    if (safetyPercentage < 40) return "text-cyber-danger";
    if (safetyPercentage < 70) return "text-cyber-warning";
    return "text-cyber-success";
  };

  const getStrengthText = () => {
    if (strength < 33) return "Weak";
    if (strength < 67) return "Moderate";
    if (strength < 100) return "Strong";
    return "Excellent";
  };

  const resetGame = () => {
    setPassword("");
    setStrength(0);
    setSafetyPercentage(0);
    setFeedback([]);
    setGameComplete(false);
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <Lock className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">Password Fortress</h1>
      </div>

      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Create a strong password that meets all security requirements. A strong password is your first line of defense against unauthorized access.
        </p>
      </div>

      {!gameComplete ? (
        <div className="cyber-card">
          <div className="mb-6">
            <label htmlFor="password" className="block mb-2 font-medium">
              Create your password:
            </label>
            <Input
              id="password"
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="cyber-input bg-cyber-background"
              placeholder="Enter a strong password..."
              autoComplete="off"
            />
          </div>

          {/* Password Safety Percentage */}
          <div className="mb-6 p-4 bg-cyber-background/50 rounded-lg border border-cyber-primary/20">
            <div className="flex justify-between items-center mb-2">
              <span className="text-lg font-bold">Password Safety:</span>
              <span className={cn("text-2xl font-bold", getSafetyColor())}>
                {safetyPercentage}%
              </span>
            </div>
            <div className="text-sm text-cyber-foreground/70">
              This percentage indicates how safe your password is against common attacks
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Password Strength:</span>
              <span 
                className={cn(
                  "text-sm font-bold",
                  strength < 33 ? "text-cyber-danger" : 
                  strength < 67 ? "text-cyber-warning" : 
                  "text-cyber-success"
                )}
              >
                {getStrengthText()}
              </span>
            </div>
            <Progress 
              value={strength} 
              className={cn("h-2 bg-cyber-muted", getStrengthColor())}
            />
          </div>

          <div className="space-y-2 mb-6">
            <RequirementItem
              met={requirements.length}
              text="At least 12 characters"
            />
            <RequirementItem
              met={requirements.uppercase}
              text="At least one uppercase letter"
            />
            <RequirementItem
              met={requirements.lowercase}
              text="At least one lowercase letter"
            />
            <RequirementItem
              met={requirements.number}
              text="At least one number"
            />
            <RequirementItem
              met={requirements.special}
              text="At least one special character"
            />
            <RequirementItem
              met={requirements.noCommon}
              text="No common words or sequences"
            />
          </div>

          {feedback.length > 0 && (
            <div className="p-3 bg-cyber-background/50 rounded-md mb-4 border border-cyber-secondary/30">
              <h3 className="text-sm font-medium mb-2">Suggestions:</h3>
              <ul className="space-y-1 text-sm text-cyber-foreground/80">
                {feedback.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="cyber-card text-center">
          <div className="mb-6 flex flex-col items-center">
            <div className="w-16 h-16 bg-cyber-success/20 rounded-full flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-cyber-success" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Fortress Secured!</h2>
            <p className="text-cyber-foreground/80 mb-4">
              Excellent! You've created a strong password with {safetyPercentage}% safety rating.
            </p>
            <div className="p-4 bg-cyber-background rounded-lg border border-cyber-success/30 mb-4">
              <p className="text-sm font-mono">Your secure password: {password}</p>
              <p className="text-lg font-bold text-cyber-success mt-2">Safety: {safetyPercentage}%</p>
            </div>
          </div>

          <div className="p-4 bg-cyber-muted rounded-md border border-cyber-primary/30 mb-6">
            <h3 className="font-bold mb-2">Password Strength Tips</h3>
            <ul className="text-sm text-left space-y-2">
              <li>• Use a different password for each account</li>
              <li>• Consider using a password manager</li>
              <li>• Change passwords regularly (every 3-6 months)</li>
              <li>• Enable two-factor authentication when available</li>
              <li>• Never share your passwords with others</li>
            </ul>
          </div>

          <div className="space-y-4">
            <Link 
              to="/phishing" 
              className="cyber-btn bg-cyber-primary text-white w-full inline-flex items-center justify-center"
            >
              <Shield className="w-4 h-4 mr-2" />
              Play Phishing Defense
            </Link>
            <Button onClick={resetGame} className="cyber-btn w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Another Password
            </Button>
          </div>
        </div>
      )}
    </Layout>
  );
};

interface RequirementItemProps {
  met: boolean;
  text: string;
}

const RequirementItem = ({ met, text }: RequirementItemProps) => (
  <div className="flex items-center">
    {met ? (
      <Check className="w-4 h-4 text-cyber-success mr-2" />
    ) : (
      <X className="w-4 h-4 text-cyber-danger mr-2" />
    )}
    <span className={cn(met ? "text-cyber-foreground" : "text-cyber-foreground/60")}>
      {text}
    </span>
  </div>
);

const commonPasswords = [
  "password",
  "123456",
  "qwerty",
  "admin",
  "welcome",
  "letmein",
  "monkey",
  "abc123",
  "111111",
  "iloveyou",
  "trustno1",
  "dragon",
  "baseball",
  "football",
  "123123",
  "123abc",
  "qwerty123",
  "1q2w3e",
  "1234qwer",
];

export default PasswordFortress;
