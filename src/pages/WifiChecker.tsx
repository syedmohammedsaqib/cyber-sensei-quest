
import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { WifiOff, Shield, AlertTriangle, Check, WifiHigh, ChevronRight, RefreshCw } from "lucide-react";

interface WifiSecurity {
  name: string;
  securityLevel: "high" | "medium" | "low" | "none";
  description: string;
  recommendation: string;
}

const securityLevels: Record<string, WifiSecurity> = {
  "WPA3": {
    name: "WPA3",
    securityLevel: "high",
    description: "WPA3 is the latest security protocol with enhanced encryption.",
    recommendation: "Excellent security choice for your network."
  },
  "WPA2": {
    name: "WPA2",
    securityLevel: "medium",
    description: "WPA2 provides good security but has some known vulnerabilities.",
    recommendation: "A decent choice, but consider upgrading to WPA3 if available."
  },
  "WPA": {
    name: "WPA",
    securityLevel: "low",
    description: "Original WPA has serious security flaws and is outdated.",
    recommendation: "Upgrade to at least WPA2, preferably WPA3."
  },
  "WEP": {
    name: "WEP",
    securityLevel: "none",
    description: "WEP is severely outdated and can be cracked in minutes.",
    recommendation: "Change immediately to WPA2 or WPA3."
  },
  "OPEN": {
    name: "Open Network (No Password)",
    securityLevel: "none",
    description: "Open networks provide no security and expose your data.",
    recommendation: "Never use for sensitive activities. Use mobile data instead."
  }
};

const WifiChecker = () => {
  const [networkName, setNetworkName] = useState("");
  const [securityType, setSecurityType] = useState<string>(""); 
  const [result, setResult] = useState<WifiSecurity | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkWifiSecurity = () => {
    if (!networkName) {
      toast.error("Please enter a network name");
      return;
    }

    if (!securityType) {
      toast.error("Please select a security type");
      return;
    }

    setIsChecking(true);

    // Simulate a brief check
    setTimeout(() => {
      const securityInfo = securityLevels[securityType] || securityLevels["OPEN"];
      setResult(securityInfo);
      setIsChecking(false);
    }, 1000);
  };

  const reset = () => {
    setNetworkName("");
    setSecurityType("");
    setResult(null);
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center">
        <Shield className="w-8 h-8 text-cyber-primary mr-3" />
        <h1 className="text-3xl font-bold">WiFi Security Checker</h1>
      </div>

      <div className="mb-8 p-4 bg-cyber-muted rounded-lg border border-cyber-primary/30">
        <p className="text-cyber-foreground/80">
          Check if your WiFi connection is secure. Enter the network name and security type to analyze potential risks.
        </p>
      </div>

      <div className="cyber-card mb-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Network Name</label>
            <Input
              placeholder="Enter WiFi network name"
              value={networkName}
              onChange={(e) => setNetworkName(e.target.value)}
              className="border border-cyber-primary/30"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Security Type</label>
            <select 
              value={securityType} 
              onChange={(e) => setSecurityType(e.target.value)}
              className="flex h-10 w-full rounded-md border border-cyber-primary/30 bg-cyber-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
            >
              <option value="" disabled>Select security type</option>
              <option value="WPA3">WPA3</option>
              <option value="WPA2">WPA2</option>
              <option value="WPA">WPA</option>
              <option value="WEP">WEP</option>
              <option value="OPEN">Open Network (No Password)</option>
            </select>
          </div>

          <div className="space-x-4 flex">
            <Button 
              onClick={checkWifiSecurity} 
              className="flex-1"
              disabled={isChecking || !networkName || !securityType}
            >
              {isChecking ? 'Checking...' : 'Check Security'}
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              onClick={reset}
              disabled={!networkName && !securityType && !result}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
      </div>

      {result && (
        <div className="cyber-card">
          <h2 className="text-xl font-bold mb-4">Security Analysis</h2>
          
          <div className="mb-4 flex items-center">
            <div className="mr-3">
              {result.securityLevel === "high" && (
                <div className="p-2 bg-cyber-success/20 rounded-full">
                  <WifiHigh className="w-6 h-6 text-cyber-success" />
                </div>
              )}
              {result.securityLevel === "medium" && (
                <div className="p-2 bg-cyber-warning/20 rounded-full">
                  <WifiHigh className="w-6 h-6 text-cyber-warning" />
                </div>
              )}
              {(result.securityLevel === "low" || result.securityLevel === "none") && (
                <div className="p-2 bg-cyber-danger/20 rounded-full">
                  <WifiOff className="w-6 h-6 text-cyber-danger" />
                </div>
              )}
            </div>
            <div>
              <h3 className="font-bold">{result.name}</h3>
              <p className="text-sm">
                <span 
                  className={`font-medium ${
                    result.securityLevel === "high" 
                      ? "text-cyber-success" 
                      : result.securityLevel === "medium" 
                      ? "text-cyber-warning" 
                      : "text-cyber-danger"
                  }`}
                >
                  {result.securityLevel === "high" 
                    ? "High Security" 
                    : result.securityLevel === "medium" 
                    ? "Medium Security" 
                    : "Low Security"}
                </span> 
                {" "}- {networkName}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-cyber-muted/50 rounded-md border border-cyber-primary/20">
              <h4 className="font-medium mb-2">Description</h4>
              <p className="text-sm text-cyber-foreground/80">{result.description}</p>
            </div>
            
            <div className="p-4 bg-cyber-muted/50 rounded-md border border-cyber-primary/20">
              <h4 className="font-medium mb-2">Recommendation</h4>
              <p className="text-sm text-cyber-foreground/80">{result.recommendation}</p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default WifiChecker;
