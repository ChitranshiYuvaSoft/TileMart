import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignals = () => {
  const certifications = [
  {
    id: 1,
    icon: 'Shield',
    title: 'GST Compliant',
    description: 'Fully compliant with Indian GST regulations'
  },
  {
    id: 2,
    icon: 'Lock',
    title: 'Secure Data',
    description: 'Bank-grade encryption for your business data'
  },
  {
    id: 3,
    icon: 'Users',
    title: 'Trusted by 500+',
    description: 'Tile retailers across India'
  }];


  const testimonials = [
  {
    id: 1,
    name: 'Rajesh Patel',
    business: 'Patel Tiles, Mumbai',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1cabe8f03-1763301494979.png",
    avatarAlt: 'Professional headshot of Indian businessman Rajesh Patel wearing white shirt with warm smile',
    rating: 5,
    text: 'TileMart transformed our billing process. GST calculations are automatic and accurate.'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    business: 'Sharma Marble House, Delhi',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10cfc6bdd-1763300977058.png",
    avatarAlt: 'Professional headshot of Indian businesswoman Priya Sharma in blue traditional attire with confident expression',
    rating: 5,
    text: 'Inventory tracking is seamless. We always know our stock levels in real-time.'
  }];


  return (
    <div className="mt-8 md:mt-10 lg:mt-12 space-y-6 md:space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {certifications?.map((cert) =>
        <div
          key={cert?.id}
          className="flex flex-col items-center text-center p-4 md:p-5 bg-card rounded-lg border border-border">

            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
              <Icon name={cert?.icon} size={20} color="var(--color-primary)" />
            </div>
            <h3 className="text-sm md:text-base font-semibold text-card-foreground mb-1">
              {cert?.title}
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground">
              {cert?.description}
            </p>
          </div>
        )}
      </div>
      <div className="space-y-4">
        <h3 className="text-base md:text-lg font-heading font-semibold text-foreground text-center">
          Trusted by Indian Tile Retailers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials?.map((testimonial) =>
          <div
            key={testimonial?.id}
            className="bg-card rounded-lg border border-border p-4 md:p-5">

              <div className="flex items-start gap-3 mb-3">
                <Image
                src={testimonial?.avatar}
                alt={testimonial?.avatarAlt}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover flex-shrink-0" />

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm md:text-base font-semibold text-card-foreground truncate">
                    {testimonial?.name}
                  </h4>
                  <p className="text-xs md:text-sm text-muted-foreground truncate">
                    {testimonial?.business}
                  </p>
                </div>
                <div className="flex gap-0.5 flex-shrink-0">
                  {Array.from({ length: testimonial?.rating })?.map((_, i) =>
                <Icon key={i} name="Star" size={14} color="var(--color-accent)" className="fill-current" />
                )}
                </div>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
                "{testimonial?.text}"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default TrustSignals;