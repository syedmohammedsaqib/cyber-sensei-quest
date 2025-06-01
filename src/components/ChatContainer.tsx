
import { useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import { Shield } from "lucide-react";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatContainerProps {
  messages: Message[];
  isLoading: boolean;
  username?: string | null;
}

const ChatContainer = ({ messages, isLoading, username }: ChatContainerProps) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-cyber-background/30 border border-cyber-primary/20 rounded-lg p-4">
      <div className="space-y-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} username={username} />
        ))}
        {isLoading && (
          <div className="flex w-max max-w-[80%] rounded-lg p-4 bg-cyber-muted border border-cyber-secondary/30">
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-cyber-primary mr-2" />
              <span className="text-cyber-primary font-semibold">CyberAssistBot</span>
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
  );
};

export default ChatContainer;
