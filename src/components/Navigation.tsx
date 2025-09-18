import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Home,
  Camera,
  Activity,
  FlaskConical,
  Brain,
  Settings,
  CloudRain,
  FileText,
  Leaf
} from "lucide-react";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "detection", label: "Disease Detection", icon: Camera },
    { id: "monitoring", label: "Crop Health", icon: Activity },
    { id: "phytochemical", label: "Phytochemical", icon: FlaskConical },
    { id: "twin", label: "Digital Twin", icon: Brain },
    { id: "simulator", label: "Intervention", icon: Settings },
    { id: "weather", label: "Weather & Alerts", icon: CloudRain },
    { id: "reports", label: "Reports", icon: FileText },
  ];

  return (
    <Card className="p-4 mb-6 shadow-card">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
          <Leaf className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold text-primary">AI Crop Doctor</h1>
      </div>
      
      <nav className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "ghost"}
              size="sm"
              onClick={() => onTabChange(tab.id)}
              className="flex items-center gap-2"
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </Button>
          );
        })}
      </nav>
    </Card>
  );
};