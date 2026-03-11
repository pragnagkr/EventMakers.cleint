import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronDown, 
  Calendar, 
  Users, 
  Activity, 
  Headphones,
  Heart,
  Briefcase,
  Cake,
  Mic,
  Monitor,
  UtensilsCrossed,
  Quote
} from 'lucide-react';

const Home = () => {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);
  const [eventCount, setEventCount] = useState(0);
  const [guestCount, setGuestCount] = useState(0);
  const [satisfactionCount, setSatisfactionCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (statsVisible) {
      const eventInterval = setInterval(() => {
        setEventCount((prev) => (prev < 500 ? prev + 10 : 500));
      }, 30);

      const guestInterval = setInterval(() => {
        setGuestCount((prev) => (prev < 10000 ? prev + 200 : 10000));
      }, 30);

      const satisfactionInterval = setInterval(() => {
        setSatisfactionCount((prev) => (prev < 98 ? prev + 2 : 98));
      }, 30);

      return () => {
        clearInterval(eventInterval);
        clearInterval(guestInterval);
        clearInterval(satisfactionInterval);
      };
    }
  }, [statsVisible]);

  const features = [
    {
      icon: Calendar,
      title: 'Seamless Planning',
      description: 'Drag-and-drop timelines and smart scheduling tools'
    },
    {
      icon: Users,
      title: 'Elite Vendor Network',
      description: 'Handpicked vendors and suppliers worldwide'
    },
    {
      icon: Activity,
      title: 'Live Guest Tracking',
      description: 'Real-time RSVPs, seating, and guest insights'
    },
    {
      icon: Headphones,
      title: 'White-Glove Support',
      description: 'Dedicated concierge team at every step'
    }
  ];

  const services = [
    {
      icon: Heart,
      title: 'Weddings',
      description: 'Bespoke ceremonies crafted with love',
      gradient: 'linear-gradient(135deg, #1a0a00, #2d1a00)',
      link: '/services'
    },
    {
      icon: Briefcase,
      title: 'Corporate Events',
      description: 'Conferences, launches, and summits',
      gradient: 'linear-gradient(135deg, #00001a, #0a0a1a)',
      link: '/services'
    },
    {
      icon: Mic,
      title: 'Concerts',
      description: 'Full production and artist management',
      gradient: 'linear-gradient(135deg, #0d001a, #1a0020)',
      link: '/services'
    }
  ];

  const testimonials = [
    {
      quote: 'Eventra made our wedding absolutely magical. Every detail was beyond perfect.',
      name: 'Priya Sharma',
      role: 'Bride'
    },
    {
      quote: 'Our annual summit was executed flawlessly. The team handled everything.',
      name: 'Rahul Mehta',
      role: 'CEO at TechCorp'
    },
    {
      quote: 'The concert was sold out and seamless. Will partner with Eventra again.',
      name: 'Aisha Khan',
      role: 'Event Director'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* SECTION 1 - HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gold opacity-6 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold opacity-4 blur-[100px] rounded-full" />
        
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center px-4 py-2 rounded-full border border-gold/30 bg-gold/5 mb-8"
          >
            <span className="text-gold text-sm font-medium">✦ The Premier Event Experience Platform</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display italic text-center leading-tight mb-6"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
          >
            Craft Events That<br />
            Leave the World<br />
            <span className="gold-gradient">Breathless.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-text-muted max-w-2xl mx-auto mb-8 text-lg"
          >
            From intimate gatherings to grand celebrations —<br />
            Eventra brings your vision to life with unmatched elegance.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/signup"
              className="px-8 py-3 text-bg bg-gradient-to-r from-gold to-gold-light rounded-full font-semibold hover:scale-105 transition-transform duration-200 hover:shadow-lg hover:shadow-gold/30"
            >
              Start Planning
            </Link>
            <Link
              to="/services"
              className="px-8 py-3 text-gold border border-gold rounded-full font-semibold hover:bg-gold hover:text-bg transition-all duration-200"
            >
              Explore Services
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <ChevronDown className="text-gold" size={24} />
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 - STATS */}
      <section ref={statsRef} className="bg-surface border-t border-b border-gold/10 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center divide-y md:divide-y-0 md:divide-x divide-gold/20">
            <div className="flex-1 text-center py-8 md:py-0">
              <div className="font-display text-4xl text-gold mb-2">
                {eventCount}+
              </div>
              <div className="text-text-muted text-sm uppercase tracking-wider">
                Events Crafted
              </div>
            </div>
            <div className="flex-1 text-center py-8 md:py-0">
              <div className="font-display text-4xl text-gold mb-2">
                {guestCount.toLocaleString()}+
              </div>
              <div className="text-text-muted text-sm uppercase tracking-wider">
                Guests Delighted
              </div>
            </div>
            <div className="flex-1 text-center py-8 md:py-0">
              <div className="font-display text-4xl text-gold mb-2">
                {satisfactionCount}%
              </div>
              <div className="text-text-muted text-sm uppercase tracking-wider">
                Satisfaction Rate
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - WHY EVENTRA */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-gold text-sm font-semibold uppercase tracking-wider mb-4">
              WHY CHOOSE US
            </div>
            <h2 className="font-display text-4xl mb-4">
              Unparalleled Event Excellence
            </h2>
            <p className="text-text-muted max-w-xl mx-auto">
              Experience the perfect blend of creativity, precision, and luxury
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-surface border border-gold/15 rounded-2xl p-6 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/20 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-xl p-3 mb-4">
                  <feature.icon className="text-gold" size={24} />
                </div>
                <h3 className="font-display text-xl text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-muted text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 - SERVICES PREVIEW */}
      <section className="bg-[#0D0D0D] py-28">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-gold text-sm font-semibold uppercase tracking-wider mb-4">
              WHAT WE OFFER
            </div>
            <h2 className="font-display italic text-4xl">
              Every Occasion, Perfected.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative min-h-[400px] rounded-2xl border border-gold/30 overflow-hidden group cursor-pointer"
                style={{ background: service.gradient }}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="relative p-8 h-full flex flex-col justify-between">
                  <div>
                    <service.icon className="text-gold mb-6" size={48} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-text-muted mb-4">
                      {service.description}
                    </p>
                    <Link
                      to={service.link}
                      className="text-gold hover:text-gold-light transition-colors inline-flex items-center"
                    >
                      Explore →
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 - TESTIMONIALS */}
      <section className="bg-surface py-28">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-gold text-sm font-semibold uppercase tracking-wider mb-4">
              CLIENT VOICES
            </div>
            <h2 className="font-display text-4xl">
              Words from Our Clients
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface border border-gold/15 rounded-2xl p-6"
              >
                <Quote className="text-gold opacity-40 mb-4" size={48} />
                <p className="font-display italic text-lg text-white mb-6">
                  {testimonial.quote}
                </p>
                <div className="border-t border-gold/20 pt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                      <span className="text-gold font-bold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-text-muted text-sm">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 - FINAL CTA */}
      <section className="py-28">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-gold/20 flex-1" />
            <h2 className="font-display italic text-5xl px-8">
              Your Perfect Event Starts Here.
            </h2>
            <div className="h-px bg-gold/20 flex-1" />
          </div>
          <p className="text-text-muted mb-8">
            Join hundreds of clients who trust Eventra.
          </p>
          <Link
            to="/signup"
            className="inline-block px-12 py-4 text-bg bg-gradient-to-r from-gold to-gold-light rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-200 hover:shadow-lg hover:shadow-gold/30"
          >
            Start Planning Now
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
