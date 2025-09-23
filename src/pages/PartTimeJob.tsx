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
    state: "telangana",
    city: "hyderabad",
    area: ""
  });

  const states = [
    { value: "andhra-pradesh", label: "Andhra Pradesh" },
    { value: "telangana", label: "Telangana" }
  ];

  const citiesByState = {
    "andhra-pradesh": [
      { value: "amaravati", label: "Amaravati" },
      { value: "anantapur", label: "Anantapur" },
      { value: "chittoor", label: "Chittoor" },
      { value: "eluru", label: "Eluru" },
      { value: "guntur", label: "Guntur" },
      { value: "kadapa", label: "Kadapa" },
      { value: "kakinada", label: "Kakinada" },
      { value: "kurnool", label: "Kurnool" },
      { value: "machilipatnam", label: "Machilipatnam" },
      { value: "nellore", label: "Nellore" },
      { value: "rajahmundry", label: "Rajahmundry" },
      { value: "srikakulam", label: "Srikakulam" },
      { value: "tenali", label: "Tenali" },
      { value: "tirupati", label: "Tirupati" },
      { value: "vijayawada", label: "Vijayawada" },
      { value: "visakhapatnam", label: "Visakhapatnam" },
      { value: "vizianagaram", label: "Vizianagaram" }
    ],
    "telangana": [
      { value: "adilabad", label: "Adilabad" },
      { value: "hyderabad", label: "Hyderabad" },
      { value: "jagtial", label: "Jagtial" },
      { value: "karimnagar", label: "Karimnagar" },
      { value: "khammam", label: "Khammam" },
      { value: "mahabubnagar", label: "Mahabubnagar" },
      { value: "mancherial", label: "Mancherial" },
      { value: "nalgonda", label: "Nalgonda" },
      { value: "nizamabad", label: "Nizamabad" },
      { value: "ramagundam", label: "Ramagundam" },
      { value: "siddipet", label: "Siddipet" },
      { value: "warangal", label: "Warangal" }
    ]
  };

  const areasByCity = {
    "hyderabad": [
      { value: "abids-road", label: "Abids Road" },
      { value: "adarsh-nagar", label: "Adarsh Nagar" },
      { value: "amberpet", label: "Amberpet" },
      { value: "ameerpet", label: "Ameerpet" },
      { value: "asif-nagar", label: "Asif Nagar" },
      { value: "attapur", label: "Attapur" },
      { value: "banjara-hills", label: "Banjara Hills" },
      { value: "barkatpura", label: "Barkatpura" },
      { value: "basheerbagh", label: "Basheerbagh" },
      { value: "chanda-nagar", label: "Chanda Nagar" },
      { value: "charminar", label: "Charminar / Old City" },
      { value: "cherlapally", label: "Cherlapally" },
      { value: "dilsukhnagar", label: "Dilsukhnagar" },
      { value: "gachibowli", label: "Gachibowli" },
      { value: "habsiguda", label: "Habsiguda" },
      { value: "hitech-city", label: "Hi-Tech City" },
      { value: "jubilee-hills", label: "Jubilee Hills" },
      { value: "kukatpally", label: "Kukatpally" },
      { value: "lb-nagar", label: "LB Nagar" },
      { value: "malakpet", label: "Malakpet" },
      { value: "mallapur", label: "Mallapur" },
      { value: "manikonda", label: "Manikonda" },
      { value: "sainikpuri", label: "Sainikpuri" },
      { value: "secunderabad", label: "Secunderabad" },
      { value: "shamirpet", label: "Shamirpet" },
      { value: "shamshabad", label: "Shamshabad" },
      { value: "srinagar-colony", label: "Srinagar Colony" },
      { value: "uppal", label: "Uppal (Uppal Kalan)" }
    ],
    // For other cities, we'll add basic areas - can be expanded later
    "visakhapatnam": [
      { value: "mvp-colony", label: "MVP Colony" },
      { value: "gajuwaka", label: "Gajuwaka" },
      { value: "madhurawada", label: "Madhurawada" },
      { value: "dwaraka-nagar", label: "Dwaraka Nagar" }
    ],
    "vijayawada": [
      { value: "benz-circle", label: "Benz Circle" },
      { value: "mg-road", label: "MG Road" },
      { value: "governorpet", label: "Governorpet" },
      { value: "patamata", label: "Patamata" }
    ],
    "guntur": [
      { value: "brodipet", label: "Brodipet" },
      { value: "kothapet", label: "Kothapet" },
      { value: "arundelpet", label: "Arundelpet" },
      { value: "lakshmipuram", label: "Lakshmipuram" }
    ],
    "warangal": [
      { value: "hanamkonda", label: "Hanamkonda" },
      { value: "kazipet", label: "Kazipet" },
      { value: "subedari", label: "Subedari" },
      { value: "station-road", label: "Station Road" }
    ],
    "nizamabad": [
      { value: "clock-tower", label: "Clock Tower" },
      { value: "bank-street", label: "Bank Street" },
      { value: "railway-station", label: "Railway Station Area" },
      { value: "collectorate", label: "Collectorate" }
    ]
  };

  const availableCities = citiesByState[formData.state as keyof typeof citiesByState] || [];
  const availableAreas = areasByCity[formData.city as keyof typeof areasByCity] || [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.mobileNumber || !formData.state || !formData.city || !formData.area) {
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
          state: formData.state,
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
        state: "telangana",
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
    setFormData(prev => {
      const updated = {
        ...prev,
        [field]: value
      };

      // Reset dependent fields when parent changes
      if (field === "state") {
        updated.city = "";
        updated.area = "";
      } else if (field === "city") {
        updated.area = "";
      }

      return updated;
    });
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
                      State *
                    </Label>
                    <Select 
                      value={formData.state} 
                      onValueChange={(value) => handleInputChange("state", value)}
                    >
                      <SelectTrigger className="bg-background border-border">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map(state => (
                          <SelectItem key={state.value} value={state.value}>
                            {state.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-foreground">
                      <MapPin className="h-4 w-4" />
                      City *
                    </Label>
                    <Select 
                      value={formData.city} 
                      onValueChange={(value) => handleInputChange("city", value)}
                      disabled={!formData.state}
                    >
                      <SelectTrigger className="bg-background border-border">
                        <SelectValue placeholder="Select your city" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableCities.map(city => (
                          <SelectItem key={city.value} value={city.value}>
                            {city.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {!formData.state && (
                      <p className="text-sm text-muted-foreground">Please select a state first</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-foreground">
                      <MapPin className="h-4 w-4" />
                      Preferred Work Area *
                    </Label>
                    <Select 
                      value={formData.area} 
                      onValueChange={(value) => handleInputChange("area", value)}
                      disabled={!formData.city}
                    >
                      <SelectTrigger className="bg-background border-border">
                        <SelectValue placeholder="Select your preferred area" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableAreas.map(area => (
                          <SelectItem key={area.value} value={area.value}>
                            {area.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {!formData.city && (
                      <p className="text-sm text-muted-foreground">Please select a city first</p>
                    )}
                    {formData.city && availableAreas.length === 0 && (
                      <p className="text-sm text-muted-foreground">No areas available for selected city</p>
                    )}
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