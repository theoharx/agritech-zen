import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Satellite,
  TrendingUp,
  TrendingDown,
  Activity,
  MapPin,
  Calendar,
  BarChart3
} from "lucide-react";

export const CropHealthMonitoring = () => {
  const ndviData = [
    { field: "Field A", ndvi: 0.72, evi: 0.45, wbi: 0.85, trend: "stable", lastUpdate: "2h ago" },
    { field: "Field B", ndvi: 0.89, evi: 0.62, wbi: 0.91, trend: "improving", lastUpdate: "1h ago" },
    { field: "Field C", ndvi: 0.95, evi: 0.71, wbi: 0.88, trend: "excellent", lastUpdate: "30m ago" },
  ];

  const stressIndicators = [
    { type: "Water Stress", level: 23, color: "info", description: "Moderate water deficit detected" },
    { type: "Nutrient Stress", level: 15, color: "warning", description: "Nitrogen levels below optimal" },
    { type: "Disease Pressure", level: 8, color: "success", description: "Low disease risk currently" },
    { type: "Heat Stress", level: 45, color: "destructive", description: "High temperature impact" },
  ];

  const getHealthScore = (ndvi: number) => Math.round(ndvi * 100);
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "improving":
      case "excellent":
        return <TrendingUp className="w-4 h-4 text-success" />;
      case "declining":
        return <TrendingDown className="w-4 h-4 text-destructive" />;
      default:
        return <Activity className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* NDVI Overview */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Satellite className="w-5 h-5 text-primary" />
            Remote Sensing Data (NDVI/EVI/WBI)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ndviData.map((field, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <h3 className="font-semibold">{field.field}</h3>
                    </div>
                    {getTrendIcon(field.trend)}
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-muted-foreground">NDVI</span>
                        <span className="font-bold text-primary">{field.ndvi.toFixed(2)}</span>
                      </div>
                      <Progress value={getHealthScore(field.ndvi)} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-muted-foreground">EVI</span>
                        <span className="font-bold text-success">{field.evi.toFixed(2)}</span>
                      </div>
                      <Progress value={getHealthScore(field.evi)} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-muted-foreground">WBI</span>
                        <span className="font-bold text-info">{field.wbi.toFixed(2)}</span>
                      </div>
                      <Progress value={getHealthScore(field.wbi)} className="h-2" />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3 pt-3 border-t">
                    <Badge variant={field.trend === "excellent" ? "default" : "secondary"}>
                      {field.trend}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {field.lastUpdate}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stress Indicators */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-warning" />
            Stress Indicators
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stressIndicators.map((indicator, index) => (
              <div key={index} className="p-4 bg-muted rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">{indicator.type}</h3>
                  <Badge 
                    variant={
                      indicator.color === "success" ? "default" :
                      indicator.color === "warning" ? "secondary" :
                      indicator.color === "destructive" ? "destructive" : "secondary"
                    }
                  >
                    {indicator.level}%
                  </Badge>
                </div>
                <Progress 
                  value={indicator.level} 
                  className="h-2 mb-2"
                />
                <p className="text-sm text-muted-foreground">{indicator.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Historical Trends */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>7-Day Health Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="h-48 bg-gradient-sky rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="font-medium">NDVI Trend Chart</p>
                <p className="text-sm">Interactive visualization would display here</p>
                <p className="text-xs mt-2">Showing 7-day NDVI trends across all fields</p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-success">+2.3%</p>
                <p className="text-sm text-muted-foreground">Avg. Improvement</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">0.85</p>
                <p className="text-sm text-muted-foreground">Avg. NDVI</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-info">92%</p>
                <p className="text-sm text-muted-foreground">Data Coverage</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};