import React from 'react';


interface HeaderProps {
  children?: React.ReactNode;
}

export function Header({ 
  children,
  
  ...props 
}: HeaderProps) {
  
  
  
  
  const className = `bg-blue-100 p-4 ${props.className || ''}`.trim();
  
  return (
    <header className={className} {...props}>
      
      
      {children}
    </header>
  );
}
