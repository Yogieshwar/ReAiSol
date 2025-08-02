import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      quote: "ReAiSol transformed our retail analytics completely. The AI insights helped us increase sales by 40% in just 3 months. Their team is incredibly professional and the results speak for themselves.",
      author: "Sarah Johnson",
      role: "CTO, RetailTech Solutions",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b977?w=150&h=150&fit=crop&crop=face",
      initials: "SJ",
      rating: 5
    },
    {
      quote: "The healthcare AI assistant they built for us has improved our diagnosis accuracy to 95%. It's like having an expert consultant available 24/7. Absolutely game-changing technology.",
      author: "Dr. Michael Chen",
      role: "Chief Medical Officer, HealthAI",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      initials: "MC",
      rating: 5
    },
    {
      quote: "Their financial forecasting system is incredibly accurate. We're now making predictions 60% faster with much higher precision. This has given us a significant competitive advantage.",
      author: "Emily Rodriguez",
      role: "VP of Analytics, FinTech Corp",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      initials: "ER",
      rating: 5
    },
    {
      quote: "The manufacturing automation system reduced our operational costs by 30% while improving quality control. The ROI was immediate and substantial. Highly recommend ReAiSol!",
      author: "David Kim",
      role: "Operations Director, AutoTech Industries",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      initials: "DK",
      rating: 5
    },
    {
      quote: "Our customer service chatbot handles 80% of inquiries automatically with 98% satisfaction rate. Response times went from hours to seconds. Our customers love it!",
      author: "Lisa Thompson",
      role: "Customer Success Manager, ServicePro",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      initials: "LT",
      rating: 5
    },
    {
      quote: "The supply chain optimization solution increased our efficiency by 25% and reduced delivery times significantly. It's like they can see into the future of our logistics.",
      author: "James Wilson",
      role: "Logistics Manager, GlobalSupply Co",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      initials: "JW",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">What Our Clients Say</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what industry leaders have to say about their experience working with ReAiSol.
          </p>
        </div>

        {/* Testimonials Masonry Layout */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="break-inside-avoid mb-8 group hover:shadow-glow transition-all duration-300 border-border/80 hover:border-primary/30 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                {/* Star Rating */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-600 text-yellow-500" />
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                
                {/* Author */}
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4">
                <Star className="w-8 h-8 text-blackoreground" />
              </div>
              <div className="text-2xl font-bold text-primary mb-2">4.9/5</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16  bg-green-500 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-black-foreground">500+</span>
              </div>
              <div className="text-2xl font-bold text-primary mb-2">Happy Clients</div>
              <div className="text-muted-foreground">Across Industries</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16  bg-green-500 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-black-foreground">98%</span>
              </div>
              <div className="text-2xl font-bold text-primary mb-2">Satisfaction</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;