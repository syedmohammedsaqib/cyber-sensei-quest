
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, MessageSquare } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const ChatInput = ({ onSendMessage, isLoading }: ChatInputProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    onSendMessage(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <MessageSquare className="h-5 w-5 text-cyber-primary/70" />
        </div>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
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
  );
};

export default ChatInput;
