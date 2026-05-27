'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const customers = [
  { id: 1, logo: '/customer-logo-1.jpg', name: 'TechVision Industries' },
  { id: 2, logo: '/customer-logo-2.jpg', name: 'GlobalRetail Solutions' },
  { id: 3, logo: '/customer-logo-3.jpg', name: 'InnovateTech Corp' },
  { id: 4, logo: '/customer-logo-4.jpg', name: 'BuildRight Construction' },
  { id: 5, logo: '/customer-logo-5.jpg', name: 'FlavorMax Foods' },
];

export function CustomersCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % customers.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [autoPlay]);

  const goToPrevious = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + customers.length) % customers.length);
  };

  const goToNext = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % customers.length);
  };

  const getVisibleCustomers = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(customers[(currentIndex + i) % customers.length]);
    }
    return visible;
  };

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Partner with Alangroup, the logistics provider of choice for leading companies across industries.
          </p>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="flex gap-6 justify-center items-center">
            {/* Previous Button */}
            <button
              onClick={goToPrevious}
              className="absolute left-0 z-10 bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-full transition"
              aria-label="Previous customer"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Customer Cards */}
            <div className="flex gap-6 justify-center flex-1">
              {getVisibleCustomers().map((customer) => (
                <div
                  key={customer.id}
                  className="flex-1 max-w-xs bg-card rounded-lg p-8 shadow-md hover:shadow-lg transition text-center"
                >
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <Image
                      src={customer.logo}
                      alt={customer.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{customer.name}</h3>
                </div>
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={goToNext}
              className="absolute right-0 z-10 bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-full transition"
              aria-label="Next customer"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {customers.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setAutoPlay(false);
                  setCurrentIndex(index);
                }}
                className={`h-2 rounded-full transition ${
                  index === currentIndex ? 'bg-primary w-8' : 'bg-border w-2'
                }`}
                aria-label={`Go to customer ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
