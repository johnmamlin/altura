import { Link } from 'react-router-dom';
import { MoveRight } from 'lucide-react';

const HeroGallery = () => {
  const heroImages = [
    {
      src: '/altura-strategies/images/hero-healthcare.jpg',
      alt: 'Healthcare workers',
      title: 'Clinical Excellence',
      description: 'World-class healthcare delivery with compassion and expertise'
    },
    {
      src: '/altura-strategies/images/hero-team.jpg',
      alt: 'Professional team',
      title: 'Expert Team',
      description: 'Dedicated professionals committed to healthcare transformation'
    },
    {
      src: '/altura-strategies/images/hero-meeting.jpg',
      alt: 'Strategic meeting',
      title: 'Strategic Planning',
      description: 'Collaborative approach to healthcare policy implementation'
    }
  ];

  return (
    <div className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Our Healthcare Vision
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {heroImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{image.title}</h3>
                <p className="text-gray-300 mb-4">{image.description}</p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Learn More
                  <MoveRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroGallery;
