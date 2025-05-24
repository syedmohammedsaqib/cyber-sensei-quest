
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface GameCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  path: string;
  difficulty: "easy" | "medium" | "hard";
  className?: string;
  buttonText?: string;
}

const GameCard = ({ 
  title, 
  description, 
  icon, 
  path, 
  difficulty,
  className,
  buttonText = "Play Game"
}: GameCardProps) => {
  const difficultyColor = {
    easy: "text-cyber-success",
    medium: "text-cyber-warning",
    hard: "text-cyber-danger"
  };

  const difficultyText = {
    easy: "Easy",
    medium: "Medium",
    hard: "Hard"
  };

  return (
    <div className={cn("cyber-card hover:border-cyber-primary transition-all duration-300 group", className)}>
      <div className="flex items-start mb-4">
        <div className="p-3 rounded-lg bg-cyber-background border border-cyber-primary/30 text-cyber-primary mr-4">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-cyber-foreground">{title}</h3>
          <p className={cn("text-sm font-semibold", difficultyColor[difficulty])}>
            {difficultyText[difficulty]} Difficulty
          </p>
        </div>
      </div>
      <p className="text-cyber-foreground/80 mb-6">{description}</p>
      <Link 
        to={path} 
        className="cyber-btn inline-flex items-center justify-center w-full"
      >
        {buttonText}
        <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  );
};

export default GameCard;
