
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
      text: "Hello! I'm CyberAssistBot, your personal cybercrime support assistant. 👋\n\nI'm here to help you navigate any cybercrime situation you might be facing. Whether you've been scammed, hacked, or are dealing with online harassment, I'll guide you through the process step by step.\n\nWhat brings you here today? Please feel free to describe what happened - I'm here to listen and help.",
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
    }, 1500);
  };

  const generateCyberAssistResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    // Financial fraud detection
    if (input.includes("upi") || input.includes("money") || input.includes("bank") || 
        input.includes("credit card") || input.includes("payment") || input.includes("transaction") ||
        input.includes("investment") || input.includes("fraud") || input.includes("scam") ||
        input.includes("paytm") || input.includes("gpay") || input.includes("phonepe")) {
      return `I'm really sorry to hear you're going through this financial fraud situation. It's completely understandable to feel stressed right now, but you've come to the right place for help. Let me guide you through this step by step.

**First, let's stop any further damage:**
• 🚨 **Immediately contact your bank** - Call their fraud helpline right now
• 📱 **Block your cards** - Request immediate card blocking if involved
• 🔒 **Change all banking passwords** and PINs
• 📞 **Call 1930** - This is India's Cyber Crime Helpline (available 24/7)

**Now, let's preserve the evidence:**
• 📸 Take screenshots of all transactions and messages
• 💬 Save any SMS, WhatsApp, or email communications
• 🔗 Note down any suspicious website URLs you visited
• 📋 Keep all transaction IDs and reference numbers

**Time to report this:**
• 🌐 File an online complaint at **cybercrime.gov.in** (it's free and official)
• 🏛️ Visit your nearest Cyber Police Station
• 🏪 Contact your bank's fraud department separately
• For UPI-specific fraud, also contact NPCI (National Payments Corporation)

**Legal backing you have:**
• IPC Section 420 (Cheating and dishonestly inducing delivery of property)
• IT Act Section 66C (Identity theft)
• IT Act Section 66D (Cheating by personation using computer resource)

Can you tell me more specifics about what happened? Like what type of transaction it was, when it occurred, and roughly how much was involved? This will help me give you more targeted advice.`;
    }
    
    // Social media/identity theft
    if (input.includes("hacked") || input.includes("account") || input.includes("instagram") || 
        input.includes("facebook") || input.includes("social media") || input.includes("impersonation") ||
        input.includes("fake profile") || input.includes("someone using my")) {
      return `Oh no, having your account hacked or someone impersonating you online is really frustrating and violating. I completely understand how you're feeling right now. Let's get your digital life back under control.

**Let's secure what we can right now:**
• 🔄 Try to regain access through official account recovery (if you still can)
• 🛡️ Immediately change passwords on ALL your other accounts
• 📱 Enable two-factor authentication everywhere possible
• 👥 Alert your friends and family that your account was compromised

**Document everything for evidence:**
• 📸 Screenshot the fake profile or hacked content
• 💬 Save any messages from the hacker
• 📧 Keep any suspicious login alerts from the platform
• 🔗 Note down URLs of fake accounts or posts

**Report to get help:**
• 📱 Report directly to the platform (Facebook/Instagram/Twitter have specific forms)
• 🌐 File a complaint at **cybercrime.gov.in**
• 🏛️ Contact your local Cyber Police Station
• If it's severe, consider visiting in person with printed evidence

**Your legal protections:**
• IT Act Section 66C (Identity theft)
• IT Act Section 66D (Cheating by personation)
• IPC Section 419 (Cheating by impersonation)

Would you like me to walk you through the account recovery process for a specific platform, or help you draft a complaint? Also, can you tell me which platform was affected and what kind of content the hacker posted?`;
    }
    
    // Cyberbullying/harassment
    if (input.includes("harassment") || input.includes("bullying") || input.includes("threat") || 
        input.includes("blackmail") || input.includes("stalking") || input.includes("abuse") ||
        input.includes("threatening") || input.includes("scared")) {
      return `I'm so sorry you're experiencing this harassment. What you're going through is not okay, and I want you to know that this is not your fault at all. Your safety and well-being are the priority here.

**Let's protect you right now:**
• 🚫 **Block the person** on all platforms immediately
• 🔒 **Make your profiles private** temporarily
• 📱 **Don't respond** to any threats or provocations
• 👥 **Tell someone you trust** - family member, friend, or counselor
• If you feel physically unsafe, **call 100 (police) or 112 (emergency)** immediately

**Preserve every piece of evidence:**
• 📸 Screenshot EVERYTHING - don't delete anything yet
• 💬 Save voice messages if there are any
• 📧 Keep all email evidence
• 📝 Start a detailed log with dates, times, and what happened

**Get official help:**
• 🆘 **Emergency**: Call 100 or 112 if you feel in immediate danger
• 🌐 **Online complaint**: cybercrime.gov.in
• 📞 **Women's helpline**: 181 (if applicable)
• 🏛️ **Cyber Police Station** - visit with all your evidence
• 👩‍⚖️ **Legal aid**: Contact your District Legal Services Authority

**Legal protections available:**
• IPC Section 506 (Criminal intimidation)
• IT Act Section 67 (Publishing obscene content)
• IPC Section 354D (Stalking)
• IPC Section 509 (Insulting the modesty of women)

**Important**: If threats mention physical harm or you feel unsafe, please contact police immediately. Don't wait.

Can you tell me more about the nature of the harassment? Is it someone you know personally or a stranger? This will help me give you more specific guidance.`;
    }
    
    // Sextortion/revenge porn
    if (input.includes("sextortion") || input.includes("intimate") || input.includes("nude") || 
        input.includes("revenge porn") || input.includes("blackmail") || input.includes("private photos") ||
        input.includes("threatening to share")) {
      return `I'm really sorry you're dealing with this incredibly serious and traumatic situation. Please know that you are not alone, this is absolutely not your fault, and there are strong legal protections for you.

**Critical first steps - do this NOW:**
• 🚫 **DO NOT pay money** or comply with any demands
• 📱 **Block all contact** with this person immediately
• 🔒 **Secure all your accounts** - change passwords everywhere
• 👥 **Tell someone you trust** - this burden shouldn't be yours alone
• 📞 **Call 181** (Women's Helpline) for immediate emotional support

**Evidence preservation is crucial:**
• 📸 Screenshot all threats and demands (even though it's difficult)
• 💬 Save every single communication
• 📧 Keep email evidence if applicable
• 📝 Document everything with exact times and dates

**Report immediately - time matters:**
• 🚨 **File an FIR** at the police station - this is urgent
• 🌐 **Online complaint**: cybercrime.gov.in
• 📞 **Call 1930** (Cyber Crime Helpline)
• 👩‍⚖️ **Legal aid**: Contact your District Legal Services Authority
• If you're under 18: **POCSO e-box** for specialized help

**Strong legal protections for you:**
• IT Act Section 67A (Publishing sexually explicit content)
• IPC Section 354C (Voyeurism)
• IPC Section 384 (Extortion)
• IPC Section 506 (Criminal intimidation)

**Counseling and support:**
• Many states have victim compensation schemes
• Free counseling available through legal aid
• Remember: sharing intimate content without consent is a serious crime

This is a very serious crime with strong legal consequences for the perpetrator. Would you like me to help you prepare what to say when filing the complaint, or do you need guidance on any specific aspect of this process?`;
    }
    
    // OTP/SIM swap fraud
    if (input.includes("otp") || input.includes("sim") || input.includes("verification code") || 
        input.includes("authentication") || input.includes("sim swap") || input.includes("phone number")) {
      return `OTP and SIM swap fraud are becoming really common, so don't feel bad about falling for this - these scammers are getting very sophisticated. Let's act quickly to minimize any damage.

**Immediate damage control:**
• 📞 **Call your telecom provider** right now - Airtel/Jio/Vi customer care
• 🚫 **Block your SIM** if it's been swapped
• 🔄 **Change ALL account passwords** - banking, email, social media
• 💳 **Monitor your bank accounts** closely for unauthorized transactions
• 📱 **Enable app locks** on banking and payment apps

**Preserve the evidence:**
• 📸 Screenshot any OTP messages you received
• 📞 Keep call logs of suspicious calls
• 💬 Save SMS messages from the fraudsters
• 📋 Keep all correspondence with telecom company

**File reports everywhere relevant:**
• 🏢 **Telecom company's fraud department**
• 🌐 **cybercrime.gov.in** for the online complaint
• 🏛️ **Local Cyber Police Station**
• 🏪 **Bank fraud department** if money was stolen
• 📞 **Call 1930** for immediate assistance

**Legal framework protecting you:**
• IT Act Section 66D (Cheating by personation)
• IPC Section 420 (Cheating and dishonestly inducing delivery)
• Indian Telegraph Act violations

**Important reminder**: Legitimate companies will NEVER ask you to share OTPs over phone, email, or WhatsApp. OTPs are meant only for you to enter on official websites/apps.

Can you tell me what exactly happened? Did someone call you asking for OTP, or did you notice unauthorized transactions? This will help me give you more specific next steps.`;
    }
    
    // Job fraud
    if (input.includes("job") || input.includes("interview") || input.includes("employment") || 
        input.includes("fake company") || input.includes("recruitment") || input.includes("work from home")) {
      return `Job fraud is unfortunately very common these days, especially with remote work becoming popular. You're definitely not alone in this, and there are clear steps we can take to help you.

**Stop the bleeding first:**
• 🚫 **Stop all payments** immediately - don't send another rupee
• 🔍 **Research the company** - check official websites, LinkedIn, Google reviews
• 📧 **Don't share any more documents** or personal information
• 💳 **Monitor your accounts** if you've shared banking details

**Collect your evidence:**
• 📧 All email communications with the "company"
• 🌐 Screenshots of fake websites or job portals
• 📱 WhatsApp chats and call records
• 💸 Payment receipts if you paid anything
• 📋 Fake offer letters or documents they sent

**Report to multiple places:**
• 👔 **Ministry of Labour and Employment** complaint portal
• 🏢 **Ministry of Corporate Affairs** (if they claimed to be a registered company)
• 🌐 **cybercrime.gov.in** for the online fraud aspect
• 🛒 **Consumer forum** if you paid for services
• 📞 **Call 1930** for immediate guidance

**Legal backing:**
• IPC Section 420 (Cheating and dishonestly inducing delivery of property)
• IPC Section 406 (Criminal breach of trust)
• Companies Act violations (if they impersonated a real company)

**Recovery options:**
• Contact your bank for chargeback if you paid by card
• Report to the payment gateway (Razorpay, PayU, etc.)
• Some victim compensation may be available

**Red flags to remember**: Legitimate companies never ask for money upfront, don't conduct interviews only via WhatsApp, and always have proper office addresses.

What kind of job was this for, and how much money was involved? This will help me guide you on the best recovery approach.`;
    }
    
    // General greeting/help
    if (input.includes("hello") || input.includes("hi") || input.includes("help") || 
        input.includes("start") || input.includes("guidance") || input.includes("hey")) {
      return `Hello there! 👋 I'm really glad you reached out. I'm here to help you through whatever cybercrime situation you might be facing, and I want you to know that this is a completely safe space to share your concerns.

To give you the most helpful guidance, I'd love to understand more about your situation:

• **What happened?** - Even a brief description helps me understand
• **When did this occur?** - Recent incidents often have more recovery options
• **What devices or platforms were involved?** - This affects the reporting process
• **Have you lost any money?** - This determines urgency and legal pathways
• **Have you filed any complaints yet?** - So I know where you are in the process

**Here are some common situations I help with:**
💰 **Financial fraud** - UPI scams, fake investment schemes, banking fraud
🔐 **Account security** - Hacking, identity theft, unauthorized access
📱 **Social media issues** - Fake profiles, impersonation, abuse
⚠️ **Harassment** - Cyberbullying, stalking, threats, blackmail
📧 **Phishing** - Fake emails, websites, or calls asking for information
👔 **Job fraud** - Fake recruitment, work-from-home scams
🔒 **Privacy violations** - Unauthorized sharing of photos/videos

**Remember**: Whatever happened, it's not your fault. Cybercriminals are becoming increasingly sophisticated, and many smart people fall victim to these schemes.

Please feel comfortable sharing your situation - I'm here to listen without judgment and guide you through the solution step by step.`;
    }
    
    // Complaint drafting help
    if (input.includes("complaint") || input.includes("fir") || input.includes("draft") || 
        input.includes("template") || input.includes("report") || input.includes("how to write")) {
      return `Absolutely! I'd be happy to help you draft a strong, effective complaint. A well-written complaint significantly improves your chances of getting proper investigation and resolution.

**Here's what makes a complaint effective:**

**📋 Essential Information to Include:**
• Your complete details (name, address, phone, email)
• Detailed description of what happened (chronological order)
• Exact timeline with dates and times
• Financial loss amount (if any)
• Suspect details (whatever you know - names, phone numbers, accounts)
• Complete list of evidence you have

**📝 Proper complaint structure:**
1. **Subject Line**: Brief, clear description (e.g., "UPI Fraud - Rs 25,000 stolen")
2. **Introduction**: Who you are and why you're filing
3. **Facts**: Step-by-step account of what happened
4. **Evidence**: List everything you've preserved
5. **Loss/Damage**: Exact financial and other impacts
6. **Request**: What action you want authorities to take
7. **Legal Sections**: Mention relevant IPC/IT Act sections

**🏛️ Where to file (choose based on your case):**
• **cybercrime.gov.in** - For online complaints (most convenient)
• **Local Police Station** - For immediate FIR
• **Cyber Police Station** - For specialized cyber cases
• **Economic Offences Wing** - For large financial frauds

**💡 Pro tips for better complaints:**
• Use simple, clear language
• Stick to facts, avoid emotional language
• Mention specific losses and timeframes
• Attach evidence properly
• Keep copies of everything

Would you like me to help you draft a specific complaint? If so, please share:
- What type of cybercrime occurred?
- Basic details of what happened?
- What evidence do you have?

I can then create a customized complaint template for your situation.`;
    }
    
    // Legal information
    if (input.includes("legal") || input.includes("law") || input.includes("rights") || 
        input.includes("sections") || input.includes("ipc") || input.includes("what can I do")) {
      return `Great question! Understanding your legal rights is really empowering when dealing with cybercrime. Let me break down the legal landscape for you.

**🏛️ Key Cybercrime Laws in India:**
• **Information Technology Act 2000** - Primary cybercrime legislation
• **Indian Penal Code 1860** - Traditional criminal law provisions
• **Digital Personal Data Protection Act 2023** - New privacy protections

**📖 Important Legal Sections by Crime Type:**
• **Phishing/Email fraud**: IT Act 66D + IPC 420
• **Financial fraud**: IT Act 66C + IPC 420, 406
• **Hacking**: IT Act 66 + IPC 379
• **Identity theft**: IT Act 66C
• **Cyberbullying**: IT Act 67 + IPC 506, 509
• **Revenge porn/Sextortion**: IT Act 67A + IPC 354C, 384
• **Data theft**: IT Act 43A + IPC 379

**⚖️ Your Rights as a Cybercrime Victim:**
• Right to file complaint without any fee
• Right to receive copy of FIR immediately
• Right to regular updates on investigation
• Right to free legal aid if you can't afford lawyer
• Right to victim compensation (varies by state)
• Right to privacy protection during proceedings

**💰 Victim Compensation Available:**
• Most states have Victim Compensation Schemes
• Apply through District Legal Services Authority
• Compensation amount varies based on case type and loss

**🆓 Free Legal Resources:**
• **District Legal Services Authority** - Free legal aid
• **State Legal Services Authority** - Appeals and complex cases
• **Cyber Crime Victim Helpline: 155260** - 24/7 support
• **Women's Helpline: 181** - For gender-based cybercrimes

**⚡ Time Limitations (Important!):**
• File complaints as soon as possible
• Evidence preservation becomes harder with time
• Some platforms delete data after specific periods

**🔍 Investigation Process:**
• Police have 90 days to complete investigation
• You can request status updates every 15 days
• Court proceedings may take 6 months to 2 years

Need specific legal guidance for your particular case? Tell me what type of cybercrime you're dealing with, and I can provide more targeted legal information.`;
    }
    
    // Recovery guidance
    if (input.includes("recover") || input.includes("get back") || input.includes("refund") || 
        input.includes("money back") || input.includes("can I get my money")) {
      return `Recovery is definitely possible in many cases, though I want to be honest about the factors that affect your chances. Let's work on maximizing your recovery potential.

**⚡ Time is Critical - Act Fast:**
• **Golden Rule**: Report within 24 hours for best chances
• Banks can freeze accounts if notified quickly
• Digital evidence trails fade with time
• Scammers move money rapidly to make recovery harder

**🏃‍♂️ Immediate Recovery Actions:**
• 📞 **Call bank fraud helpline** - many banks have 24/7 numbers
• 🚫 **Request transaction freezing** - banks can hold suspicious accounts
• 📋 **File cybercrime complaint** - creates official record
• 🔍 **Track the money trail** - note recipient account details

**💡 Recovery Methods Available:**
• **Bank disputes/Chargebacks** - For credit/debit card transactions
• **UPI dispute resolution** - Through your UPI app + NPCI
• **Legal recovery** - Through police investigation and courts
• **Insurance claims** - If you have cyber insurance coverage

**📋 Documents You'll Need:**
• Bank statements showing the fraudulent transaction
• Screenshots of the scam (website, messages, etc.)
• Communication records with the scammer
• Copy of your police complaint/FIR
• Identity proof and address proof

**📊 Success Factors (Realistic Expectations):**
✅ **High success**: Quick reporting + domestic transactions + good evidence
✅ **Medium success**: Delayed reporting + incomplete evidence
❌ **Low success**: International transfers + cryptocurrency + no evidence

**⏱️ Timeline Expectations:**
• **Immediate**: Account freezing (if reported within hours)
• **1-7 days**: Initial investigation starts
• **2-8 weeks**: Bank dispute resolution
• **2-6 months**: Police investigation results
• **6-18 months**: Court proceedings (if needed)

**💰 Additional Compensation:**
• State victim compensation schemes (₹1 lakh to ₹5 lakhs)
• Bank liability in case of their security failure
• Compensation for mental trauma (in serious cases)

**🚨 Hard Truth About Recovery:**
• Cryptocurrency transactions are rarely recoverable
• International transfers are very difficult
• Success rate drops significantly after 48 hours
• Complete recovery isn't always possible

What's your specific situation? How much money is involved, what type of transaction was it, and when did it happen? This will help me give you more precise recovery guidance and realistic expectations.`;
    }
    
    // Thank you response
    if (input.includes("thank") || input.includes("thanks") || input.includes("grateful")) {
      return `You're so very welcome! 🙏 I'm genuinely glad I could help you through this difficult situation. 

**As you move forward, please remember:**
• 📂 **Keep all evidence safe** - store everything in multiple places
• 📞 **Follow up regularly** - call every 15 days for case updates
• 🤝 **Reach out anytime** - I'm here if you need more help or clarification
• 🛡️ **Stay vigilant** - but don't let this make you afraid of technology

**📞 Keep these important numbers handy:**
• **Cyber Crime Helpline**: 1930 (24/7)
• **Emergency**: 100 or 112
• **Women's Helpline**: 181
• **Banking fraud**: Your bank's dedicated fraud helpline
• **Consumer complaints**: 14404

**💪 You're handling this really well.** Taking action like this shows real strength, and you should be proud of yourself for not letting the scammers get away with it.

**🛡️ One last thing**: Your experience, while difficult, helps make the digital world safer for everyone. By reporting and fighting back, you're protecting others from becoming victims.

Feel free to come back anytime if you need clarification on any steps, want help with follow-ups, or if anything new develops in your case. I'll be right here to help! 

Take care, and stay strong! 💙`;
    }
    
    // Default response for unclear input
    return `I really want to help you, but I need a bit more specific information about your situation to give you the most useful guidance.

**Could you help me understand:**
🔍 **What type of issue occurred?** (fraud, hacking, harassment, etc.)
📅 **When did this happen?** (recently or some time ago)
💰 **Was money involved?** (and roughly how much)
📱 **Which platform or app was used?** (WhatsApp, Instagram, banking app, etc.)
🤔 **What exactly happened?** (even a brief description helps)

**For example, you could say something like:**
• "Someone hacked my Instagram and is posting from my account"
• "I got scammed in a fake UPI payment of ₹5,000"
• "Someone is threatening to share my private photos"
• "I paid money for a fake job and now they're asking for more"
• "I received a phishing email and entered my bank details"

**Don't worry about giving perfect details** - even a rough description helps me understand how to guide you best. The more you can share, the more specific and helpful my advice can be.

🛡️ **Remember**: This is a completely safe space. Everything you share here is meant to help you get the right solution and justice. There's no judgment here - cybercriminals are sophisticated, and many smart people become victims.

What's your situation?`;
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
