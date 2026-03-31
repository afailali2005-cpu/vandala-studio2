import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary';
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  href,
  onClick,
  children,
  className = '',
}) => {
  const baseClasses = 'px-7 py-3 rounded-full font-medium text-sm transition-colors whitespace-nowrap inline-block';

  const variantClasses = {
    primary: 'bg-vandala-red text-white hover:bg-vandala-red-dark shadow-md',
    secondary: 'bg-white text-vandala-black shadow-md hover:bg-gray-50',
    tertiary: 'bg-white text-vandala-black shadow-md shadow-inner hover:bg-gray-50',
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};
