import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  FlaskConical,
  Droplets,
  Leaf,
  Sun,
  TrendingUp,
  AlertTriangle
} from "lucide-react";

export const PhytochemicalCompass = () => {
  const biochemicalMarkers = [
    {
      name: "Chlorophyll a",
      value: 78,
      optimal: 85,
      unit: "μg/cm²",
      status: "moderate",
      description: "Primary photosynthetic pigment",
      trend: "stable"
    },
    {
      name: "Chlorophyll b",
      value: 42,
      optimal: 45,
      unit: "μg/cm²",
      status: "good",
      description: "Accessory photosynthetic pigment",
      trend: "improving"
    },
    {
      name: "Carotenoids",
      value: 65,
      optimal: 70,
      unit: "μg/cm²",
      status: "moderate",
      description: "Photoprotective compounds",
      trend: "stable"
    },
    {
      name: "Anthocyanins",
      value: 23,
      optimal: 30,
      unit: "μg/cm²",
      status: "low",
      description: "Stress response indicators",
      trend: "declining"
    },
    {
      name: "Nitrogen Content",
      value: 2.8,
      optimal: 3.2,
      unit: "%",
      status: "moderate",
      description: "Essential macronutrient",
      trend: "stable"
    },
    {
      name: "Water Content",
      value: 89,
      optimal: 92,
      unit: "%",
      status: "good",
      description: "Plant hydration status",
      trend: "stable"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good": return "success";
      case "moderate": return "warning";
      case "low": return "destructive";
      default: return "secondary";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "good": return "default";
      case "moderate": return "secondary";
      case "low": return "destructive";
      default: return "secondary";
    }
  };

  const spectralIndices = [
    { name: "PRI (Photochemical Reflectance Index)", value: 0.045, description: "Light use efficiency" },
    { name: "SIPI (Structure Insensitive Pigment Index)", value: 1.23, description: "Carotenoid/Chlorophyll ratio" },
    { name: "MCARI (Modified Chlorophyll Absorption Ratio)", value: 0.78, description: "Chlorophyll content" },
    { name: "TCARI (Transformed Chlorophyll Absorption)", value: 1.45, description: "Chlorophyll variation" }
  ];

  return (
    <div className="space-y-6">
      {/* Biochemical Status Overview */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-primary" />
            Biochemical Marker Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {biochemicalMarkers.map((marker, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{marker.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{marker.description}</p>
                    </div>
                    <Badge variant={getStatusBadge(marker.status)}>
                      {marker.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Current</span>
                      <span className="font-bold text-primary">{marker.value} {marker.unit}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Optimal</span>
                      <span className="text-sm">{marker.optimal} {marker.unit}</span>
                    </div>
                    <Progress 
                      value={(marker.value / marker.optimal) * 100} 
                      className="h-2"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between mt-3 pt-3 border-t">
                    <div className="flex items-center gap-1">
                      {marker.trend === "improving" ? (
                        <TrendingUp className="w-3 h-3 text-success" />
                      ) : marker.trend === "declining" ? (
                        <AlertTriangle className="w-3 h-3 text-destructive" />
                      ) : (
                        <div className="w-3 h-3 bg-primary rounded-full" />
                      )}
                      <span className="text-xs text-muted-foreground">{marker.trend}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Spectral Analysis */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-accent" />
            Spectral Analysis Indices
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {spectralIndices.map((index, i) => (
              <div key={i} className="p-4 bg-muted rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-sm">{index.name}</h3>
                  <span className="font-bold text-primary">{index.value.toFixed(3)}</span>
                </div>
                <p className="text-xs text-muted-foreground">{index.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Photosynthetic Efficiency */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-success" />
            Photosynthetic Efficiency Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-primary rounded-lg text-white">
                <div className="flex items-center gap-3 mb-3">
                  <Sun className="w-8 h-8" />
                  <div>
                    <h3 className="font-semibold">Light Use Efficiency</h3>
                    <p className="text-sm opacity-90">Current photosynthetic performance</p>
                  </div>
                </div>
                <div className="text-2xl font-bold mb-1">73.2%</div>
                <div className="text-sm opacity-75">Optimal range: 75-85%</div>
              </div>

              <div className="p-4 bg-gradient-earth rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Droplets className="w-8 h-8 text-info" />
                  <div>
                    <h3 className="font-semibold">Water Use Efficiency</h3>
                    <p className="text-sm text-muted-foreground">Resource utilization</p>
                  </div>
                </div>
                <div className="text-2xl font-bold text-primary mb-1">2.8 g/L</div>
                <div className="text-sm text-muted-foreground">Above average efficiency</div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Pigment Distribution</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm">Chlorophyll a/b ratio</span>
                    <span className="font-bold">1.86</span>
                  </div>
                  <Progress value={86} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm">Carotenoid/Chlorophyll</span>
                    <span className="font-bold">0.54</span>
                  </div>
                  <Progress value={72} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm">Anthocyanin index</span>
                    <span className="font-bold">0.23</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};