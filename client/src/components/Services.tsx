import { Home, Building2, Paintbrush, Hammer, Wrench, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const services = [
  {
    icon: Home,
    title: 'Residential Renovation',
    description: 'Transform your home with our expert residential renovation services. From kitchens to bathrooms, we create beautiful living spaces.',
  },
  {
    icon: Building2,
    title: 'Commercial Renovation',
    description: 'Elevate your business space with professional commercial renovations designed to impress clients and boost productivity.',
  },
  {
    icon: Paintbrush,
    title: 'Interior Design',
    description: 'Our talented designers bring creative vision and expert execution to every interior design project, large or small.',
  },
  {
    icon: Hammer,
    title: 'Custom Carpentry',
    description: 'Bespoke carpentry solutions crafted with precision. Custom cabinets, built-ins, and woodwork that perfectly fits your space.',
  },
  {
    icon: Wrench,
    title: 'Plumbing & Electrical',
    description: 'Complete plumbing and electrical services handled by licensed professionals ensuring safety and compliance.',
  },
  {
    icon: Lightbulb,
    title: 'Consulting & Planning',
    description: 'Expert consultation and project planning to bring your renovation vision to life on time and within budget.',
  },
];

function ServiceCard({ service, icon: Icon, index }: { service: typeof services[0]; icon: any; index: number }) {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <div
      ref={ref}
      className="transition-all duration-700"
      style={{
        transitionDelay: `${index * 100}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      }}
    >
      <Card className="hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer group overflow-visible h-full" data-testid={`card-service-${index}`}>
        <CardContent className="p-8">
          <div className="w-16 h-16 rounded-md bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-heading font-semibold text-2xl mb-3">
            {service.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {service.description}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Services() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive renovation solutions tailored to your unique needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ServiceCard
                key={index}
                service={service}
                icon={Icon}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
