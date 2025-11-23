import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CloudSun, Sprout, FlaskConical, FileText, TrendingUp, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      icon: CloudSun,
      title: 'Weather Forecasting',
      description: 'Get accurate 7-day weather forecasts tailored to your location. Plan your farming activities with confidence.',
      features: ['Real-time weather updates', 'Rainfall predictions', 'Temperature trends', 'Storm alerts'],
    },
    {
      icon: Sprout,
      title: 'Crop Advisory',
      description: 'Expert guidance on crop selection, cultivation techniques, and pest management for optimal yields.',
      features: ['Crop recommendations', 'Seasonal advice', 'Pest control tips', 'Best practices'],
    },
    {
      icon: FlaskConical,
      title: 'Soil Testing',
      description: 'Professional soil analysis to determine nutrient levels and pH balance for better crop production.',
      features: ['Nutrient analysis', 'pH testing', 'Fertility assessment', 'Recommendations'],
    },
    {
      icon: FileText,
      title: 'Government Schemes',
      description: 'Stay informed about government subsidies, loans, and support programs available for farmers.',
      features: ['Subsidy information', 'Loan schemes', 'Application support', 'Eligibility criteria'],
    },
    {
      icon: TrendingUp,
      title: 'Market Intelligence',
      description: 'Real-time market prices, demand trends, and price forecasts to help you make informed selling decisions.',
      features: ['Price trends', 'Demand analysis', 'Market reports', 'Price alerts'],
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with fellow farmers, share experiences, and learn from agricultural experts in our community.',
      features: ['Discussion forums', 'Expert webinars', 'Success stories', 'Networking events'],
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
              Agricultural Services
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Comprehensive support services to help you succeed in modern agriculture
            </p>
          </motion.div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
