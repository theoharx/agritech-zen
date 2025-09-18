import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  AlertTriangle, 
  TrendingUp, 
  Droplets, 
  Thermometer,
  Camera,
  Satellite,
  Brain,
  Zap
} from "lucide-react";
import heroImage from "@/assets/hero-agriculture.jpg";

export const Dashboard = () => {
  const alerts = [
    { type: "warning", message: "Late blight risk detected in Field A", severity: "Medium" },
    { type: "info", message: "Optimal irrigation conditions for Field B", severity: "Low" },
    { type: "success", message: "Crop health improving in Field C", severity: "Good" },
  ];

  const fieldHealth = [
    { name: "Field A", health: 72, trend: "stable", area: "5.2 ha" },
    { name: "Field B", health: 89, trend: "improving", area: "3.8 ha" },
    { name: "Field C", health: 95, trend: "excellent", area: "4.1 ha" },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="relative overflow-hidden">
        <div 
          className="h-48 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-3xl font-bold mb-2">AI-Powered Crop Management</h2>
              <p className="text-lg opacity-90">Precision agriculture through advanced analytics</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Area</p>
                <p className="text-2xl font-bold text-primary">13.1 ha</p>
              </div>
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Health</p>
                <p className="text-2xl font-bold text-primary">85.3%</p>
              </div>
              <Brain className="w-8 h-8 text-info" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Temperature</p>
                <p className="text-2xl font-bold text-primary">24°C</p>
              </div>
              <Thermometer className="w-8 h-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Humidity</p>
                <p className="text-2xl font-bold text-primary">68%</p>
              </div>
              <Droplets className="w-8 h-8 text-info" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Alerts */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((alert, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex-1">
                  <p className="text-sm font-medium">{alert.message}</p>
                </div>
                <Badge 
                  variant={alert.type === "warning" ? "destructive" : 
                          alert.type === "success" ? "default" : "secondary"}
                >
                  {alert.severity}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Field Health Overview */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Satellite className="w-5 h-5 text-success" />
              Field Health Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {fieldHealth.map((field, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{field.name}</p>
                    <p className="text-sm text-muted-foreground">{field.area}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{field.health}%</p>
                    <Badge variant={field.trend === "excellent" ? "default" : "secondary"} className="text-xs">
                      {field.trend}
                    </Badge>
                  </div>
                </div>
                <Progress value={field.health} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-primary rounded-lg text-white cursor-pointer hover:shadow-glow transition-all">
              <Camera className="w-8 h-8 mb-2" />
              <h3 className="font-semibold">Upload Image</h3>
              <p className="text-sm opacity-90">Detect diseases instantly</p>
            </div>
            
            <div className="p-4 bg-gradient-earth rounded-lg text-foreground cursor-pointer hover:shadow-card transition-all">
              <Brain className="w-8 h-8 mb-2 text-primary" />
              <h3 className="font-semibold">View Digital Twin</h3>
              <p className="text-sm text-muted-foreground">Crop growth simulation</p>
            </div>
            
            <div className="p-4 bg-gradient-sky rounded-lg text-foreground cursor-pointer hover:shadow-card transition-all">
              <AlertTriangle className="w-8 h-8 mb-2 text-warning" />
              <h3 className="font-semibold">Weather Alerts</h3>
              <p className="text-sm text-muted-foreground">Check conditions</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};