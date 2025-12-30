import React from 'react';


interface HeroProps {
  children?: React.ReactNode;
}

export function Hero({ 
  children,
  
  ...props 
}: HeroProps) {
  
  
  
  
  const className = `bg-gradient-to-r from-blue-500 to-purple-600 text-white py-16 px-4 ${props.className || ''}`.trim();
  
  return (
    <section className={className} {...props}>
      
      
      {children}
    </section>
  );
}
