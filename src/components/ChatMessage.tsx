
import { cn } from "@/lib/utils";
import { User, Shield } from "lucide-react";

interface ChatMessageProps {
  message: {
    id: number;
    text: string;
    isUser: boolean;
    timestamp: Date;
  };
  username?: string | null;
}

const ChatMessage = ({ message, username }: ChatMessageProps) => {
  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div
      className={cn(
        "flex w-max max-w-[85%] rounded-lg p-4",
        message.isUser
          ? "ml-auto bg-cyber-primary/20 border border-cyber-primary/30"
          : "bg-cyber-muted border border-cyber-secondary/30"
      )}
    >
      <div className="flex flex-col">
        <div className="flex items-center mb-2">
          {message.isUser ? (
            <User className="w-4 h-4 text-cyber-neon mr-2" />
          ) : (
            <Shield className="w-4 h-4 text-cyber-primary mr-2" />
          )}
          <span className={message.isUser ? "text-cyber-neon font-semibold" : "text-cyber-primary font-semibold"}>
            {message.isUser ? username || "You" : "CyberAssistBot"}
          </span>
        </div>
        <div className={cn(
          "whitespace-pre-line",
          message.isUser ? "text-cyber-foreground" : "text-cyber-foreground"
        )}>
          {message.text}
        </div>
        <span className="text-cyber-foreground/50 text-xs mt-3 self-end">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
};

export default ChatMessage;
