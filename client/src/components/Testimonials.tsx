import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const testimonials = [
  {
    name: 'Marie Dubois',
    role: 'Homeowner',
    project: 'Kitchen Renovation',
    text: 'RenovArt transformed our outdated kitchen into a stunning modern space. Their attention to detail and professionalism exceeded our expectations. Highly recommended!',
    initials: 'MD',
  },
  {
    name: 'Jean Baptiste',
    role: 'Business Owner',
    project: 'Office Renovation',
    text: 'The team at RenovArt delivered our commercial renovation on time and within budget. The quality of work is exceptional, and our clients love the new space.',
    initials: 'JB',
  },
  {
    name: 'Sophie Laurent',
    role: 'Homeowner',
    project: 'Full Home Remodel',
    text: 'From initial consultation to final walkthrough, RenovArt was professional and communicative. They turned our vision into reality with beautiful results.',
    initials: 'SL',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, isVisible } = useScrollAnimation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Don't just take our word for it
          </p>
        </div>

        <div
          ref={ref}
          className={`relative transition-all duration-700 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <Card className="overflow-visible" data-testid={`card-testimonial-${currentIndex}`}>
            <CardContent className="p-8 md:p-12">
              <Quote className="w-12 h-12 text-primary/20 mb-6" />
              <p className="text-xl md:text-2xl leading-relaxed mb-8 text-foreground">
                "{testimonials[currentIndex].text}"
              </p>
              <div className="flex items-center gap-4">
                <Avatar className="w-14 h-14">
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
                    {testimonials[currentIndex].initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-heading font-semibold text-lg" data-testid="text-testimonial-name">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {testimonials[currentIndex].role} • {testimonials[currentIndex].project}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              size="icon"
              variant="outline"
              onClick={goToPrev}
              data-testid="button-testimonial-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-primary w-8' : 'bg-border'
                  }`}
                  data-testid={`button-dot-${index}`}
                />
              ))}
            </div>
            <Button
              size="icon"
              variant="outline"
              onClick={goToNext}
              data-testid="button-testimonial-next"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
