import React from 'react';
import '../FlowingAwards.css';

export type PageContainerProps = {
  children: React.ReactNode;
  maxWidthClassName?: string; // e.g. 'max-w-6xl'
  className?: string;
};

const PageContainer: React.FC<PageContainerProps> = ({ children, maxWidthClassName = 'max-w-6xl', className = '' }) => {
  return (
    <main className={`container mx-auto px-6 py-16 ${className}`}>
      <div className={`${maxWidthClassName} mx-auto`}>{children}</div>
    </main>
  );
};

export default PageContainer;
