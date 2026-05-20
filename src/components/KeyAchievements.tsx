import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { TrendingUp, DollarSign, Clock, Users, Zap, Target } from "lucide-react";

const KeyAchievements = () => {
  const achievements = [
    {
      title: "20+ Hires Recruited & Onboarded",
      description: "Filled urgent staffing gaps at Boots by recruiting and onboarding 20+ hires, achieving 90-95% team coverage and significantly improving morale.",
      icon: <Users className="w-8 h-8" />,
      company: "Boots",
      category: "Talent Acquisition",
      gradient: "from-green-500 to-emerald-500",
      metrics: ["20+ Hires", "90-95% Coverage", "Improved Morale"]
    },
    {
      title: "15-Member Team Development",
      description: "Developed and coached a 15-member team at Boots, increasing productivity and service consistency across tenured and new staff.",
      icon: <TrendingUp className="w-8 h-8" />,
      company: "Boots",
      category: "Team Development",
      gradient: "from-blue-500 to-cyan-500",
      metrics: ["15 Members", "Increased Productivity", "Service Consistency"]
    },
    {
      title: "27% HRIS Efficiency Increase",
      description: "Optimized HRIS operations using GreyHR at Vkraft, increasing payroll and leave tracking efficiency by 27%.",
      icon: <Zap className="w-8 h-8" />,
      company: "Vkraft Software Services",
      category: "Process Optimization",
      gradient: "from-purple-500 to-pink-500",
      metrics: ["27% Efficiency Gain", "GreyHR", "Payroll Optimization"]
    },
    {
      title: "End-to-End Recruitment for 20+ Roles",
      description: "Managed full-cycle recruitment for technical and non-technical roles at Vkraft, ensuring an exceptional candidate experience throughout.",
      icon: <Target className="w-8 h-8" />,
      company: "Vkraft Software Services",
      category: "Recruitment",
      gradient: "from-orange-500 to-red-500",
      metrics: ["20+ Roles Filled", "Full-Cycle Hiring", "Candidate Experience"]
    },
    {
      title: "100% HR Policy Compliance",
      description: "Ensured 100% HR policy compliance at Boots while resolving employee queries, fostering a positive and supportive work environment.",
      icon: <DollarSign className="w-8 h-8" />,
      company: "Boots",
      category: "Compliance",
      gradient: "from-indigo-500 to-blue-500",
      metrics: ["100% Compliance", "Employee Relations", "Positive Environment"]
    },
    {
      title: "Employee Engagement & Retention",
      description: "Implemented employee engagement and well-being strategies with senior stakeholders at Vkraft, organizing HR events that improved retention.",
      icon: <Clock className="w-8 h-8" />,
      company: "Vkraft Software Services",
      category: "Employee Engagement",
      gradient: "from-teal-500 to-green-500",
      metrics: ["Engagement Strategy", "HR Events", "Improved Retention"]
    }
  ];

  const getGradientClasses = (gradient: string) => {
    return `bg-gradient-to-br ${gradient}`;
  };

  return (
    <section id="achievements" className="py-24 px-4 bg-gray-900">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Key <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Measurable impact delivered through strategic talent acquisition, 
            team development, and data-driven HR practices.
          </p>
        </div>

        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {achievements.map((achievement, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all group overflow-hidden h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 rounded-xl ${getGradientClasses(achievement.gradient)} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {achievement.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {achievement.company}
                            </Badge>
                          </div>
                          <h3 className="text-xl font-bold text-foreground group-hover:text-gradient transition-colors">
                            {achievement.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {achievement.description}
                      </p>

                      {/* Key Metrics */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-foreground">Key Metrics</h4>
                        <div className="flex flex-wrap gap-2">
                          {achievement.metrics.map((metric, metricIndex) => (
                            <Badge key={metricIndex} variant="outline" className="text-xs">
                              {metric}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 md:left-4" />
            <CarouselNext className="right-2 md:right-4" />
          </Carousel>
          
          {/* Mobile Navigation Dots */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {achievements.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-muted-foreground/30"
              />
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16">
          <Card className="card-gradient border-primary/20 shadow-elevated">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">20+</div>
                  <div className="text-sm text-muted-foreground">Roles Recruited</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">95%</div>
                  <div className="text-sm text-muted-foreground">Team Coverage</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">27%</div>
                  <div className="text-sm text-muted-foreground">HRIS Efficiency</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">15</div>
                  <div className="text-sm text-muted-foreground">Team Members Led</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default KeyAchievements;
