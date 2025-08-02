import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Code, 
  Database, 
  Puzzle, 
  BarChart3, 
  Shield,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const Services = () => {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    {
      icon: Code,
      title: "Custom Web Development",
      description: "Tailored websites built for your business needs",
      details: "Full-stack web development using modern technologies like React, Node.js, and databases. From simple landing pages to complex web applications.",
      features: [
        "Responsive design for all devices",
        "Modern JavaScript frameworks (React, Vue, Angular)",
        "Backend development with Node.js, Python, or PHP",
        "Database design and optimization",
        "API development and integration",
        "Performance optimization and SEO",
        "Content management systems",
        "Progressive web applications (PWA)"
      ],
      technologies: ["React", "Node.js", "MongoDB", "AWS", "TypeScript"],
      timeline: "4-12 weeks",
      startingPrice: "10,000"
    },
    {
      icon: Brain,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications",
      details: "iOS and Android app development using React Native and Flutter. Creating user-friendly mobile experiences that engage your customers.",
      features: [
        "Cross-platform development (iOS & Android)",
        "Native mobile app development",
        "User-friendly interface design",
        "Push notifications and real-time updates",
        "App store optimization and deployment",
        "Offline functionality",
        "Payment gateway integration",
        "Social media integration"
      ],
      technologies: ["React Native", "Flutter", "Firebase", "iOS", "Android"],
      timeline: "6-16 weeks",
      startingPrice: "15,000"
    },
    {
      icon: Database,
      title: "E-commerce Solutions",
      description: "Complete online store development and management",
      details: "Build powerful e-commerce platforms with payment processing, inventory management, and customer analytics to grow your online business.",
      features: [
        "Custom e-commerce platform development",
        "Payment gateway integration (Stripe, PayPal)",
        "Inventory management systems",
        "Order tracking and management",
        "Customer analytics and reporting",
        "Multi-language and currency support",
        "Mobile-responsive design",
        "SEO optimization for products"
      ],
      technologies: ["Shopify", "WooCommerce", "Magento", "React", "Node.js"],
      timeline: "8-20 weeks",
      startingPrice: "20,000"
    },
    {
      icon: Puzzle,
      title: "System Integration",
      description: "Seamless integration with existing business systems",
      details: "Connect your website and apps with CRM, ERP, payment gateways, and third-party services for streamlined business operations.",
      features: [
        "CRM and ERP system integration",
        "Third-party API connections",
        "Data synchronization solutions",
        "Workflow automation",
        "Cloud migration services",
        "Legacy system modernization",
        "Real-time data processing",
        "Custom middleware development"
      ],
      technologies: ["REST APIs", "GraphQL", "Webhooks", "Zapier", "Microservices"],
      timeline: "6-14 weeks",
      startingPrice: "25,000"
    },
    {
      icon: BarChart3,
      title: "Digital Marketing",
      description: "SEO optimization and digital marketing solutions",
      details: "Improve your online presence with SEO, social media integration, analytics tracking, and digital marketing strategies.",
      features: [
        "Search engine optimization (SEO)",
        "Google Analytics and tracking setup",
        "Social media integration",
        "Content marketing strategy",
        "Email marketing automation",
        "Conversion rate optimization",
        "Local SEO for businesses",
        "Performance monitoring and reporting"
      ],
      technologies: ["Google Analytics", "SEMrush", "Mailchimp", "Facebook Ads", "Google Ads"],
      timeline: "4-8 weeks",
      startingPrice: "8,000"
    },
    {
      icon: Shield,
      title: "Maintenance & Support",
      description: "Ongoing support and maintenance services",
      details: "Regular updates, security patches, performance optimization, and technical support to keep your digital assets running smoothly.",
      features: [
        "Regular security updates and patches",
        "Performance monitoring and optimization",
        "Backup and disaster recovery",
        "24/7 technical support",
        "Content updates and modifications",
        "Bug fixes and troubleshooting",
        "Server management and hosting",
        "Monthly performance reports"
      ],
      technologies: ["Monitoring Tools", "Security Software", "Cloud Hosting", "CDN", "SSL"],
      timeline: "Ongoing",
      startingPrice: "2000/month"
    }
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We offer comprehensive web and mobile app development services designed to help businesses succeed in the digital landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <Card key={idx} className="group hover:shadow-glow transition-all duration-300 border-border/50 hover:border-primary/30 bg-card/80 backdrop-blur-sm h-full flex flex-col">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-black-foreground" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                  {service.details}
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground border-primary/30"
                      onClick={() => setSelectedService(idx)}
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-3 text-2xl">
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <service.icon className="w-6 h-6 text-black-foreground" />
                        </div>
                        {service.title}
                      </DialogTitle>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      {/* Description */}
                      <div>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          {service.details}
                        </p>
                      </div>

                      {/* Key Info */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded-lg bg-secondary/50">
                          <h4 className="font-semibold text-primary mb-2">Timeline</h4>
                          <p className="text-muted-foreground">{service.timeline}</p>
                        </div>
                        <div className="p-4 rounded-lg bg-secondary/50">
                          <h4 className="font-semibold text-primary mb-2">Starting Price</h4>
                          <p className="text-muted-foreground">{service.startingPrice}</p>
                        </div>
                        <div className="p-4 rounded-lg bg-secondary/50">
                          <h4 className="font-semibold text-primary mb-2">Technologies</h4>
                          <div className="flex flex-wrap gap-1">
                            {service.technologies.slice(0, 2).map((tech, techIdx) => (
                              <Badge key={techIdx} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                            {service.technologies.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{service.technologies.length - 2} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Features */}
                      <div>
                        <h4 className="font-semibold text-lg mb-4">What's Included</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {service.features.map((feature, featureIdx) => (
                            <div key={featureIdx} className="flex items-start gap-2">
                              <CheckCircle className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                              <span className="text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="font-semibold text-lg mb-4">Technologies We Use</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech, techIdx) => (
                            <Badge key={techIdx} variant="secondary" className="px-3 py-1">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;