import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const Container: React.FC<ContainerProps> = ({ children, className = '', id }) => {
  return (
    <div
      id={id}
      className={`mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 w-full ${className}`}
    >
      {children}
    </div>
  );
};
export default Container;
