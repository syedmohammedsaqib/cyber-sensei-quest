
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, User } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simple validation
    if (!username || !password) {
      toast({
        title: "Error",
        description: "Please enter both username and password",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    // Mock login - in a real app, you would connect to an authentication service
    setTimeout(() => {
      // Store username in localStorage to display it later
      localStorage.setItem("username", username);
      
      toast({
        title: "Success",
        description: "Login successful! Welcome to Cyber Sensei.",
        variant: "default",
      });
      
      setIsLoading(false);
      navigate("/");
    }, 1000);
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2 text-cyber-neon">Secure Login</h1>
          <p className="text-cyber-foreground/70">
            Enter your credentials to access the Cyber Sensei platform
          </p>
        </div>

        <div className="cyber-card bg-cyber-muted/80 backdrop-blur">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm font-medium text-cyber-foreground">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <User className="h-5 w-5 text-cyber-primary/70" />
                </div>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10 bg-cyber-background border-cyber-primary/30 focus:border-cyber-primary"
                  placeholder="Enter your username"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-cyber-foreground">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Lock className="h-5 w-5 text-cyber-primary/70" />
                </div>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-cyber-background border-cyber-primary/30 focus:border-cyber-primary"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button 
                type="submit" 
                className="cyber-btn w-full" 
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </div>
          </form>
        </div>

        <div className="mt-6 p-4 border border-cyber-primary/20 rounded-lg bg-cyber-background/50">
          <h3 className="text-sm font-medium text-cyber-neon mb-2">Security Tips:</h3>
          <ul className="text-xs text-cyber-foreground/80 space-y-1">
            <li>• Never share your password with anyone</li>
            <li>• Use a strong, unique password</li>
            <li>• Enable two-factor authentication when available</li>
            <li>• Log out when using shared devices</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default Login;
