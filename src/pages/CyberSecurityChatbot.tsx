
import { useState, useRef, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, Send, FileSearch } from "lucide-react";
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
      text: "Hello! I'm your Advanced Cyber Security Assistant. I can provide detailed guidance on:\n\n🛡️ Cybersecurity threats and protection\n📧 Phishing and scam identification\n🔒 Password security and best practices\n⚖️ Indian cyber laws and legal remedies\n🔍 Malware analysis and threat detection\n📱 Mobile and device security\n\nI can also analyze suspicious files, domains, IPs, and URLs. How can I help secure your digital world today?",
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
    }, 1500);
  };

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    // Enhanced responses with more detail and actionable advice
    if (input.includes("analyze") || input.includes("check") || input.includes("scan")) {
      if (input.includes("url") || input.includes("link") || input.includes("website")) {
        return "🔍 **URL/Website Analysis**\n\n**How to Check Suspicious URLs:**\n• Use VirusTotal.com for comprehensive scanning\n• Check for HTTPS encryption (secure padlock)\n• Verify domain authenticity and age\n• Look for typos in domain names (typosquatting)\n• Use URL expanders for shortened links\n\n**Red Flags:**\n⚠️ Suspicious TLDs (.tk, .ml, .ga)\n⚠️ Multiple redirects\n⚠️ No contact information\n⚠️ Poor website design or grammar\n\n**Indian Legal Framework:**\nUnder IT Act 2000, Section 66D covers fraudulent websites. Report to cybercrime.gov.in immediately if confirmed malicious.";
      } else if (input.includes("file") || input.includes("attachment")) {
        return "📁 **File Analysis & Malware Detection**\n\n**Safe File Analysis Steps:**\n1. **Never open suspicious files directly**\n2. Upload to VirusTotal.com for multi-engine scanning\n3. Check file extension vs. content type\n4. Verify file source and sender authenticity\n5. Use sandboxed environments for testing\n\n**Common Malware Types:**\n🦠 **Trojans** - Disguised as legitimate software\n🔒 **Ransomware** - Encrypts files for payment\n🕷️ **Spyware** - Steals personal information\n📧 **Email worms** - Spreads via email attachments\n\n**Prevention:**\n• Keep antivirus updated\n• Enable real-time protection\n• Regular system backups\n• Use application whitelisting";
      } else if (input.includes("ip") || input.includes("domain")) {
        return "🌐 **IP/Domain Analysis Guide**\n\n**IP Address Investigation:**\n• Use WhoIs lookups for ownership details\n• Check IP reputation databases\n• Verify geolocation consistency\n• Look for blacklist entries\n\n**Domain Analysis Tools:**\n🔧 **whois.net** - Domain registration info\n🔧 **MXToolbox.com** - DNS and blacklist checking\n🔧 **URLVoid.com** - Multi-engine domain reputation\n🔧 **AbuseIPDB.com** - IP reputation checking\n\n**Suspicious Indicators:**\n⚠️ Recent domain registration\n⚠️ Hidden WhoIs information\n⚠️ Multiple IP changes\n⚠️ Hosting in high-risk countries\n\n**Action Steps:**\nIf confirmed malicious, report to Indian CERT-In (cert-in.org.in) and file complaint on cybercrime.gov.in";
      }
    } else if (input.includes("scam") || input.includes("fraud")) {
      if (input.includes("phone") || input.includes("call")) {
        return "📞 **Phone Scam Protection Guide**\n\n**Common Phone Scams in India:**\n🎭 **Vishing** - Voice phishing for OTPs/PINs\n💳 **KYC Update** - Fake bank verification calls\n🏆 **Lottery/Prize** - Fake winnings requiring fees\n👮 **Authority Impersonation** - Fake police/officials\n\n**Immediate Actions if Scammed:**\n1. **Block the number** immediately\n2. **Don't share any OTPs or PINs**\n3. **Call 1930** (National Cybercrime Helpline)\n4. **Report on cybercrime.gov.in**\n5. **Inform your bank** if financial details shared\n\n**Legal Protection:**\nIT Act 2000, Section 66D (Cheating by personation) provides up to 3 years imprisonment. File FIR at local police station with call records.";
      } else if (input.includes("bank") || input.includes("credit") || input.includes("debit") || input.includes("upi")) {
        return "🏦 **Financial Fraud Emergency Response**\n\n**IMMEDIATE ACTIONS (Within 24 hours):**\n1. **Call your bank's fraud helpline** immediately\n2. **Block cards/accounts** through net banking\n3. **Call 1930** for cybercrime reporting\n4. **File complaint on cybercrime.gov.in**\n5. **Visit nearest police station** for FIR\n\n**RBI Guidelines for Fund Recovery:**\n• **0 liability** if reported before transaction\n• **Limited liability** if reported within 3 days\n• **Full liability** after 7 days (with exceptions)\n\n**Documentation Required:**\n📋 Transaction details and screenshots\n📋 Communication records (SMS/calls)\n📋 Bank statements\n📋 Identity proof\n\n**Legal Framework:**\nIT Act 2000 + Payment Systems Act 2007. Maximum penalty: ₹1 crore fine + 10 years imprisonment.";
      } else if (input.includes("email") || input.includes("phishing")) {
        return "📧 **Phishing Email Defense Strategy**\n\n**Phishing Identification Checklist:**\n✅ **Sender verification** - Check email domain carefully\n✅ **Urgency tactics** - 'Act now' or 'Account suspended'\n✅ **Generic greetings** - 'Dear Customer' instead of name\n✅ **Suspicious links** - Hover to see actual destination\n✅ **Grammar errors** - Poor language/spelling\n\n**Advanced Protection:**\n🛡️ Enable 2FA on all accounts\n🛡️ Use email filters and spam protection\n🛡️ Verify requests via alternate channels\n🛡️ Regular security awareness training\n\n**If Already Clicked:**\n1. **Disconnect from internet**\n2. **Change all passwords**\n3. **Run antivirus scan**\n4. **Monitor accounts for suspicious activity**\n5. **Report to cert-in.org.in**\n\nLegal remedy under IT Act Section 66D - up to 3 years imprisonment + ₹1 lakh fine.";
      }
    } else if (input.includes("law") || input.includes("legal") || input.includes("complaint")) {
      return "⚖️ **Indian Cybercrime Legal Framework**\n\n**Primary Legislation:**\n📜 **Information Technology Act 2000** (Amended 2008)\n📜 **Indian Penal Code 1860** (Relevant sections)\n📜 **Payment and Settlement Systems Act 2007**\n\n**Key IT Act Sections:**\n🔒 **Section 43** - Unauthorized access (Civil remedy)\n🔒 **Section 66** - Computer-related offenses\n🔒 **Section 66A** - Offensive messages (Struck down)\n🔒 **Section 66C** - Identity theft (3 years + fine)\n🔒 **Section 66D** - Cheating by personation\n🔒 **Section 66E** - Privacy violation\n🔒 **Section 66F** - Cyber terrorism (Life imprisonment)\n\n**Filing Complaints:**\n1. **Online:** cybercrime.gov.in\n2. **Phone:** 1930 (24x7 helpline)\n3. **Offline:** Local police station FIR\n4. **Specialized:** Cyber crime cells in major cities\n\n**Required Evidence:**\nScreenshots, transaction records, communication logs, device forensics.";
    } else if (input.includes("protect") || input.includes("secure") || input.includes("safety") || input.includes("password")) {
      return "🔐 **Comprehensive Cybersecurity Protection Guide**\n\n**Password Security Best Practices:**\n🔑 **Length:** Minimum 12 characters\n🔑 **Complexity:** Mix of uppercase, lowercase, numbers, symbols\n🔑 **Uniqueness:** Different passwords for each account\n🔑 **Storage:** Use reputable password managers\n🔑 **Updates:** Change if service breached\n\n**Multi-Factor Authentication (MFA):**\n📱 **SMS OTP** (Basic protection)\n📱 **Authenticator apps** (Google Auth, Authy)\n📱 **Hardware tokens** (Yubikey - highest security)\n\n**Device Security Checklist:**\n✅ Auto-updates enabled\n✅ Firewall activated\n✅ Antivirus with real-time protection\n✅ Regular data backups\n✅ VPN for public WiFi\n✅ Email/web filtering\n✅ USB port controls\n\n**Network Security:**\n🌐 WPA3 encryption on WiFi\n🌐 Regular router firmware updates\n🌐 Guest network for visitors\n🌐 IoT device segregation";
    } else if (input.includes("malware") || input.includes("virus") || input.includes("ransomware")) {
      return "🦠 **Malware Protection & Response Guide**\n\n**Types of Malware:**\n🔴 **Ransomware** - Encrypts files for ransom\n🔴 **Trojans** - Disguised malicious software\n🔴 **Spyware** - Steals personal information\n🔴 **Adware** - Unwanted advertisements\n🔴 **Rootkits** - Hide other malware\n🔴 **Keyloggers** - Record keystrokes\n\n**Prevention Strategy:**\n🛡️ **Endpoint Protection:** Enterprise-grade antivirus\n🛡️ **Behavioral Analysis:** AI-based threat detection\n🛡️ **Email Security:** Advanced threat protection\n🛡️ **Web Filtering:** Block malicious sites\n🛡️ **Application Control:** Whitelist trusted programs\n\n**Incident Response Plan:**\n1. **Isolate** infected systems\n2. **Identify** malware type and impact\n3. **Contain** spread to other systems\n4. **Eradicate** malware completely\n5. **Recover** from clean backups\n6. **Lessons learned** and improve defenses\n\n**Ransomware Specific:**\nNEVER pay ransom. Report to authorities. Restore from backups.";
    } else if (input.includes("mobile") || input.includes("phone") || input.includes("android") || input.includes("ios")) {
      return "📱 **Mobile Device Security Guide**\n\n**Essential Mobile Security:**\n🔒 **Screen Lock:** PIN/Password/Biometric\n🔒 **Auto-lock:** Maximum 2 minutes\n🔒 **App Permissions:** Review regularly\n🔒 **OS Updates:** Install immediately\n🔒 **App Sources:** Official stores only\n\n**Android Specific:**\n🤖 Google Play Protect enabled\n🤖 Developer options disabled\n🤖 Unknown sources blocked\n🤖 USB debugging off\n\n**iOS Specific:**\n🍎 Two-factor authentication on Apple ID\n🍎 Automatic downloads off\n🍎 Location services reviewed\n🍎 Siri suggestions limited\n\n**Public WiFi Safety:**\n📶 Use VPN always\n📶 Forget networks after use\n📶 Disable auto-connect\n📶 Use mobile data for sensitive tasks\n\n**Red Flags:**\n⚠️ Unexpected battery drain\n⚠️ Slow performance\n⚠️ Unknown apps installed\n⚠️ Excessive data usage";
    } else if (input.includes("report") || input.includes("complaint") || input.includes("help")) {
      return "🚨 **Cybercrime Reporting Guide**\n\n**Emergency Contacts:**\n📞 **1930** - National Cybercrime Helpline (24x7)\n📞 **100** - Police emergency\n🌐 **cybercrime.gov.in** - Online complaint portal\n📧 **complaints@cert-in.org.in** - Technical incidents\n\n**Step-by-Step Reporting:**\n1. **Preserve Evidence:** Screenshots, emails, transaction details\n2. **Online Complaint:** Visit cybercrime.gov.in\n3. **Police FIR:** Visit local station with evidence\n4. **Bank Notification:** If financial fraud involved\n5. **Follow-up:** Regular status checks\n\n**Required Information:**\n📋 Date and time of incident\n📋 Nature of cybercrime\n📋 Financial loss (if any)\n📋 Suspect details (if known)\n📋 Supporting documents\n\n**State Cyber Crime Cells:**\n🏛️ Delhi: 011-23490084\n🏛️ Mumbai: 022-22621855\n🏛️ Bangalore: 080-22942225\n🏛️ Chennai: 044-28447063\n\n**Response Timeline:**\nAcknowledgment within 24 hours, investigation 60-90 days.";
    } else if (input.includes("social media") || input.includes("facebook") || input.includes("instagram") || input.includes("whatsapp")) {
      return "📱 **Social Media Security Guide**\n\n**Privacy Settings Checklist:**\n🔐 **Profile Visibility:** Friends only\n🔐 **Posts:** Limited audience\n🔐 **Location:** Disabled\n🔐 **Contact Info:** Hidden\n🔐 **Two-Factor Auth:** Enabled\n\n**WhatsApp Security:**\n💬 Two-step verification ON\n💬 Last seen: Nobody\n💬 Read receipts: Disabled\n💬 Profile photo: Contacts only\n💬 Groups: Contacts only\n\n**Common Social Engineering:**\n🎭 **Romance Scams** - Fake relationships for money\n🎭 **Tech Support** - Fake Microsoft/Google calls\n🎭 **Prize/Lottery** - Fake winnings\n🎭 **Charity Fraud** - Fake donations\n\n**Safe Sharing Practices:**\n❌ Don't share: Full birthdate, address, vacation plans\n✅ Do share: General interests, public achievements\n\n**Red Flags:**\n⚠️ Friend requests from strangers\n⚠️ Too-good-to-be-true offers\n⚠️ Urgent requests for help/money\n⚠️ Links from unknown sources";
    } else if (input.includes("hello") || input.includes("hi") || input.includes("help")) {
      return "👋 **Welcome to Advanced Cyber Security Assistance!**\n\nI'm here to provide comprehensive guidance on:\n\n🛡️ **Threat Analysis:** Files, URLs, IPs, domains\n📧 **Scam Prevention:** Email, phone, social media\n🔐 **Security Best Practices:** Passwords, 2FA, encryption\n⚖️ **Legal Remedies:** Indian cyber laws and reporting\n📱 **Device Protection:** Mobile, computer, IoT security\n🔍 **Incident Response:** What to do when attacked\n\n**Quick Actions:**\n• Type 'analyze [URL/file]' for threat assessment\n• Type 'scam help' for fraud reporting guidance\n• Type 'secure [device type]' for protection tips\n• Type 'legal' for Indian cyber law information\n\n**Emergency:** Call 1930 for immediate cybercrime assistance.\n\nWhat specific security concern can I help you with today?";
    } else {
      return "🤔 **I'd like to help you better!**\n\nYour query seems to be about cybersecurity, but I need more specific information. Here are some ways you can ask:\n\n**For Analysis:**\n• \"Check this URL: [website link]\"\n• \"Analyze this suspicious email\"\n• \"Is this IP address safe: [IP]\"\n\n**For Protection:**\n• \"How to secure my [device/account]\"\n• \"Best practices for [specific situation]\"\n• \"What should I do if [specific threat]\"\n\n**For Reporting:**\n• \"How to report [type of cybercrime]\"\n• \"I've been scammed, what now?\"\n• \"Legal options for [cyber incident]\"\n\n**For Learning:**\n• \"Explain [security concept]\"\n• \"What is [type of attack]\"\n• \"How does [security technology] work\"\n\nCould you please rephrase your question with more specific details? I'm here to provide detailed, actionable cybersecurity guidance!";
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
            Advanced Cyber Security Assistant
          </h1>
          <p className="text-cyber-foreground/70 mt-2">
            Get comprehensive guidance on cyber threats, security measures, legal remedies, and threat analysis
          </p>
        </div>

        {/* Chat messages container */}
        <div className="flex-1 overflow-y-auto bg-cyber-background/30 border border-cyber-primary/20 rounded-lg p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex w-max max-w-[85%] rounded-lg p-4",
                  message.isUser
                    ? "ml-auto bg-cyber-primary/20 border border-cyber-primary/30"
                    : "bg-cyber-muted border border-cyber-secondary/30"
                )}
              >
                <div className="flex flex-col">
                  <span className={message.isUser ? "text-cyber-neon font-semibold" : "text-cyber-primary font-semibold"}>
                    {message.isUser ? localStorage.getItem("username") || "You" : "🛡️ Cyber Security Expert"}
                  </span>
                  <div className={cn(
                    "mt-2 whitespace-pre-line",
                    message.isUser ? "text-cyber-foreground" : "text-cyber-foreground"
                  )}>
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
                  <span className="text-cyber-primary font-semibold">🛡️ Cyber Security Expert</span>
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
        <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <MessageSquare className="h-5 w-5 text-cyber-primary/70" />
            </div>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about threats, security, analysis, or type 'analyze [URL/file]' for threat detection..."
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
