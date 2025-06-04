
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import ChatContainer from "@/components/ChatContainer";
import ChatInput from "@/components/ChatInput";
import { Shield } from "lucide-react";
import { generateCyberAssistResponse } from "@/services/geminiService";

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
      text: "Hello! I'm CyberAssistBot, your personal cybercrime support assistant powered by advanced AI. 👋\n\nI'm here to help you navigate any cybercrime situation you might be facing. Whether you've been scammed, hacked, or are dealing with online harassment, I'll provide you with specific, tailored guidance based on your unique situation.\n\nI can help with:\n• Financial fraud and UPI scams\n• Account hacking and identity theft\n• Social media impersonation\n• Cyberbullying and harassment\n• Phishing and fake websites\n• Job scams and fake recruitment\n• Legal guidance and complaint drafting\n• Recovery procedures and compensation\n\nWhat's your specific situation? Please describe what happened in detail - the more information you provide, the better I can help you.",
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

  const handleSendMessage = async (inputText: string) => {
    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Create conversation history for context
      const conversationHistory = messages.slice(-6).map(msg => 
        `${msg.isUser ? 'User' : 'Bot'}: ${msg.text}`
      );
      
      console.log('Sending user input:', inputText);
      console.log('Conversation history:', conversationHistory);
      
      // Generate AI response using Gemini with conversation context
      const botResponse = await generateCyberAssistResponse(inputText, conversationHistory);
      
      console.log('Received bot response:', botResponse);
      
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          text: botResponse,
          isUser: false,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      console.error('Error generating response:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          text: "I apologize, but I'm experiencing technical difficulties. Please try again in a moment, or contact the Cyber Crime Helpline at 1930 for immediate assistance.",
          isUser: false,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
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
            AI-powered cybercrime support with real-time assistance and legal guidance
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
