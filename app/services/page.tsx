import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ServiceCard } from '@/components/service-card';
import { Truck, Package, Warehouse, Navigation } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Truck size={48} />,
      title: 'Haulage Services',
      description:
        'Specialized equipment and heavy load transportation. We handle excavators, construction machinery, industrial equipment, and oversized cargo with precision handling and secure fastening.',
    },
    {
      icon: <Package size={48} />,
      title: 'Supply Chain Solutions',
      description:
        'End-to-end supply chain management including procurement, inventory optimization, logistics planning, and distribution. Reduce costs while improving efficiency.',
    },
    {
      icon: <Warehouse size={48} />,
      title: 'Warehousing & Storage',
      description:
        'Modern warehouse facilities with climate control, security systems, and inventory management. Our strategically located warehouses ensure quick access and efficient distribution.',
    },
    {
      icon: <Navigation size={48} />,
      title: 'Road Transportation',
      description:
        'Reliable trucking fleet services for local, regional, and national deliveries. Real-time tracking, professional drivers, and on-time delivery guarantees.',
    },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Services</h1>
            <p className="text-lg text-primary-foreground/90">
              Comprehensive logistics solutions designed to meet every aspect of your supply chain needs.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>

          {/* Additional Info */}
          <div className="bg-secondary/10 rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">Why Choose Alangroup?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Experience & Expertise</h3>
                <p className="text-muted-foreground">
                  With 15+ years in the logistics industry, our team has the knowledge and experience to handle any
                  logistics challenge.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Modern Fleet</h3>
                <p className="text-muted-foreground">
                  Our well-maintained fleet of modern vehicles ensures reliability, safety, and timely delivery of your
                  cargo.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Technology Driven</h3>
                <p className="text-muted-foreground">
                  Advanced tracking systems, real-time monitoring, and digital documentation for transparency and
                  efficiency.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Customer Support</h3>
                <p className="text-muted-foreground">
                  Dedicated customer service team available 24/7 to address your concerns and provide assistance.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
