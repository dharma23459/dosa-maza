import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-millet-dosa.jpg";
import { useNavigate } from "react-router-dom";
import { Leaf, Heart, Shield, Star } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const benefits = [
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Heart Healthy",
      description: "Rich in magnesium and potassium, millets support cardiovascular health and help maintain healthy blood pressure."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Gluten-Free",
      description: "Naturally gluten-free grains perfect for those with celiac disease or gluten sensitivity."
    },
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: "High in Fiber",
      description: "Excellent source of dietary fiber that aids digestion and helps maintain healthy blood sugar levels."
    },
    {
      icon: <Star className="h-8 w-8 text-primary" />,
      title: "Nutrient Dense",
      description: "Packed with essential minerals like iron, calcium, and B vitamins for overall wellness."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-warm">
      {/* Header */}
      <header className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-hero rounded-full"></div>
              <h1 className="text-2xl font-bold text-foreground">Natufud</h1>
            </div>
            <Badge variant="secondary" className="text-sm">
              Daily Fresh Millet Dosa
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  🌾 Healthy & Delicious
                </Badge>
                <h1 className="text-5xl font-bold text-foreground leading-tight">
                  Fresh <span className="text-primary">Millet Dosa</span>
                  <br />
                  Every Day
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Experience the authentic taste of traditional South Indian cuisine with our specially crafted millet dosas. 
                  Made fresh daily using premium quality millets for a healthier, more nutritious meal.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={() => navigate('/part-time-job')}
                  className="text-lg px-8 py-6"
                >
                  Apply for Part-time Job
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  Find Nearest Stall
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-hero rounded-3xl blur-2xl opacity-20"></div>
              <img 
                src={heroImage} 
                alt="Fresh millet dosa served on banana leaf" 
                className="relative w-full h-auto rounded-2xl shadow-warm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-background/50">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge className="mb-6 bg-golden/20 text-warm-brown border-golden/30">
            About Natufud Stalls
          </Badge>
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Wholesome Nutrition, Traditional Taste
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Natufud stalls are dedicated to bringing you the finest millet-based South Indian cuisine. 
            Our specialty millet dosa is prepared fresh every day using time-honored recipes and 
            the highest quality ingredients. We believe in making healthy eating delicious and accessible to everyone.
          </p>
        </div>
      </section>

      {/* Health Benefits Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
              🌱 Health Benefits
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Why Choose Millet Dosa?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Millets are ancient superfoods that offer incredible nutritional benefits. 
              Our millet dosas provide a perfect blend of taste and wellness.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-golden transition-smooth">
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <CardTitle className="text-xl text-foreground">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-hero">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            Join Our Growing Team
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Be part of the healthy food revolution. We're looking for passionate individuals 
            to help us serve nutritious millet dosas across Hyderabad.
          </p>
          <Button 
            variant="golden" 
            size="lg"
            onClick={() => navigate('/part-time-job')}
            className="text-lg px-12 py-6"
          >
            Apply Now for Part-time Job
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-warm-brown text-primary-foreground py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 bg-golden rounded-full"></div>
                <h3 className="text-xl font-bold">Natufud</h3>
              </div>
              <p className="text-primary-foreground/80">
                Serving fresh, healthy millet dosas with traditional taste and modern nutrition.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="#" className="hover:text-golden transition-colors">Find Stalls</a></li>
                <li><a href="#" className="hover:text-golden transition-colors">Menu</a></li>
                <li><a href="#" className="hover:text-golden transition-colors">About Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>Hyderabad, India</li>
                <li>info@natufud.com</li>
                <li>+91 98765 43210</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
            <p>&copy; 2024 Natufud. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;