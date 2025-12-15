import { LucideIcon } from 'lucide-react';

interface BenefitCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function BenefitCard({ icon: Icon, title, description }: BenefitCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow h-full flex flex-col">
      <div className="bg-accent w-12 h-12 rounded-lg flex items-center justify-center mb-4 flex-shrink-0">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="text-foreground mb-2 break-words">{title}</h3>
      <p className="text-muted-foreground break-words">{description}</p>
    </div>
  );
}