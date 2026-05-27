import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function About() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About Alangroup</h1>
            <p className="text-lg text-primary-foreground/90">
              Leading the logistics industry with innovation, reliability, and customer-focused solutions.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Founded with a vision to revolutionize the logistics industry, Alangroup has grown to become a trusted
                partner for businesses nationwide. With years of experience and a commitment to excellence, we provide
                comprehensive logistics solutions.
              </p>
              <p className="text-muted-foreground">
                Our team of dedicated professionals works tirelessly to ensure your cargo reaches its destination safely,
                on time, and in perfect condition.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Values</h2>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground">
                    <strong>Reliability</strong> - Consistent, dependable service you can count on
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground">
                    <strong>Innovation</strong> - Cutting-edge technology and practices
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground">
                    <strong>Safety</strong> - Highest standards in cargo and personnel safety
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foregroup">
                    <strong>Excellence</strong> - Commitment to quality in everything we do
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-secondary/10 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <p className="text-muted-foreground">Active Clients</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">10k+</div>
                <p className="text-muted-foreground">Shipments Annually</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <p className="text-muted-foreground">Fleet Vehicles</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <p className="text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
