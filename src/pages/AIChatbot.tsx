
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import ChatContainer from "@/components/ChatContainer";
import ChatInput from "@/components/ChatInput";
import { Shield } from "lucide-react";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const AIChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "🛡️ Hello! I'm CyberAssistBot, your cybercrime support assistant.\n\nI'm here to help you if you've been a victim or witness of cybercrime. I can:\n\n🔍 Identify the type of cybercrime\n📋 Guide you through reporting steps\n⚖️ Explain your legal rights\n🏛️ Help you file complaints\n📝 Draft FIRs or emails\n🔒 Provide recovery guidance\n\nPlease describe what happened to you in detail. Don't worry - this is a safe space and I'm here to help you through this difficult time.",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  
  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    setUsername(storedUsername);
  }, []);

  const handleSendMessage = (inputText: string) => {
    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate bot thinking and response
    setTimeout(() => {
      const botResponse = generateCyberAssistResponse(inputText);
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
    }, 2000);
  };

  const generateCyberAssistResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    // Financial fraud detection
    if (input.includes("upi") || input.includes("money") || input.includes("bank") || 
        input.includes("credit card") || input.includes("payment") || input.includes("transaction") ||
        input.includes("investment") || input.includes("fraud") || input.includes("scam")) {
      return `🚨 **FINANCIAL FRAUD DETECTED**\n\nI understand this is very distressing. Let's take immediate action:\n\n**IMMEDIATE STEPS:**\n1. 🚫 Block your cards immediately - Call bank helpline\n2. 📱 Change all banking passwords/PINs\n3. 💳 Check all account statements\n4. 📞 Call 1930 (Cyber Crime Helpline)\n\n**EVIDENCE COLLECTION:**\n📸 Screenshot all transactions\n💬 Save SMS/email communications\n🔗 Note down fraudulent website URLs\n📋 Keep transaction IDs/reference numbers\n\n**REPORTING:**\n• File complaint at: https://cybercrime.gov.in\n• Contact your bank's fraud department\n• Visit nearest Cyber Police Station\n• For UPI fraud: Contact NPCI\n\n**LEGAL SECTIONS:**\n• IPC Section 420 (Cheating)\n• IT Act Section 66C (Identity theft)\n• IT Act Section 66D (Cheating by personation)\n\nWould you like me to help draft a complaint or provide more specific guidance?`;
    }
    
    // Social media/identity theft
    if (input.includes("hacked") || input.includes("account") || input.includes("instagram") || 
        input.includes("facebook") || input.includes("social media") || input.includes("impersonation")) {
      return `🔐 **ACCOUNT HACKING/IDENTITY THEFT**\n\nDon't panic! Let's secure your accounts:\n\n**IMMEDIATE STEPS:**\n1. 🔄 Try to regain access through official recovery\n2. 🚫 Change passwords on all other accounts\n3. 👥 Alert friends/family about the hack\n4. 📧 Check if other emails are compromised\n\n**EVIDENCE COLLECTION:**\n📱 Screenshots of fake profiles/posts\n💬 Messages from hackers\n📧 Suspicious login alerts\n🔗 URLs of fake accounts\n\n**REPORTING:**\n• Report to platform (Facebook/Instagram/Twitter)\n• File cybercrime complaint: https://cybercrime.gov.in\n• Contact local Cyber Police\n\n**LEGAL SECTIONS:**\n• IT Act Section 66C (Identity theft)\n• IT Act Section 66D (Cheating by personation)\n• IPC Section 419 (Cheating by impersonation)\n\nShall I help you draft a complaint or guide you through account recovery?`;
    }
    
    // Cyberbullying/harassment
    if (input.includes("harassment") || input.includes("bullying") || input.includes("threat") || 
        input.includes("blackmail") || input.includes("stalking") || input.includes("abuse")) {
      return `⚠️ **CYBERBULLYING/HARASSMENT**\n\nI'm sorry you're going through this. Your safety matters:\n\n**IMMEDIATE STEPS:**\n1. 🚫 Block the perpetrator on all platforms\n2. 🔒 Make your profiles private\n3. 📱 Don't respond to threats\n4. 👥 Inform trusted friends/family\n\n**EVIDENCE COLLECTION:**\n📸 Screenshot ALL messages/posts\n💬 Save voice messages/calls\n📧 Keep email evidence\n📝 Maintain a detailed log with dates/times\n\n**REPORTING:**\n• Emergency: Call 100 or 112\n• Online complaint: https://cybercrime.gov.in\n• Women's helpline: 181\n• Cyber Police Station\n\n**LEGAL SECTIONS:**\n• IPC Section 506 (Criminal intimidation)\n• IT Act Section 67 (Obscene content)\n• IPC Section 354D (Stalking)\n\n**IMPORTANT:** If you feel physically unsafe, contact police immediately!\n\nWould you like help drafting a complaint or need more specific guidance?`;
    }
    
    // Sextortion/revenge porn
    if (input.includes("sextortion") || input.includes("intimate") || input.includes("nude") || 
        input.includes("revenge porn") || input.includes("blackmail")) {
      return `🚨 **SEXTORTION/REVENGE PORN**\n\nThis is a serious crime. You're not alone:\n\n**IMMEDIATE STEPS:**\n1. 🚫 DO NOT send money or comply\n2. 📱 Block all contact with perpetrator\n3. 🔒 Secure all your accounts\n4. 👥 Tell someone you trust\n\n**EVIDENCE COLLECTION:**\n📸 Screenshot threats/demands\n💬 Save all communications\n📧 Keep email/message evidence\n📝 Document everything with timestamps\n\n**REPORTING:**\n• URGENT: File FIR immediately\n• Online: https://cybercrime.gov.in\n• Women's helpline: 181\n• Call 1930 (Cyber Crime Helpline)\n\n**LEGAL SECTIONS:**\n• IT Act Section 67A (Sexually explicit content)\n• IPC Section 354C (Voyeurism)\n• IPC Section 384 (Extortion)\n• IPC Section 506 (Criminal intimidation)\n\n**COUNSELING SUPPORT:**\n• POCSO e-box for minors\n• Cyber Crime Victim Compensation\n\nThis is NOT your fault. Would you like help filing a complaint?`;
    }
    
    // OTP/SIM swap fraud
    if (input.includes("otp") || input.includes("sim") || input.includes("verification code") || 
        input.includes("authentication")) {
      return `📱 **OTP/SIM SWAP FRAUD**\n\nQuick action needed to prevent further damage:\n\n**IMMEDIATE STEPS:**\n1. 📞 Contact telecom provider immediately\n2. 🚫 Block SIM if swapped\n3. 🔄 Change all account passwords\n4. 💳 Monitor bank accounts closely\n\n**EVIDENCE COLLECTION:**\n📸 Screenshot OTP messages\n📞 Call logs of suspicious calls\n💬 SMS from fraudsters\n📋 Telecom correspondence\n\n**REPORTING:**\n• Telecom company fraud department\n• File complaint: https://cybercrime.gov.in\n• Banking fraud if money involved\n• Local Cyber Police\n\n**LEGAL SECTIONS:**\n• IT Act Section 66D (Cheating by personation)\n• IPC Section 420 (Cheating)\n• Indian Telegraph Act violation\n\nDid someone ask you to share OTP? Never share OTPs with anyone!\n\nNeed help with next steps?`;
    }
    
    // Job fraud
    if (input.includes("job") || input.includes("interview") || input.includes("employment") || 
        input.includes("fake company") || input.includes("recruitment")) {
      return `💼 **JOB/RECRUITMENT FRAUD**\n\nMany fall for these scams. Let's get you help:\n\n**IMMEDIATE STEPS:**\n1. 🚫 Stop all payments immediately\n2. 🔍 Research company legitimacy\n3. 📧 Don't share more documents\n4. 💳 Monitor bank accounts\n\n**EVIDENCE COLLECTION:**\n📧 Email communications\n🌐 Fake website screenshots\n📱 WhatsApp/call records\n💸 Payment receipts\n📋 Job offer letters\n\n**REPORTING:**\n• Labour Department\n• Company Affairs Ministry\n• File complaint: https://cybercrime.gov.in\n• Consumer forum if applicable\n\n**LEGAL SECTIONS:**\n• IPC Section 420 (Cheating)\n• IPC Section 406 (Breach of trust)\n• Companies Act violations\n\n**RECOVERY:**\n• Contact your bank for chargebacks\n• Report to payment gateway\n\nRemember: Legitimate companies never ask for money upfront!\n\nShall I help draft a complaint?`;
    }
    
    // General greeting/help
    if (input.includes("hello") || input.includes("hi") || input.includes("help") || 
        input.includes("start") || input.includes("guidance")) {
      return `Hello! I'm here to help you through any cybercrime situation.\n\n**Please tell me:**\n• What exactly happened?\n• When did it occur?\n• What type of device/platform was involved?\n• Have you lost any money?\n• Have you filed any complaint yet?\n\n**Common cybercrimes I help with:**\n💰 Financial fraud (UPI/banking scams)\n🔐 Account hacking\n📱 Social media abuse\n⚠️ Cyberbullying/harassment\n📧 Phishing emails\n👔 Job fraud\n🔒 Ransomware\n📷 Sextortion\n\nDon't worry - we'll work through this together step by step.`;
    }
    
    // Complaint drafting help
    if (input.includes("complaint") || input.includes("fir") || input.includes("draft") || 
        input.includes("template") || input.includes("report")) {
      return `📝 **COMPLAINT DRAFTING ASSISTANCE**\n\nI'll help you draft a proper complaint. A good complaint should include:\n\n**ESSENTIAL DETAILS:**\n• Your complete details (name, address, phone)\n• Detailed incident description\n• Timeline of events\n• Financial loss amount (if any)\n• Suspect details (if known)\n• Evidence list\n\n**COMPLAINT STRUCTURE:**\n1. **Subject:** Brief description of crime\n2. **Facts:** Chronological incident details\n3. **Evidence:** List all supporting documents\n4. **Loss:** Financial/other damages\n5. **Request:** Action sought from authorities\n6. **Legal sections:** Mention relevant IPC/IT Act sections\n\n**WHERE TO FILE:**\n• https://cybercrime.gov.in (online)\n• Local Police Station\n• Cyber Police Station\n• Economic Offences Wing (for financial crimes)\n\nWould you like me to help you draft a specific complaint? Please share more details about your case.`;
    }
    
    // Legal information
    if (input.includes("legal") || input.includes("law") || input.includes("rights") || 
        input.includes("sections") || input.includes("ipc")) {
      return `⚖️ **YOUR LEGAL RIGHTS & RELEVANT LAWS**\n\n**KEY CYBERCRIME LAWS:**\n• **IT Act 2000** - Primary cybercrime law\n• **IPC 1860** - Traditional criminal provisions\n• **Digital Personal Data Protection Act 2023**\n\n**IMPORTANT SECTIONS:**\n📧 **Phishing:** IT Act 66D + IPC 420\n💰 **Financial fraud:** IT Act 66C + IPC 420\n🔐 **Hacking:** IT Act 66 + IPC 379\n👤 **Identity theft:** IT Act 66C\n📱 **Cyberbullying:** IT Act 67 + IPC 506\n🔞 **Obscene content:** IT Act 67A\n\n**YOUR RIGHTS:**\n• Right to file complaint (free)\n• Right to copy of FIR\n• Right to investigation updates\n• Right to legal aid\n• Right to victim compensation\n• Right to privacy protection\n\n**VICTIM COMPENSATION:**\n• Available under Victim Compensation Scheme\n• Apply through District Legal Services Authority\n\n**FREE LEGAL AID:**\n• District Legal Services Authority\n• State Legal Services Authority\n• Cyber Crime Victim Helpline: 155260\n\nNeed specific legal guidance for your case?`;
    }
    
    // Recovery guidance
    if (input.includes("recover") || input.includes("get back") || input.includes("refund") || 
        input.includes("money back")) {
      return `💰 **RECOVERY GUIDANCE**\n\nHere's how to maximize chances of recovery:\n\n**IMMEDIATE ACTIONS:**\n1. 🏃‍♂️ **Speed is crucial** - Report within 24 hours\n2. 📞 Call bank fraud helpline immediately\n3. 🚫 Request transaction freezing\n4. 📋 File cybercrime complaint\n\n**RECOVERY METHODS:**\n💳 **Bank disputes:** Chargeback for card transactions\n📱 **UPI:** Raise dispute in app + contact NPCI\n🏛️ **Legal route:** Through police investigation\n👨‍💼 **Cyber insurance:** If you have coverage\n\n**REQUIRED DOCUMENTS:**\n• Bank statements\n• Transaction screenshots\n• Communication evidence\n• FIR copy\n• Identity proof\n\n**SUCCESS FACTORS:**\n✅ Quick reporting (within 24-48 hours)\n✅ Complete evidence preservation\n✅ Proper complaint filing\n✅ Regular follow-up\n\n**REALISTIC EXPECTATIONS:**\n• Recovery chances decrease with time\n• International transfers harder to recover\n• Cryptocurrency often unrecoverable\n• Average recovery time: 2-6 months\n\n**COMPENSATION:**\n• Victim compensation from state\n• Bank liability in certain cases\n\nWant help with specific recovery steps for your case?`;
    }
    
    // Thank you response
    if (input.includes("thank") || input.includes("thanks")) {
      return `🙏 You're most welcome! I'm glad I could help.\n\n**Remember:**\n• Keep all evidence safe\n• Follow up on your complaint regularly\n• Don't hesitate to reach out if you need more help\n• Stay vigilant online\n\n**Emergency contacts to save:**\n• Cyber Crime Helpline: 1930\n• Emergency: 100 or 112\n• Women's Helpline: 181\n• Banking fraud: Your bank's helpline\n\nYou're taking the right steps. Stay strong! 💪\n\nFeel free to ask if you need any clarification or additional help.`;
    }
    
    // Default response for unclear input
    return `I want to help you, but I need more specific information about your situation.\n\n**Please tell me:**\n🔍 What type of cybercrime occurred?\n📅 When did it happen?\n💰 Did you lose money?\n📱 Which platform/app was involved?\n🤔 What exactly happened?\n\n**For example, you can say:**\n• "Someone hacked my Instagram account"\n• "I got scammed in a fake UPI payment"\n• "Someone is blackmailing me with my photos"\n• "I lost money in a fake job scam"\n\nThe more details you provide, the better I can help you with specific guidance and legal advice.\n\n🛡️ Remember: This is a safe space, and everything shared here is to help you get justice.`;
  };

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-10rem)]">
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon via-cyber-primary to-cyber-accent flex items-center">
            <Shield className="w-8 h-8 text-cyber-primary mr-3" />
            CyberAssistBot
          </h1>
          <p className="text-cyber-foreground/70 mt-2">
            Your trusted companion for cybercrime support, legal guidance, and recovery assistance
          </p>
        </div>

        <ChatContainer 
          messages={messages} 
          isLoading={isLoading} 
          username={username}
        />

        <div className="mt-4">
          <ChatInput 
            onSendMessage={handleSendMessage} 
            isLoading={isLoading}
          />
        </div>
      </div>
    </Layout>
  );
};

export default AIChatbot;
