import { CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import teamImg from '@assets/generated_images/Renovation_team_at_work_d92e6fd6.png';

const values = [
  'Quality craftsmanship in every project',
  'Transparent communication throughout',
  'On-time and on-budget delivery',
  'Licensed and insured professionals',
  'Local expertise in Haiti',
  'Customer satisfaction guaranteed',
];

export default function About() {
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimation();
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div
            ref={leftRef}
            className={`transition-all duration-700 ${
              leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">
              About RenovArt
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Based in Port-au-Prince, Haiti, RenovArt is your trusted partner for transforming spaces with creativity and precision. With over 15 years of experience, we've built our reputation on exceptional craftsmanship and unwavering attention to detail.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our dedicated team of skilled professionals specializes in both residential and commercial renovations, bringing innovative solutions and timeless design to every project. We believe in enhancing the beauty and functionality of every space, ensuring quality results that truly stand the test of time.
            </p>

            <div className="space-y-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-3" data-testid={`value-${index}`}>
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            ref={rightRef}
            className={`transition-all duration-700 ${
              rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <Card className="overflow-hidden">
              <img
                src={teamImg}
                alt="RenovArt Team at Work"
                className="w-full h-full object-cover"
                data-testid="img-team"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
