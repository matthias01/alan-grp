import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-lg font-bold mb-4">Alangroup</h4>
            <p className="text-primary-foreground/80">
              Your trusted partner in logistics and transportation solutions.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="hover:text-accent transition">
                Home
              </Link>
              <Link href="/about" className="hover:text-accent transition">
                About
              </Link>
              <Link href="/services" className="hover:text-accent transition">
                Services
              </Link>
              <Link href="/contact" className="hover:text-accent transition">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <p className="text-primary-foreground/80 mb-2">Email: operations@alangrp.com</p>
            <p className="text-primary-foreground/80">Phone: +1 (555) 123-4567</p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <p className="text-center text-primary-foreground/80">
            &copy; {currentYear} Alangroup. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
