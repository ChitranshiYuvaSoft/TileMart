import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const QuickActionButton = ({ className = '' }) => {
  const navigate = useNavigate();

  const handleQuickBill = () => {
    navigate('/billing?mode=quick');
  };

  return (
    <>
      <Button
        variant="default"
        size="default"
        iconName="Zap"
        iconPosition="left"
        onClick={handleQuickBill}
        className={`hidden lg:flex ${className}`}
      >
        Quick Bill
      </Button>

      <button
        onClick={handleQuickBill}
        className="lg:hidden fixed bottom-6 right-6 w-14 h-14 bg-primary text-primary-foreground rounded-full elevation-4 flex items-center justify-center z-[100] hover:scale-110 transition-smooth"
        aria-label="Quick Bill"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      </button>
    </>
  );
};

export default QuickActionButton;