
import React from 'react';
import { cn } from '@/lib/utils';

interface DomainListProps {
  domains: string[];
  className?: string;
}

const DomainList: React.FC<DomainListProps> = ({ domains, className }) => {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full", className)}>
      {domains.map((domain, index) => (
        <div 
          key={domain} 
          className="domain-item text-white text-2xl md:text-3xl lg:text-4xl font-bold p-4 rounded-md backdrop-blur-sm bg-black/10 hover:bg-black/20 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 animate-scale-in opacity-0"
          style={{ 
            animationDelay: `${index * 50}ms`,
            textShadow: '0 0 20px rgba(255,255,255,0.5)'
          }}
        >
          {domain}
        </div>
      ))}
    </div>
  );
};

export default DomainList;
