import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const Protfoilo = () => {
  const projects = [
    {
      title: "TechCorp E-commerce Platform",
      description: "A complete e-commerce solution with modern design, payment integration, and admin dashboard for a growing tech retailer.",
      metrics: [
        { label: "Page Load Speed", value: "2.1s" },
        { label: "Conversion Rate", value: "+45%" },
        { label: "Monthly Users", value: "25,000+" },
        { label: "Mobile Traffic", value: "70%" }
      ],
      technologies: ["React", "Node.js", "MongoDB", "Stripe API", "AWS"],
      timeline: "6 months",
      result: "45% increase in sales",
      category: "E-commerce",
      featured: true
    },
    {
      title: "FitLife Mobile App",
      description: "Cross-platform fitness tracking app with workout plans, nutrition tracking, and social features.",
      metrics: [
        { label: "Downloads", value: "50K+" },
        { label: "User Rating", value: "4.8/5" },
        { label: "Daily Active Users", value: "12K+" }
      ],
      technologies: ["React Native", "Firebase"],
      timeline: "4 months",
      result: "50K+ downloads in 3 months",
      category: "Mobile App"
    },
    {
      title: "RestaurantPro Management System",
      description: "Complete restaurant management system with POS, inventory, staff scheduling, and customer analytics.",
      metrics: [
        { label: "Order Processing", value: "+60%" },
        { label: "Customer Satisfaction", value: "95%" },
        { label: "Waste Reduction", value: "30%" }
      ],
      technologies: ["React", "Express.js", "PostgreSQL"],
      timeline: "5 months",
      result: "60% faster order processing",
      category: "Business"
    },
    {
      title: "MedConnect Telemedicine Platform",
      description: "Secure telemedicine platform connecting patients with healthcare providers through video consultations.",
      metrics: [
        { label: "Consultations", value: "10K+" },
        { label: "Patient Satisfaction", value: "98%" },
        { label: "Response Time", value: "<2min" }
      ],
      technologies: ["HIPAA Compliance", "WebRTC"],
      timeline: "7 months",
      result: "98% patient satisfaction",
      category: "Healthcare"
    },
    {
      title: "EduLearn Learning Management System",
      description: "Modern LMS with interactive courses, progress tracking, and certification management for educational institutions.",
      metrics: [
        { label: "Student Engagement", value: "+80%" },
        { label: "Course Completion", value: "92%" },
        { label: "Platform Uptime", value: "99.9%" }
      ],
      technologies: ["Vue.js", "Laravel", "MySQL"],
      timeline: "6 months",
      result: "80% increase in engagement",
      category: "Education"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Work</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our successful web and mobile app projects across various industries and see how we've helped businesses grow with digital solutions.
          </p>
        </div>

        {/* Featured Project */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="text-primary bg-primary/10 border-primary/20">
              Featured Project
            </Badge>
          </div>
          
          <Card className="border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 shadow-glow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl md:text-3xl mb-4">{projects[0].title}</CardTitle>
              <CardDescription className="text-lg max-w-2xl mx-auto">
                {projects[0].description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                {projects[0].metrics.map((metric, idx) => (
                  <div key={idx} className="text-center p-4 rounded-lg bg-secondary/50">
                    <div className="text-2xl md:text-3xl font-bold text-primary mb-2">
                      {metric.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Technologies */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {projects[0].technologies.map((tech, idx) => (
                    <Badge key={idx} variant="outline" className="border-primary/30">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex gap-8">
                  <div>
                    <span className="text-sm text-muted-foreground">Timeline</span>
                    <div className="font-semibold">{projects[0].timeline}</div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Key Result</span>
                    <div className="font-semibold text-primary">{projects[0].result}</div>
                  </div>
                </div>
                <Button className="bg-gradient-black text-black hover:opacity-90">
                  View Full Case Study
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(1).map((project, idx) => (
            <Card key={idx} className="group hover:shadow-glow transition-all duration-300 border-border/50 hover:border-primary/30">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                    {project.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{project.timeline}</span>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors leading-tight">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-3 gap-3 mb-3">
                  {project.metrics.map((metric, metricIdx) => (
                    <div key={metricIdx} className="text-center p-2 rounded bg-secondary/30">
                      <div className="text-sm font-bold text-primary">{metric.value}</div>
                      <div className="text-xs text-muted-foreground leading-tight">{metric.label}</div>
                    </div>
                  ))}
                </div>
                
                <div className="mb-3">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {project.technologies.map((tech, techIdx) => (
                      <Badge key={techIdx} variant="secondary" className="text-xs px-2 py-1">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="text-xs text-primary font-medium">{project.result}</div>
                  <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground text-xs px-3 py-1">
                    View Project
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Protfoilo;
