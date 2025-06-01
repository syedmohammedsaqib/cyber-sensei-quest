
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import ChatContainer from "@/components/ChatContainer";
import ChatInput from "@/components/ChatInput";
import { MessageSquare } from "lucide-react";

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
      text: "Hello! I'm your AI assistant. I can help you with a wide variety of topics including:\n\n🤖 General knowledge and information\n💡 Problem-solving and brainstorming\n📝 Writing and content creation\n🔍 Research and explanations\n💻 Technology and programming help\n📚 Learning and education support\n\nWhat would you like to talk about today?",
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

    // Simulate AI thinking and response
    setTimeout(() => {
      const botResponse = generateAIResponse(inputText);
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

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    // Simple response generation based on keywords
    if (input.includes("hello") || input.includes("hi") || input.includes("hey")) {
      return "Hello! It's great to meet you. How can I assist you today? I'm here to help with any questions or topics you'd like to explore.";
    } else if (input.includes("help") || input.includes("what can you do")) {
      return "I'm here to help you with a variety of tasks! I can:\n\n✨ Answer questions on almost any topic\n💭 Help brainstorm ideas and solutions\n📝 Assist with writing and editing\n🧮 Solve math problems and explain concepts\n💻 Provide coding help and tech support\n📚 Explain complex topics in simple terms\n🎯 Give advice and recommendations\n\nWhat specific area would you like help with?";
    } else if (input.includes("weather")) {
      return "I don't have access to real-time weather data, but I can suggest some great weather apps and websites:\n\n🌤️ Weather.com\n📱 Your phone's built-in weather app\n🌍 AccuWeather\n📺 Local news weather reports\n\nIs there anything else I can help you with regarding weather or any other topic?";
    } else if (input.includes("time") || input.includes("date")) {
      const now = new Date();
      return `The current time according to your device is ${now.toLocaleTimeString()} on ${now.toLocaleDateString()}.\n\nIs there anything else I can help you with?`;
    } else if (input.includes("programming") || input.includes("code") || input.includes("coding")) {
      return "I'd be happy to help with programming! I can assist with:\n\n💻 Multiple programming languages (Python, JavaScript, Java, C++, etc.)\n🐛 Debugging and troubleshooting\n📖 Explaining programming concepts\n🏗️ Code review and optimization\n🎯 Project planning and architecture\n📚 Learning resources and tutorials\n\nWhat specific programming topic or problem would you like help with?";
    } else if (input.includes("math") || input.includes("calculate") || input.includes("solve")) {
      return "I can definitely help with math! I can assist with:\n\n🔢 Basic arithmetic and calculations\n📐 Geometry and trigonometry\n📊 Statistics and probability\n🧮 Algebra and calculus\n📈 Word problems and applications\n🔍 Step-by-step problem solving\n\nWhat math problem or concept would you like help with?";
    } else if (input.includes("write") || input.includes("essay") || input.includes("content")) {
      return "I'd love to help with your writing! I can assist with:\n\n✍️ Essays and academic writing\n📧 Professional emails and letters\n📝 Creative writing and storytelling\n📋 Reports and documentation\n🎯 Content planning and structure\n✏️ Grammar and style improvements\n\nWhat type of writing project are you working on?";
    } else if (input.includes("thank")) {
      return "You're very welcome! I'm glad I could help. Feel free to ask me anything else - I'm here whenever you need assistance! 😊";
    } else if (input.includes("bye") || input.includes("goodbye")) {
      return "Goodbye! It was great chatting with you. Feel free to come back anytime if you need help with anything. Have a wonderful day! 👋";
    } else {
      // General response for other queries
      return `That's an interesting question about "${userInput}". While I'd love to give you a detailed response, I think I can help you better if you could be more specific about what you'd like to know.\n\nFor example, you could ask me to:\n• Explain a concept in detail\n• Help solve a specific problem\n• Provide step-by-step guidance\n• Brainstorm ideas\n• Research a topic\n\nWhat specific aspect would you like me to focus on?`;
    }
  };

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-10rem)]">
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon via-cyber-primary to-cyber-accent">
            AI Assistant
          </h1>
          <p className="text-cyber-foreground/70 mt-2">
            Your intelligent companion for questions, learning, and problem-solving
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
