
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { BookOpen, Award, Brain, Shield, Lock, Zap, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface KnowledgeModule {
  id: number;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  points: number;
  completed: boolean;
  icon: React.ReactNode;
}

const KnowledgeHub = () => {
  const [modules, setModules] = useState<KnowledgeModule[]>([
    {
      id: 1,
      title: "Cybersecurity Fundamentals",
      description: "Learn the basics of cybersecurity, including common threats and protection strategies.",
      difficulty: "beginner",
      category: "Fundamentals",
      points: 10,
      completed: false,
      icon: <Shield className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Advanced Threat Detection",
      description: "Understand sophisticated attack patterns and how to identify them early.",
      difficulty: "advanced",
      category: "Threat Intelligence",
      points: 25,
      completed: false,
      icon: <Brain className="w-5 h-5" />
    },
    {
      id: 3,
      title: "Password Security & Management",
      description: "Master the art of creating and managing secure passwords and authentication.",
      difficulty: "intermediate",
      category: "Authentication",
      points: 15,
      completed: false,
      icon: <Lock className="w-5 h-5" />
    },
    {
      id: 4,
      title: "Social Engineering Tactics",
      description: "Learn how attackers manipulate people and how to defend against psychological attacks.",
      difficulty: "intermediate",
      category: "Social Engineering",
      points: 20,
      completed: false,
      icon: <Zap className="w-5 h-5" />
    },
    {
      id: 5,
      title: "Incident Response Procedures",
      description: "Understand how to respond effectively when a security incident occurs.",
      difficulty: "advanced",
      category: "Incident Response",
      points: 30,
      completed: false,
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      id: 6,
      title: "Digital Privacy Protection",
      description: "Learn how to protect your digital privacy and personal information online.",
      difficulty: "beginner",
      category: "Privacy",
      points: 12,
      completed: false,
      icon: <Shield className="w-5 h-5" />
    }
  ]);

  const [totalPoints, setTotalPoints] = useState(0);
  const [completedModules, setCompletedModules] = useState(0);

  useEffect(() => {
    const completed = modules.filter(module => module.completed).length;
    const points = modules.filter(module => module.completed).reduce((sum, module) => sum + module.points, 0);
    
    setCompletedModules(completed);
    setTotalPoints(points);
  }, [modules]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "intermediate": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "advanced": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const handleModuleComplete = (moduleId: number) => {
    setModules(prev => 
      prev.map(module => 
        module.id === moduleId 
          ? { ...module, completed: !module.completed }
          : module
      )
    );
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon via-cyber-primary to-cyber-accent flex items-center">
              <BookOpen className="w-8 h-8 text-cyber-primary mr-3" />
              Cyber Knowledge Hub
            </h1>
            <p className="text-cyber-foreground/70 mt-2">
              Expand your cybersecurity expertise with interactive learning modules
            </p>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-cyber-muted border-cyber-primary/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-cyber-foreground flex items-center">
                <Award className="w-5 h-5 text-cyber-warning mr-2" />
                Total Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-cyber-primary">{totalPoints}</div>
            </CardContent>
          </Card>

          <Card className="bg-cyber-muted border-cyber-primary/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-cyber-foreground flex items-center">
                <CheckCircle2 className="w-5 h-5 text-cyber-success mr-2" />
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-cyber-success">{completedModules}/{modules.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-cyber-muted border-cyber-primary/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-cyber-foreground flex items-center">
                <TrendingUp className="w-5 h-5 text-cyber-accent mr-2" />
                Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-cyber-accent">
                {Math.round((completedModules / modules.length) * 100)}%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Knowledge Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <Card 
              key={module.id} 
              className={`bg-cyber-muted border-cyber-secondary/30 hover:border-cyber-primary/50 transition-all duration-300 ${
                module.completed ? 'ring-2 ring-cyber-success/50' : ''
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg bg-cyber-background border border-cyber-primary/30 text-cyber-primary">
                      {module.icon}
                    </div>
                    {module.completed && (
                      <CheckCircle2 className="w-5 h-5 text-cyber-success" />
                    )}
                  </div>
                  <Badge className={getDifficultyColor(module.difficulty)}>
                    {module.difficulty}
                  </Badge>
                </div>
                <CardTitle className="text-cyber-foreground">{module.title}</CardTitle>
                <CardDescription className="text-cyber-foreground/70">
                  {module.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-cyber-accent border-cyber-accent/30">
                    {module.category}
                  </Badge>
                  <span className="text-cyber-warning font-semibold">+{module.points} pts</span>
                </div>
                <Button
                  onClick={() => handleModuleComplete(module.id)}
                  className={`w-full ${
                    module.completed 
                      ? 'bg-cyber-success hover:bg-cyber-success/80' 
                      : 'bg-cyber-primary hover:bg-cyber-primary/80'
                  }`}
                >
                  {module.completed ? 'Completed' : 'Start Learning'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default KnowledgeHub;
