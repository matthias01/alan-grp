import { Header } from '@/components/header';
import { BannerSlider } from '@/components/banner-slider';
import { ServiceCard } from '@/components/service-card';
import { CustomersCarousel } from '@/components/customers-carousel';
import { Footer } from '@/components/footer';
import { Truck, Package, Warehouse, Navigation } from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: <Truck size={48} />,
      title: 'Haulage Services',
      description: 'Professional equipment and heavy load transportation with specialized handling for all cargo types.',
    },
    {
      icon: <Package size={48} />,
      title: 'Supply Chain Solutions',
      description: 'End-to-end supply chain management ensuring efficient logistics from source to destination.',
    },
    {
      icon: <Warehouse size={48} />,
      title: 'Warehousing & Storage',
      description: 'State-of-the-art warehousing facilities with secure storage and inventory management systems.',
    },
    {
      icon: <Navigation size={48} />,
      title: 'Road Transportation',
      description: 'Reliable trucking fleet services providing timely delivery across all regional and national routes.',
    },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Banner Slider */}
        <BannerSlider />

        {/* Services Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Logistics Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive logistics solutions tailored to meet your business needs with reliability and efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Logistics?</h2>
            <p className="text-lg mb-8 text-primary-foreground/90">
              Contact us today to discuss how Alangroup can optimize your supply chain and transportation needs.
            </p>
            <a
              href="/contact"
              className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded font-semibold transition"
            >
              Get in Touch
            </a>
          </div>
        </section>

        {/* Customers Carousel Section */}
        <CustomersCarousel />
      </main>
      <Footer />
    </>
  );
}
