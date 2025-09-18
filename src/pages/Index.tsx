import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Dashboard } from "@/components/Dashboard";
import { DiseaseDetection } from "@/components/DiseaseDetection";
import { CropHealthMonitoring } from "@/components/CropHealthMonitoring";
import { PhytochemicalCompass } from "@/components/PhytochemicalCompass";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "detection":
        return <DiseaseDetection />;
      case "monitoring":
        return <CropHealthMonitoring />;
      case "phytochemical":
        return <PhytochemicalCompass />;
      case "twin":
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Digital Twin (Coming Soon)</h2>
            <p className="text-muted-foreground">LSTM-based crop growth simulation and forecasting</p>
          </div>
        );
      case "simulator":
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Intervention Simulator (Coming Soon)</h2>
            <p className="text-muted-foreground">AI-powered treatment outcome prediction</p>
          </div>
        );
      case "weather":
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Weather & Alerts (Coming Soon)</h2>
            <p className="text-muted-foreground">Real-time weather monitoring and pest alerts</p>
          </div>
        );
      case "reports":
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Reports & Knowledge Base (Coming Soon)</h2>
            <p className="text-muted-foreground">Automated reporting and agricultural knowledge database</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        <main>
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Index;
