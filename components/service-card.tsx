import { ReactNode } from 'react';

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg hover:border-primary transition duration-300">
      <div className="text-primary mb-4 flex justify-center">{icon}</div>
      <h3 className="text-xl font-bold text-foreground text-center mb-3">{title}</h3>
      <p className="text-muted-foreground text-center">{description}</p>
    </div>
  );
}
