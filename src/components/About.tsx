import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Users, Lightbulb, TrendingUp } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Target,
      title: "Strategic Approach",
      description: "We understand your business goals and develop targeted digital solutions that drive growth and engagement.",
      color: "text-primary"
    },
    {
      icon: Users,
      title: "Expert Developers",
      description: "Our team combines skilled web developers, mobile app specialists, and UI/UX designers with proven expertise.",
      color: "text-primary"
    },
    {
      icon: Lightbulb,
      title: "Modern Technology",
      description: "We leverage the latest frameworks and technologies to create fast, scalable, and user-friendly applications.",
      color: "text-primary"
    },
    {
      icon: TrendingUp,
      title: "Business Growth",
      description: "Track record of delivering websites and apps that increase conversions, engagement, and business success.",
      color: "text-primary"
    }
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <Badge variant="secondary" className="text-primary bg-primary/10 border-primary/20 mb-6">
              About ReAiSol
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Transforming Businesses Through Digital Innovation
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              ReAiSol is a leading web and mobile app development agency dedicated to transforming businesses through innovative digital solutions. We combine cutting-edge technology with creative design to deliver websites and applications that drive real business growth.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our team of skilled developers, designers, and digital strategists work together to understand your unique business needs and create custom websites and mobile applications that enhance user experience, increase engagement, and accelerate your business success.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <Card key={idx} className="group hover:shadow-glow transition-all duration-300 border-border/50 hover:border-primary/30 bg-card/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;