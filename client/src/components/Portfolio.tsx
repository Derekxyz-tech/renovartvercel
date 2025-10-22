import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import kitchenBefore from '@assets/generated_images/Kitchen_before_renovation_597fd93b.png';
import kitchenAfter from '@assets/generated_images/Kitchen_after_renovation_52a61e2a.png';
import bathroomBefore from '@assets/generated_images/Bathroom_before_renovation_bd85be7a.png';
import bathroomAfter from '@assets/generated_images/Bathroom_after_renovation_b143edec.png';
import officeBefore from '@assets/generated_images/Office_before_renovation_14259109.png';
import officeAfter from '@assets/generated_images/Office_after_renovation_64bd2f57.png';

const projects = [
  {
    title: 'Modern Kitchen Renovation',
    location: 'Pétionville',
    type: 'Residential',
    before: kitchenBefore,
    after: kitchenAfter,
  },
  {
    title: 'Luxury Bathroom Remodel',
    location: 'Port-au-Prince',
    type: 'Residential',
    before: bathroomBefore,
    after: bathroomAfter,
  },
  {
    title: 'Commercial Office Space',
    location: 'Delmas',
    type: 'Commercial',
    before: officeBefore,
    after: officeAfter,
  },
];

function BeforeAfterSlider({ before, after, title }: { before: string; after: string; title: string }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden rounded-md cursor-ew-resize select-none"
      onMouseMove={handleMouseMove}
      data-testid={`slider-${title}`}
    >
      <img src={after} alt={`${title} - After`} className="absolute inset-0 w-full h-full object-cover" />
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={before} alt={`${title} - Before`} className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground absolute left-1" />
          <ChevronRight className="w-4 h-4 text-foreground absolute right-1" />
        </div>
      </div>
      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-sm font-medium">
        Before
      </div>
      <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded text-sm font-medium">
        After
      </div>
    </div>
  );
}

export default function Portfolio() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Our Portfolio
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            See the transformations we've created for our clients across Haiti
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" data-testid="button-view-all-projects">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <div
      ref={ref}
      className={`transition-all duration-700`}
      style={{
        transitionDelay: `${index * 100}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      }}
    >
      <Card className="overflow-hidden" data-testid={`card-project-${index}`}>
              <BeforeAfterSlider before={project.before} after={project.after} title={project.title} />
              <div className="p-6">
                <h3 className="font-heading font-semibold text-xl mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span data-testid={`text-location-${index}`}>{project.location}</span>
                  <span>•</span>
                  <span data-testid={`text-type-${index}`}>{project.type}</span>
                </div>
              </div>
            </Card>
    </div>
  );
}
