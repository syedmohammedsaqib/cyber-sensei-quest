
import { ReactNode, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Shield, Info, Lock, Brain, Terminal, Home, Zap, MessageSquare, User, LogOut, LogIn, Gamepad, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [username, setUsername] = useState<string | null>(null);
  
  // Check for logged in user on component mount
  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    setUsername(storedUsername);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername(null);
    navigate("/login");
  };
  
  const navItems = [
    { name: "Home", path: "/", icon: <Home className="w-5 h-5" /> },
    { name: "Cyber Assistant", path: "/cyber-assistant", icon: <AlertTriangle className="w-5 h-5" />, urgent: true },
    { name: "Phishing Defense", path: "/phishing", icon: <Shield className="w-5 h-5" /> },
    { name: "Password Fortress", path: "/password", icon: <Lock className="w-5 h-5" /> },
    { name: "Scam Checker", path: "/scam-checker", icon: <Shield className="w-5 h-5" /> },
    { name: "Learn More", path: "/learn", icon: <Info className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-cyber-background text-cyber-foreground bg-cyber-grid">
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto">
        {/* Sidebar/Navigation */}
        <aside className="bg-cyber-muted backdrop-blur-sm md:w-64 w-full md:min-h-screen p-4 border-r border-cyber-primary/30">
          <div className="flex items-center mb-8 px-2">
            <Terminal className="w-8 h-8 text-cyber-neon mr-2" />
            <h1 className="text-xl font-bold font-mono text-cyber-neon">
              CYBER<span className="text-cyber-primary">SENSEI</span>
            </h1>
          </div>
          
          {/* User info section */}
          <div className="mb-6 p-3 bg-cyber-background/50 rounded-lg border border-cyber-primary/20">
            {username ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-cyber-primary flex items-center justify-center text-cyber-background">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="ml-2">
                    <p className="font-medium text-sm text-cyber-foreground">{username}</p>
                    <p className="text-xs text-cyber-foreground/70">Cyber Defender</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-cyber-foreground/70 hover:text-cyber-neon"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center justify-between p-1 hover:text-cyber-neon"
              >
                <span className="text-sm">Sign in</span>
                <LogIn className="w-4 h-4" />
              </Link>
            )}
          </div>
          
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center px-4 py-3 rounded-md transition-all duration-200 hover:bg-cyber-background group",
                  location.pathname === item.path
                    ? "bg-cyber-background border-l-4 border-cyber-primary"
                    : "border-l-4 border-transparent",
                  item.urgent && "border border-red-500/30 bg-red-900/20"
                )}
              >
                <span className={cn(
                  "mr-3 transition-colors duration-200",
                  location.pathname === item.path
                    ? "text-cyber-primary"
                    : item.urgent 
                      ? "text-red-400 group-hover:text-red-300"
                      : "text-cyber-foreground group-hover:text-cyber-primary"
                )}>
                  {item.icon}
                </span>
                <span className={cn(
                  "font-medium transition-colors duration-200",
                  location.pathname === item.path
                    ? "text-cyber-primary"
                    : item.urgent
                      ? "text-red-400 group-hover:text-red-300"
                      : "text-cyber-foreground group-hover:text-cyber-primary"
                )}>
                  {item.name}
                </span>
                {item.urgent && (
                  <span className="ml-auto px-1.5 py-0.5 text-xs bg-red-500 text-white rounded">
                    EMERGENCY
                  </span>
                )}
              </Link>
            ))}
          </nav>
          
          <div className="mt-auto pt-8">
            <div className="px-4 py-3 bg-cyber-background rounded-md border border-cyber-primary/20">
              <div className="text-xs text-cyber-foreground/70">THREAT LEVEL</div>
              <div className="flex items-center mt-1">
                <div className="h-2 flex-1 bg-cyber-muted rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-cyber-success to-cyber-warning rounded-full"></div>
                </div>
                <span className="ml-2 text-sm font-medium text-cyber-warning">75%</span>
              </div>
            </div>
          </div>
        </aside>
        
        {/* Main content */}
        <main className="flex-1 p-4 md:p-6 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
