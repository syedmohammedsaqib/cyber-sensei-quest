
import { useState, useRef, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const CyberSecurityChatbot = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your Cyber Security Assistant. I can help you with information about cyber scams, security precautions, and Indian cyber laws. How can I assist you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      isUser: true,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate bot thinking
    setTimeout(() => {
      const botResponse = generateBotResponse(input);
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          text: botResponse,
          isUser: false,
          timestamp: new Date(),
        },
      ]);
      setIsLoading(false);
    }, 1000);
  };

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    // Handle different types of queries
    if (input.includes("scam") || input.includes("fraud")) {
      if (input.includes("phone") || input.includes("call")) {
        return "If you've received a suspicious call, it may be a scam. In India, you can report phone scams to the National Cyber Crime Reporting Portal (cybercrime.gov.in) or call the cybercrime helpline at 1930. Keep a record of the phone number and conversation details to assist in the investigation.";
      } else if (input.includes("bank") || input.includes("credit") || input.includes("debit") || input.includes("upi")) {
        return "For financial fraud in India, immediately contact your bank to freeze transactions. File an FIR at your local police station and report it on the National Cyber Crime Reporting Portal. Under the Information Technology Act, 2000 (as amended in 2008), financial fraud is punishable with imprisonment for up to 3 years and a fine. The sooner you report, the better chance of recovering your money.";
      } else if (input.includes("email") || input.includes("phishing")) {
        return "If you've encountered a phishing email, don't click any links or download attachments. Report it to cert-in.org.in (Indian Computer Emergency Response Team) and the National Cyber Crime Reporting Portal. Under Section 66D of the IT Act, phishing is punishable with imprisonment up to 3 years and a fine up to ₹1 lakh.";
      } else {
        return "To report any cybercrime in India, visit the National Cyber Crime Reporting Portal (cybercrime.gov.in) or call the cybercrime helpline at 1930. You can also file an FIR at your local police station. The Information Technology Act, 2000 (amended in 2008) covers most cybercrimes in India.";
      }
    } else if (input.includes("law") || input.includes("legal")) {
      return "India's primary legislation for cybersecurity is the Information Technology Act, 2000 (amended in 2008). Key sections include: Section 43 (unauthorized access penalties), Section 66 (computer-related offenses), Section 66C (identity theft), Section 66D (cheating by personation), Section 66E (privacy violation), and Section 66F (cyber terrorism). For specific legal advice, consult a lawyer specializing in cyber law.";
    } else if (input.includes("protect") || input.includes("secure") || input.includes("safety") || input.includes("password")) {
      return "To protect yourself online: 1) Use strong, unique passwords and a password manager, 2) Enable two-factor authentication, 3) Keep software updated, 4) Be cautious with emails and links, 5) Use secure networks, 6) Backup your data regularly, 7) Monitor your accounts for suspicious activity, and 8) Use antivirus and anti-malware software. For specific concerns, please provide more details.";
    } else if (input.includes("help") || input.includes("hello") || input.includes("hi")) {
      return "Hello! I can help you with information about cyber scams, security precautions, and Indian cyber laws. You can ask me about specific types of scams, how to protect yourself online, or what legal recourse you have if you've been a victim of cybercrime in India.";
    } else if (input.includes("report") || input.includes("police") || input.includes("complaint")) {
      return "To report a cybercrime in India: 1) Call the National Cybercrime Helpline at 1930, 2) File a report on cybercrime.gov.in, 3) Visit your local police station to file an FIR, 4) For financial fraud, also contact your bank immediately. Keep all evidence including screenshots, emails, transaction details, etc. The sooner you report, the better the chances of resolution.";
    } else if (input.includes("money") || input.includes("lost") || input.includes("stolen")) {
      return "If you've lost money to a cyber scam in India: 1) Contact your bank immediately to try to stop the transaction, 2) Call the Cybercrime Helpline at 1930 (this is time-sensitive!), 3) File a complaint on cybercrime.gov.in, 4) Visit your local police station to file an FIR. According to RBI guidelines, reporting within 24-72 hours may increase your chances of recovering funds.";
    } else {
      return "I'm not sure I understand your query. Could you please provide more details about your cybersecurity concern? I can help with information about scams, security precautions, or Indian cyber laws.";
    }
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-10rem)]">
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon via-cyber-primary to-cyber-accent">
            Cyber Security Chatbot
          </h1>
          <p className="text-cyber-foreground/70 mt-2">
            Get advice on cyber security issues, scams, legal remedies, and protection measures
          </p>
        </div>

        {/* Chat messages container */}
        <div className="flex-1 overflow-y-auto bg-cyber-background/30 border border-cyber-primary/20 rounded-lg p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex w-max max-w-[80%] rounded-lg p-4",
                  message.isUser
                    ? "ml-auto bg-cyber-primary/20 border border-cyber-primary/30"
                    : "bg-cyber-muted border border-cyber-secondary/30"
                )}
              >
                <div className="flex flex-col">
                  <span className={message.isUser ? "text-cyber-neon" : "text-cyber-primary"}>
                    {message.isUser ? localStorage.getItem("username") || "You" : "Cyber Sensei"}
                  </span>
                  <p className="text-cyber-foreground mt-1">{message.text}</p>
                  <span className="text-cyber-foreground/50 text-xs mt-2 self-end">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex w-max max-w-[80%] rounded-lg p-4 bg-cyber-muted border border-cyber-secondary/30">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-cyber-primary animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-cyber-primary animate-pulse delay-150"></div>
                  <div className="w-2 h-2 rounded-full bg-cyber-primary animate-pulse delay-300"></div>
                </div>
              </div>
            )}
            <div ref={endOfMessagesRef} />
          </div>
        </div>

        {/* Input area */}
        <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <MessageSquare className="h-5 w-5 text-cyber-primary/70" />
            </div>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your query about cyber security..."
              className="pl-10 bg-cyber-background border-cyber-primary/30 focus:border-cyber-primary"
              disabled={isLoading}
            />
          </div>
          <Button 
            type="submit" 
            className="cyber-btn" 
            disabled={!input.trim() || isLoading}
          >
            <Send className="h-4 w-4" />
            <span className="ml-1">Send</span>
          </Button>
        </form>
      </div>
    </Layout>
  );
};

export default CyberSecurityChatbot;
