import { ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImg from '@assets/generated_images/Luxury_renovated_home_hero_03b4d819.png';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-32 text-center">
        <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-8xl text-white mb-6 leading-tight">
          Transform Your Space<br />With Expert Craftsmanship
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
          Haiti's premier renovation firm in Port-au-Prince, dedicated to bringing your vision to life with exceptional quality and attention to detail
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={() => scrollToSection('contact')}
            className="gap-2 text-lg px-8 py-6 min-h-14"
            data-testid="button-hero-quote"
          >
            Get Free Quote
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('portfolio')}
            className="gap-2 text-lg px-8 py-6 min-h-14 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            data-testid="button-hero-portfolio"
          >
            View Our Work
          </Button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
