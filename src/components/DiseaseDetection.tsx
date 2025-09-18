import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  Camera, 
  AlertTriangle,
  CheckCircle,
  Microscope,
  Leaf,
  Bug,
  FlaskConical
} from "lucide-react";

export const DiseaseDetection = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        setAnalysisComplete(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  const analysisResults = {
    disease: "Late Blight (Phytophthora infestans)",
    confidence: 94,
    severity: "Medium",
    affectedArea: 23,
    recommendations: [
      "Apply copper-based fungicide immediately",
      "Improve air circulation around plants",
      "Reduce overhead watering",
      "Remove affected leaves and dispose properly"
    ]
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary" />
            Disease Detection Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upload Section */}
            <div className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                {uploadedImage ? (
                  <div className="space-y-4">
                    <img 
                      src={uploadedImage} 
                      alt="Uploaded crop" 
                      className="max-w-full h-48 object-cover mx-auto rounded-lg"
                    />
                    <div className="flex gap-2 justify-center">
                      <Button onClick={analyzeImage} disabled={isAnalyzing}>
                        {isAnalyzing ? (
                          <>
                            <Microscope className="w-4 h-4 mr-2 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Microscope className="w-4 h-4 mr-2" />
                            Analyze Image
                          </>
                        )}
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => {
                          setUploadedImage(null);
                          setAnalysisComplete(false);
                        }}
                      >
                        Upload New
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="w-12 h-12 text-muted-foreground mx-auto" />
                    <div>
                      <h3 className="font-semibold">Upload Crop Image</h3>
                      <p className="text-sm text-muted-foreground">
                        Take a clear photo of leaves or affected plant parts
                      </p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload">
                      <Button className="cursor-pointer">Choose Image</Button>
                    </label>
                  </div>
                )}
              </div>

              {isAnalyzing && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-info" />
                    <span className="text-sm font-medium">AI Analysis in Progress</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    Running CNN disease classification model...
                  </p>
                </div>
              )}
            </div>

            {/* Results Section */}
            <div className="space-y-4">
              {analysisComplete ? (
                <>
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-destructive">Disease Detected</h3>
                        <p className="text-sm font-medium mt-1">{analysisResults.disease}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <div>
                            <span className="text-xs text-muted-foreground">Confidence</span>
                            <p className="font-bold">{analysisResults.confidence}%</p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Severity</span>
                            <Badge variant="destructive" className="ml-1">
                              {analysisResults.severity}
                            </Badge>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Affected Area</span>
                            <p className="font-bold">{analysisResults.affectedArea}%</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Leaf className="w-4 h-4 text-success" />
                        Treatment Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {analysisResults.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <Bug className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Upload an image to begin disease analysis</p>
                  <p className="text-sm mt-1">Our AI will identify diseases and provide treatment recommendations</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Detections */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Recent Detections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: "2024-01-15", disease: "Powdery Mildew", field: "Field A", severity: "Low" },
              { date: "2024-01-14", disease: "Leaf Rust", field: "Field B", severity: "Medium" },
              { date: "2024-01-13", disease: "Healthy", field: "Field C", severity: "Good" },
            ].map((detection, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div>
                    <p className="font-medium">{detection.disease}</p>
                    <p className="text-sm text-muted-foreground">{detection.field} • {detection.date}</p>
                  </div>
                </div>
                <Badge 
                  variant={detection.severity === "Good" ? "default" : 
                          detection.severity === "Low" ? "secondary" : "destructive"}
                >
                  {detection.severity}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};