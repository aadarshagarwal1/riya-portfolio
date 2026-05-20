import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Building2, MapPin, Calendar, TrendingUp } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "Boots",
      position: "Assistant Manager | Talent Acquisition & Team Development",
      location: "Ireland",
      duration: "July 2025 – April 2026",
      logo: "B",
      achievements: [
        {
          impact: "90-95% team coverage",
          description: "Filled urgent staffing gaps by recruiting and onboarding 20+ hires, achieving 90-95% team coverage and improving morale."
        },
        {
          impact: "Optimized workforce planning",
          description: "Maintained sales targets by optimizing workforce planning, ensuring staff were not overstretched during peak periods."
        },
        {
          impact: "Accelerated new hire ramp-up",
          description: "Accelerated new hire ramp-up by leading onboarding and training, reducing time-to-productivity for 20+ employees."
        },
        {
          impact: "15-member team development",
          description: "Developed and coached a 15-member team, increasing productivity and service consistency across tenured and new staff."
        },
        {
          impact: "100% HR policy compliance",
          description: "Ensured 100% HR policy compliance while resolving employee queries, fostering a positive and supportive work environment."
        },
        {
          impact: "Targeted coaching & feedback",
          description: "Enhanced integration and performance of new and underperforming team members through targeted coaching and feedback."
        }
      ],
      technologies: ["Talent Acquisition", "Onboarding", "Team Development", "Workforce Planning", "HR Compliance"]
    },
    {
      company: "Sports Direct",
      position: "Supervisor",
      location: "Ireland",
      duration: "March 2024 – May 2025",
      logo: "SD",
      achievements: [
        {
          impact: "Improved team integration",
          description: "Facilitated onboarding and training for new hires, improving team integration and operational readiness."
        },
        {
          impact: "Strengthened team cohesion",
          description: "Resolved employee queries as primary contact, strengthening team cohesion and morale."
        },
        {
          impact: "Optimized staff allocation",
          description: "Coordinated workforce and shift planning during peak trading, optimizing staff allocation for high-traffic periods."
        },
        {
          impact: "Consistent performance standards",
          description: "Delivered on-the-job coaching to team members, driving consistent performance and adherence to standards."
        },
        {
          impact: "Full compliance adherence",
          description: "Upheld company policies and health & safety standards, ensuring full compliance."
        }
      ],
      technologies: ["Team Supervision", "Onboarding", "Shift Planning", "Coaching", "Health & Safety"]
    },
    {
      company: "Vkraft Software Services",
      position: "Human Resources Assistant",
      location: "India",
      duration: "September 2022 – August 2023",
      logo: "V",
      achievements: [
        {
          impact: "20+ positions filled",
          description: "Recruited candidates for technical and non-technical roles by managing end-to-end hiring for 20+ positions, ensuring an exceptional candidate experience."
        },
        {
          impact: "Accelerated new hire integration",
          description: "Led onboarding initiatives, including FTP Foundation Training, accelerating new hire integration into technical and cultural environment."
        },
        {
          impact: "27% HRIS efficiency increase",
          description: "Optimized HRIS operations using GreyHR, increasing payroll and leave tracking efficiency by 27%."
        },
        {
          impact: "Improved retention",
          description: "Implemented employee engagement and well-being strategies with senior stakeholders, organizing HR events that improved retention."
        },
        {
          impact: "High-performance culture",
          description: "Supported HRBP in employee relations and performance management, maintaining a high-performance culture and best practice adherence."
        },
        {
          impact: "Automated HR workflows",
          description: "Enhanced recruitment protocols and automated workflows, increasing operational efficiency in HR processes."
        }
      ],
      technologies: ["End-to-End Recruitment", "GreyHR", "Employee Engagement", "HRBP Support", "Workflow Automation"]
    }
  ];

  return (
    <section id="experience" className="py-24 px-4 bg-gray-900">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Work <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Driving talent acquisition, team development, and organizational growth 
            across high-volume retail and tech environments.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all">
              <CardHeader className="pb-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-2xl font-bold text-background shadow-lg">
                      {exp.logo}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{exp.position}</h3>
                      <div className="flex items-center gap-2 text-primary font-semibold text-lg">
                        <Building2 className="w-4 h-4" />
                        {exp.company}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col lg:items-end gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Key Achievements */}
                <div className="relative">
                  {/* Desktop: Normal stacked layout */}
                  <div className="hidden md:block space-y-4">
                    {exp.achievements.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex gap-4 p-4 bg-background/50 rounded-lg border border-primary/10">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                            <TrendingUp className="w-4 h-4 text-primary" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="text-primary font-semibold text-lg">
                            {achievement.impact}
                          </div>
                          <p className="text-muted-foreground leading-relaxed">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mobile: Carousel layout */}
                  <div className="md:hidden">
                    <Carousel
                      opts={{
                        align: "start",
                        loop: true,
                      }}
                      className="w-full"
                    >
                      <CarouselContent className="-ml-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <CarouselItem key={achIndex} className="pl-2 basis-full">
                            <div className="flex gap-4 p-4 bg-background/50 rounded-lg border border-primary/10">
                              <div className="flex-shrink-0 mt-1">
                                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                                  <TrendingUp className="w-4 h-4 text-primary" />
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="text-primary font-semibold text-lg">
                                  {achievement.impact}
                                </div>
                                <p className="text-muted-foreground leading-relaxed">
                                  {achievement.description}
                                </p>
                              </div>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="left-2" />
                      <CarouselNext className="right-2" />
                    </Carousel>
                    
                    {/* Mobile Navigation Dots */}
                    <div className="flex justify-center gap-2 mt-4">
                      {exp.achievements.map((_, achIndex) => (
                        <div
                          key={achIndex}
                          className="w-2 h-2 rounded-full bg-muted-foreground/30"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Technologies Used */}
                <div className="pt-4 border-t border-border">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;