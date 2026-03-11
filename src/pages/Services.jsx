import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Heart,
  Briefcase,
  Cake,
  Mic,
  Monitor,
  UtensilsCrossed,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: 'Wedding Planning',
      description: 'Bespoke ceremonies crafted with love and precision. From intimate vows to grand celebrations.',
      features: ['Venue Selection', 'Vendor Coordination', 'Timeline Management', 'Day-of Coordination']
    },
    {
      icon: Briefcase,
      title: 'Corporate Events',
      description: 'Conferences, launches, and summits that impress. Professional execution with creative flair.',
      features: ['Conference Planning', 'Product Launches', 'Award Ceremonies', 'Team Building']
    },
    {
      icon: Cake,
      title: 'Birthday Celebrations',
      description: 'Milestone parties tailored to every age and style. Making memories that last a lifetime.',
      features: ['Theme Parties', 'Entertainment', 'Catering', 'Decor Design']
    },
    {
      icon: Mic,
      title: 'Concerts & Live Shows',
      description: 'Full production, artist management, and crowd control. Unforgettable live experiences.',
      features: ['Artist Booking', 'Sound & Lighting', 'Security Management', 'Ticketing Solutions']
    },
    {
      icon: Monitor,
      title: 'Virtual Events',
      description: 'Seamless digital experiences for global audiences. Connecting people across boundaries.',
      features: ['Live Streaming', 'Virtual Platforms', 'Interactive Features', 'Technical Support']
    },
    {
      icon: UtensilsCrossed,
      title: 'Catering & Décor',
      description: 'Curated menus and stunning venue transformations. Culinary excellence meets visual artistry.',
      features: ['Custom Menus', 'Table Settings', 'Floral Design', 'Ambiance Creation']
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold opacity-4 blur-[150px] rounded-full" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-text-muted mb-6"
          >
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span className="mx-2">→</span>
            <span className="text-gold">Services</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display italic text-6xl mb-6"
          >
            Our Services
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-text-muted text-xl max-w-2xl mx-auto"
          >
            Every event is a masterpiece waiting to be created.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: '0 20px 40px rgba(201, 168, 76, 0.2)'
                }}
                className="bg-surface border border-gold/15 rounded-2xl p-8 hover:border-gold/50 transition-all duration-300 group"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-gold/10 rounded-2xl p-4 mb-6 group-hover:bg-gold/20 transition-colors">
                  <service.icon className="text-gold" size={32} />
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl text-white mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <span className="text-text-muted text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  to="/signup"
                  className="inline-flex items-center text-gold hover:text-gold-light transition-colors group/link"
                >
                  <span className="mr-2">Book Now</span>
                  <ArrowRight 
                    size={16} 
                    className="transform group-hover/link:translate-x-1 transition-transform" 
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="bg-surface border-t border-gold/20 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="font-display text-3xl mb-4">
            Have something unique in mind?
          </h3>
          <p className="text-text-muted mb-8">
            Let's create something extraordinary together. Our team is ready to bring your vision to life.
          </p>
          <Link
            to="/signup"
            className="inline-block px-8 py-3 text-bg bg-gradient-to-r from-gold to-gold-light rounded-full font-semibold hover:scale-105 transition-transform duration-200 hover:shadow-lg hover:shadow-gold/30"
          >
            Let's Create Together
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

export default Services;
