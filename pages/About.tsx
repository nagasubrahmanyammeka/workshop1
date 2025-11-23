import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Target, Eye, Heart, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower farmers and agricultural stakeholders through technology, creating transparent and efficient marketplaces.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'A connected agricultural ecosystem where every farmer has access to fair markets and modern resources.',
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Transparency, fairness, innovation, and sustainable growth for all members of the agricultural community.',
    },
    {
      icon: Users,
      title: 'Our Community',
      description: 'Building a strong network of farmers, buyers, and vendors working together for mutual prosperity.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-primary to-primary-light text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              About AgriConnect
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Transforming agriculture through digital innovation and community connection
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="prose prose-lg max-w-none"
        >
          <h2 className="font-heading text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            AgriConnect was born from a simple observation: farmers and buyers needed a better way to connect. 
            Traditional agricultural markets often involve multiple intermediaries, leading to reduced profits for farmers 
            and higher prices for buyers.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We created AgriConnect to bridge this gap, providing a digital platform where farmers can directly reach 
            buyers, access modern farming equipment, and receive expert guidance. Our platform eliminates unnecessary 
            middlemen while ensuring fair prices and quality assurance for all parties.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Today, we're proud to serve thousands of farmers, buyers, and vendors across the country, creating a more 
            transparent, efficient, and sustainable agricultural ecosystem.
          </p>
        </motion.div>
      </div>

      {/* Values */}
      <div className="bg-muted/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl font-bold mb-4">What Drives Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core principles guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <value.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-semibold mb-2">{value.title}</h3>
                        <p className="text-muted-foreground">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '1,000+', label: 'Active Farmers' },
              { value: '500+', label: 'Verified Buyers' },
              { value: '50+', label: 'Equipment Vendors' },
              { value: '10,000+', label: 'Transactions' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
