
import { useState, useRef, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Shield, Send, Upload, AlertTriangle, Phone, FileText, MessageSquare, Clock, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
  urgency?: 'low' | 'medium' | 'high' | 'critical';
  category?: string;
}

interface IncidentAnalysis {
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  immediateActions: string[];
  legalOptions: string[];
  reportingChannels: string[];
}

const CyberSecurityAssistant = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "🛡️ **Cybersecurity Emergency Assistant**\n\nI'm here to help you with any cybersecurity incident you're facing. I can assist with:\n\n🚨 **Emergency Response:** Immediate actions for ongoing attacks\n📧 **Fraud Analysis:** UPI fraud, phishing, banking scams\n⚖️ **Legal Guidance:** Indian cyber laws (IT Act 2000, IPC)\n📱 **Account Security:** Hacked social media, email accounts\n📞 **Scam Prevention:** Call/SMS/WhatsApp scams\n🔍 **Evidence Collection:** How to preserve digital evidence\n\n**For emergencies, call 1930 immediately!**\n\nDescribe your situation and I'll provide step-by-step guidance.",
      isUser: false,
      timestamp: new Date(),
      urgency: 'medium'
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [incidentType, setIncidentType] = useState("");
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const analyzeIncident = (userInput: string): IncidentAnalysis => {
    const input = userInput.toLowerCase();
    
    // Critical incidents requiring immediate action
    if (input.includes("ongoing") || input.includes("happening now") || input.includes("currently")) {
      return {
        severity: 'critical',
        category: 'Active Incident',
        immediateActions: ['Call 1930 immediately', 'Disconnect from internet', 'Do not transfer any money'],
        legalOptions: ['File immediate police complaint', 'Report to cybercrime.gov.in'],
        reportingChannels: ['1930 National Helpline', 'Local Police Station', 'cybercrime.gov.in']
      };
    }

    // UPI/Banking fraud
    if (input.includes("upi") || input.includes("bank") || input.includes("payment") || input.includes("transaction")) {
      return {
        severity: 'high',
        category: 'Financial Fraud',
        immediateActions: ['Block cards/accounts', 'Call bank fraud helpline', 'File police complaint'],
        legalOptions: ['IT Act Section 66D', 'IPC Section 420 (Cheating)', 'Payment Systems Act'],
        reportingChannels: ['Bank Fraud Helpline', '1930', 'cybercrime.gov.in']
      };
    }

    // Phishing/Email scams
    if (input.includes("phishing") || input.includes("email") || input.includes("fake link")) {
      return {
        severity: 'medium',
        category: 'Phishing Attack',
        immediateActions: ['Do not click links', 'Change passwords', 'Enable 2FA'],
        legalOptions: ['IT Act Section 66D (Cheating by personation)'],
        reportingChannels: ['cert-in.org.in', 'cybercrime.gov.in']
      };
    }

    // Social media hacking
    if (input.includes("hacked") && (input.includes("facebook") || input.includes("instagram") || input.includes("whatsapp"))) {
      return {
        severity: 'high',
        category: 'Account Compromise',
        immediateActions: ['Change passwords immediately', 'Enable 2FA', 'Check login activity'],
        legalOptions: ['IT Act Section 43 (Unauthorized access)', 'Section 66 (Computer offenses)'],
        reportingChannels: ['Platform support', 'cybercrime.gov.in']
      };
    }

    // General classification
    return {
      severity: 'medium',
      category: 'General Cybersecurity',
      immediateActions: ['Preserve evidence', 'Document incident', 'Secure accounts'],
      legalOptions: ['IT Act 2000', 'Relevant IPC sections'],
      reportingChannels: ['cybercrime.gov.in', '1930']
    };
  };

  const generateResponse = (userInput: string, analysis: IncidentAnalysis): string => {
    const input = userInput.toLowerCase();
    
    // Emergency response for active incidents
    if (analysis.severity === 'critical') {
      return `🚨 **EMERGENCY RESPONSE ACTIVATED**\n\n⚡ **IMMEDIATE ACTIONS (Do this NOW):**\n1. **CALL 1930** - National Cybercrime Helpline\n2. **STOP** all transactions/payments\n3. **DISCONNECT** from internet if computer infected\n4. **DO NOT** provide any OTPs or passwords\n\n📞 **Emergency Contacts:**\n• **1930** - Cyber Crime Helpline (24x7)\n• **100** - Police Emergency\n• Your bank's fraud helpline\n\n🛡️ **Next Steps:**\nOnce immediate danger is addressed, I can guide you through:\n• Legal complaint filing\n• Evidence preservation\n• Account recovery\n• Prevention measures\n\n**Your safety is priority. Take immediate action, then return for detailed guidance.**`;
    }

    // UPI/Banking fraud detailed response
    if (analysis.category === 'Financial Fraud') {
      return `💳 **FINANCIAL FRAUD EMERGENCY PROTOCOL**\n\n⚡ **IMMEDIATE ACTIONS (Within 24 hours):**\n1. **Call your bank** fraud helpline immediately\n2. **Block all cards** through net banking/app\n3. **File FIR** at nearest police station\n4. **Report online** at cybercrime.gov.in\n5. **Call 1930** for cybercrime support\n\n📋 **RBI Guidelines - Your Rights:**\n• **Zero liability** if reported before unauthorized transaction\n• **Limited liability** (₹5,000-₹25,000) if reported within 3 days\n• **Full liability** only if reported after 7 days (with exceptions)\n\n⚖️ **Legal Framework:**\n• **IT Act Section 66D** - Cheating by impersonation (3 years + ₹1 lakh fine)\n• **IPC Section 420** - Cheating (7 years imprisonment)\n• **Payment Systems Act 2007** - Unauthorized payments\n\n📞 **Key Helplines:**\n• **Bank Fraud:** Check your bank's dedicated number\n• **1930:** National Cybercrime Helpline\n• **155260:** For blocking SIM (all networks)\n\n📝 **Required Documentation:**\n• Transaction screenshots/SMS\n• Bank statements\n• Communication records\n• Identity proof\n\n**Would you like specific guidance for your bank or payment method?**`;
    }

    // Phishing response
    if (analysis.category === 'Phishing Attack') {
      return `🎣 **PHISHING ATTACK RESPONSE GUIDE**\n\n✅ **Immediate Security Actions:**\n1. **DO NOT** click any suspicious links\n2. **Change passwords** for all important accounts\n3. **Enable 2FA** on email, banking, social media\n4. **Check login activity** on all accounts\n5. **Run antivirus scan** if clicked links\n\n🔍 **Identify Phishing Signs:**\n• Generic greetings ("Dear Customer")\n• Urgent language ("Act now!", "Account will be closed")\n• Suspicious sender domains\n• Poor grammar/spelling\n• Requests for personal information\n\n⚖️ **Legal Protection:**\n• **IT Act Section 66D** - Cheating by personation (3 years imprisonment)\n• **Section 66C** - Identity theft (3 years + fine)\n\n📧 **If You Already Clicked/Shared Info:**\n1. **Immediately change** all passwords\n2. **Contact banks** if financial info shared\n3. **Monitor accounts** for suspicious activity\n4. **File complaint** at cybercrime.gov.in\n5. **Report to CERT-In** at complaints@cert-in.org.in\n\n🛡️ **Prevention Tips:**\n• Verify sender through alternate channels\n• Hover over links to see real destination\n• Use official apps/websites for banking\n• Keep software updated\n\n**Need help with specific account recovery or reporting?**`;
    }

    // Account compromise response
    if (analysis.category === 'Account Compromise') {
      return `🔓 **ACCOUNT COMPROMISE RECOVERY PROTOCOL**\n\n🚨 **IMMEDIATE RECOVERY STEPS:**\n1. **Change password** immediately from secure device\n2. **Enable 2FA** if not already active\n3. **Check login activity** and log out all sessions\n4. **Review recent posts/messages** for unauthorized activity\n5. **Check email** for password reset notifications\n\n📱 **Platform-Specific Actions:**\n**Facebook/Instagram:**\n• Go to Settings → Security → Where You're Logged In\n• Report compromised account through Help Center\n• Check for unauthorized apps in Settings\n\n**WhatsApp:**\n• Enable two-step verification\n• Check Web/Desktop sessions\n• Inform contacts about potential fake messages\n\n**Email (Gmail/Yahoo):**\n• Check forwarding settings\n• Review sent items for spam\n• Check app passwords and revoke unknown access\n\n⚖️ **Legal Options:**\n• **IT Act Section 43** - Unauthorized access (Civil remedy)\n• **Section 66** - Computer-related offenses (3 years + fine)\n• **Section 66E** - Privacy violation (3 years + ₹2 lakh fine)\n\n📞 **Reporting Channels:**\n• **cybercrime.gov.in** - Online complaint\n• **1930** - Cybercrime helpline\n• Platform's official support\n\n🔍 **Evidence Collection:**\n• Screenshot unauthorized posts/messages\n• Document timeline of compromise\n• Save notification emails\n• Record financial losses (if any)\n\n**Which specific platform was compromised? I can provide detailed recovery steps.**`;
    }

    // General cybersecurity guidance
    return `🛡️ **CYBERSECURITY INCIDENT ANALYSIS**\n\n📊 **Your Incident Assessment:**\n• **Category:** ${analysis.category}\n• **Severity:** ${analysis.severity.toUpperCase()}\n• **Recommended Action:** ${analysis.severity === 'high' ? 'Immediate response required' : 'Secure and document'}\n\n⚡ **Immediate Actions:**\n${analysis.immediateActions.map((action, i) => `${i + 1}. ${action}`).join('\n')}\n\n⚖️ **Legal Framework:**\n${analysis.legalOptions.map(option => `• ${option}`).join('\n')}\n\n📞 **Where to Report:**\n${analysis.reportingChannels.map(channel => `• ${channel}`).join('\n')}\n\n📋 **Next Steps:**\n1. **Secure** your immediate environment\n2. **Document** all evidence (screenshots, messages)\n3. **Report** through appropriate channels\n4. **Monitor** accounts for further suspicious activity\n\n💡 **Need More Help?**\nDescribe your specific situation in detail:\n• What exactly happened?\n• When did it occur?\n• What information was compromised?\n• Have you taken any actions already?\n\n**I can provide step-by-step guidance tailored to your exact situation.**`;
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      isUser: true,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Analyze the incident
    const analysis = analyzeIncident(input);
    
    setTimeout(() => {
      const botResponse = generateResponse(input, analysis);
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        isUser: false,
        timestamp: new Date(),
        urgency: analysis.severity as any,
        category: analysis.category
      };
      
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);

      // Show urgent notifications
      if (analysis.severity === 'critical') {
        toast.error("CRITICAL INCIDENT - Call 1930 immediately!", {
          duration: 10000,
        });
      } else if (analysis.severity === 'high') {
        toast.warning("High priority incident - Take immediate action", {
          duration: 5000,
        });
      }
    }, 1000);
  };

  const getUrgencyColor = (urgency?: string) => {
    switch (urgency) {
      case 'critical': return 'border-red-500 bg-red-50/10';
      case 'high': return 'border-orange-500 bg-orange-50/10';
      case 'medium': return 'border-yellow-500 bg-yellow-50/10';
      default: return 'border-cyber-primary/30 bg-cyber-muted';
    }
  };

  const getUrgencyIcon = (urgency?: string) => {
    switch (urgency) {
      case 'critical': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high': return <XCircle className="h-4 w-4 text-orange-500" />;
      case 'medium': return <Clock className="h-4 w-4 text-yellow-500" />;
      default: return <CheckCircle className="h-4 w-4 text-cyber-primary" />;
    }
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const quickActions = [
    { text: "UPI fraud happened", icon: <Phone className="h-4 w-4" /> },
    { text: "Received phishing email", icon: <MessageSquare className="h-4 w-4" /> },
    { text: "Account was hacked", icon: <Shield className="h-4 w-4" /> },
    { text: "Got scam call", icon: <AlertTriangle className="h-4 w-4" /> }
  ];

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-10rem)]">
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-cyber-primary flex items-center">
            <Shield className="w-8 h-8 text-red-500 mr-3" />
            Cybersecurity Emergency Assistant
          </h1>
          <p className="text-cyber-foreground/70 mt-2">
            Real-time help for cybercrime, fraud, scams, and digital threats. Get immediate guidance based on Indian cyber laws.
          </p>
          
          {/* Emergency notice */}
          <div className="mt-4 p-3 bg-red-900/20 border border-red-500/30 rounded-lg">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
              <span className="text-red-400 font-semibold">Emergency: Call 1930 for immediate cybercrime assistance</span>
            </div>
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="mb-4">
          <p className="text-sm text-cyber-foreground/60 mb-2">Quick incident types:</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => setInput(action.text)}
                className="text-xs border-cyber-primary/30 hover:border-cyber-primary"
              >
                {action.icon}
                <span className="ml-1">{action.text}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Chat messages container */}
        <div className="flex-1 overflow-y-auto bg-cyber-background/30 border border-cyber-primary/20 rounded-lg p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex w-max max-w-[90%] rounded-lg p-4 border",
                  message.isUser
                    ? "ml-auto bg-cyber-primary/20 border-cyber-primary/30"
                    : cn("bg-cyber-muted", getUrgencyColor(message.urgency))
                )}
              >
                <div className="flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <span className={cn(
                      "font-semibold flex items-center",
                      message.isUser ? "text-cyber-neon" : "text-cyber-primary"
                    )}>
                      {message.isUser ? (
                        <>
                          <FileText className="h-4 w-4 mr-1" />
                          {localStorage.getItem("username") || "You"}
                        </>
                      ) : (
                        <>
                          <Shield className="h-4 w-4 mr-1" />
                          Cyber Expert
                          {message.urgency && (
                            <span className="ml-2">
                              {getUrgencyIcon(message.urgency)}
                            </span>
                          )}
                        </>
                      )}
                    </span>
                    {message.category && (
                      <span className="text-xs px-2 py-1 rounded bg-cyber-primary/20 text-cyber-primary">
                        {message.category}
                      </span>
                    )}
                  </div>
                  <div className="whitespace-pre-line text-cyber-foreground">
                    {message.text}
                  </div>
                  <span className="text-cyber-foreground/50 text-xs mt-3 self-end">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex w-max max-w-[80%] rounded-lg p-4 bg-cyber-muted border border-cyber-secondary/30">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-cyber-primary" />
                  <span className="text-cyber-primary font-semibold">Analyzing incident...</span>
                  <div className="flex items-center space-x-1 ml-2">
                    <div className="w-2 h-2 rounded-full bg-cyber-primary animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-cyber-primary animate-pulse delay-150"></div>
                    <div className="w-2 h-2 rounded-full bg-cyber-primary animate-pulse delay-300"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={endOfMessagesRef} />
          </div>
        </div>

        {/* Input area */}
        <form onSubmit={handleSendMessage} className="mt-4 space-y-2">
          <div className="relative">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your cybersecurity incident in detail... (What happened? When? What information was involved?)"
              className="min-h-[60px] pl-10 bg-cyber-background border-cyber-primary/30 focus:border-cyber-primary resize-none"
              disabled={isLoading}
            />
            <MessageSquare className="absolute top-3 left-3 h-5 w-5 text-cyber-primary/70" />
          </div>
          <div className="flex gap-2">
            <Button 
              type="submit" 
              className="flex-1 bg-red-600 hover:bg-red-700 text-white" 
              disabled={!input.trim() || isLoading}
            >
              <Send className="h-4 w-4 mr-2" />
              Get Emergency Help
            </Button>
            <Button 
              type="button" 
              variant="outline"
              className="border-cyber-primary/30"
              onClick={() => window.open('tel:1930')}
            >
              <Phone className="h-4 w-4 mr-1" />
              Call 1930
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default CyberSecurityAssistant;
