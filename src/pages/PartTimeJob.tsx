import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Phone, User, Briefcase } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const PartTimeJob = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    city: "hyderabad",
    area: ""
  });

  const areas = [
    { value: "madhapur", label: "Madhapur" },
    { value: "hitech-city", label: "Hitech City" },
    { value: "gachibowli", label: "Gachibowli" },
    { value: "kondapur", label: "Kondapur" }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.mobileNumber || !formData.area) {
      toast({
        title: "Missing Information",
        description: "Please fill all required fields.",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('job_applications')
        .insert({
          full_name: formData.fullName,
          mobile_number: formData.mobileNumber,
          city: formData.city,
          area: formData.area
        });

      if (error) {
        console.error('Error saving job application:', error);
        toast({
          title: "Application Failed",
          description: "There was an error submitting your application. Please try again.",
          variant: "destructive"
        });
        return;
      }

      toast({
        title: "Application Submitted!",
        description: "We'll contact you soon regarding your application.",
      });
      
      // Reset form
      setFormData({
        fullName: "",
        mobileNumber: "",
        city: "hyderabad",
        area: ""
      });
    } catch (error) {
      console.error('Unexpected error:', error);
      toast({
        title: "Application Failed",
        description: "There was an unexpected error. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-warm">
      {/* Header */}
      <header className="bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-hero rounded-full"></div>
              <h1 className="text-2xl font-bold text-foreground">Natufud</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
            <Briefcase className="h-4 w-4 mr-2" />
            Join Our Team
          </Badge>
          <h1 className="text-4xl font-bold text-foreground mb-6">
            Apply for Part-time Job
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Join the Natufud family and help us serve delicious, healthy millet dosas to customers across Hyderabad. 
            Flexible hours, great team, and meaningful work await you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Application Form */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-border/50 shadow-warm">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Application Form</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Fill in your details below to apply for a part-time position at Natufud.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="flex items-center gap-2 text-foreground">
                      <User className="h-4 w-4" />
                      Full Name *
                    </Label>
                    <Input 
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      className="bg-background border-border"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mobileNumber" className="flex items-center gap-2 text-foreground">
                      <Phone className="h-4 w-4" />
                      Mobile Number *
                    </Label>
                    <Input 
                      id="mobileNumber"
                      type="tel"
                      placeholder="Enter your mobile number"
                      value={formData.mobileNumber}
                      onChange={(e) => handleInputChange("mobileNumber", e.target.value)}
                      className="bg-background border-border"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-foreground">
                      <MapPin className="h-4 w-4" />
                      City
                    </Label>
                    <Select value={formData.city} disabled>
                      <SelectTrigger className="bg-background border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hyderabad">Hyderabad</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-muted-foreground">Currently hiring in Hyderabad only</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-foreground">
                      <MapPin className="h-4 w-4" />
                      Preferred Work Area *
                    </Label>
                    <Select 
                      value={formData.area} 
                      onValueChange={(value) => handleInputChange("area", value)}
                    >
                      <SelectTrigger className="bg-background border-border">
                        <SelectValue placeholder="Select your preferred area" />
                      </SelectTrigger>
                      <SelectContent>
                        {areas.map(area => (
                          <SelectItem key={area.value} value={area.value}>
                            {area.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button type="submit" variant="hero" size="lg" className="w-full text-lg py-6">
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Information */}
          <div className="space-y-6">
            <Card className="bg-gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Why Join Natufud?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Flexible Hours</h4>
                  <p className="text-sm text-muted-foreground">Choose shifts that work with your schedule</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Great Team</h4>
                  <p className="text-sm text-muted-foreground">Work with passionate food enthusiasts</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Growth Opportunities</h4>
                  <p className="text-sm text-muted-foreground">Learn and grow in the food industry</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Healthy Mission</h4>
                  <p className="text-sm text-muted-foreground">Be part of promoting healthy eating</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-golden/10 border-golden/30">
              <CardHeader>
                <CardTitle className="text-warm-brown">Current Openings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Badge className="bg-primary/10 text-primary">Food Preparation Assistant</Badge>
                <Badge className="bg-primary/10 text-primary">Customer Service Associate</Badge>
                <Badge className="bg-primary/10 text-primary">Stall Manager</Badge>
                <p className="text-sm text-muted-foreground mt-4">
                  Multiple positions available across all listed areas in Hyderabad.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartTimeJob;