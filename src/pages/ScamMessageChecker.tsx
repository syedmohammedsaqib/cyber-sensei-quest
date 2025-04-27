
import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MessageSquare, Check, X, ChevronRight, RefreshCw } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

interface ScamPattern {
  pattern: string;
  explanation: string;
}

const scamPatterns: ScamPattern[] = [
  {
    pattern: "urgent|immediate action|act now",
    explanation: "Scammers often create false urgency to pressure you into quick decisions."
  },
  {
    pattern: "verify.*account|confirm.*details",
    explanation: "Legitimate companies rarely ask for account verification through messages."
  },
  {
    pattern: "you.*won|lottery|prize|award",
    explanation: "Unexpected prize notifications are common scam tactics."
  },
  {
    pattern: "bitcoin|cryptocurrency|wire transfer",
    explanation: "Requests for specific payment methods, especially cryptocurrency, are often suspicious."
  },
  {
    pattern: "password.*expired|security.*breach",
    explanation: "Legitimate companies don't ask for sensitive information via messages."
  }
];

const ScamMessageChecker = () => {
  const [message, setMessage] = useState("");
  const [analysis, setAnalysis] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [checkedMessage, setCheckedMessage] = useState("");

  const checkMessage = () => {
    if (!message.trim()) {
      toast.error("Please enter a message to check");
      return;
    }

    setIsChecking(true);
    const foundPatterns: string[] = [];
    
    scamPatterns.forEach(({ pattern, explanation }) => {
      if (new RegExp(pattern, 'i').test(message)) {
        foundPatterns.push(explanation);
      }
    });

    setAnalysis(foundPatterns);
    setCheckedMessage(message);
    setIsChecking(false);

    if (foundPatterns.length === 0) {
      toast.success("No obvious scam patterns detected. But always stay vigilant!");
    }
  };

  const resetCheck = () => {
    setMessage("");
    setAnalysis([]);
    setCheckedMessage("");
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <MessageSquare className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">Scam Message Checker</h1>
      </div>

      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Paste a suspicious message to check for common scam patterns. Remember: This is just a basic check - always use your judgment!
        </p>
      </div>

      <div className="cyber-card mb-6">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Paste the suspicious message here..."
          className="w-full h-32 p-3 bg-cyber-background border border-cyber-primary/30 rounded-md focus:outline-none focus:border-cyber-primary resize-none"
        />
        
        <div className="mt-4 space-x-4 flex">
          <Button 
            onClick={checkMessage} 
            className="flex-1"
            disabled={isChecking || !message.trim()}
          >
            Check Message
            <ChevronRight className="ml-2 w-4 h-4" />
          </Button>
          <Button 
            variant="outline" 
            onClick={resetCheck}
            disabled={!message && analysis.length === 0}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      {checkedMessage && (
        <div className="cyber-card mb-6">
          <h2 className="text-xl font-bold mb-4">Message Analyzed</h2>
          <div className="p-4 bg-cyber-background rounded-md border border-cyber-primary/20">
            <p className="text-cyber-foreground/90 whitespace-pre-wrap">{checkedMessage}</p>
          </div>
        </div>
      )}

      {analysis.length > 0 && (
        <div className="cyber-card">
          <h2 className="text-xl font-bold mb-4">Analysis Results</h2>
          <div className="space-y-3">
            {analysis.map((warning, index) => (
              <div key={index} className="flex items-start p-3 bg-cyber-background rounded-md border border-cyber-danger/30">
                <X className="w-5 h-5 text-cyber-danger mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-cyber-foreground/90">{warning}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ScamMessageChecker;
