import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResendTimer = ({ showResend, onResend, loading }) => {
  const [countdown, setCountdown] = useState(30);

  useEffect(() => {
    if (!showResend && countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    } else if (showResend) {
      setCountdown(30);
    }
  }, [showResend, countdown]);

  if (showResend) {
    return (
      <div className="text-center">
        <p className="text-sm md:text-base text-muted-foreground mb-3">
          Didn't receive the code?
        </p>
        <Button
          type="button"
          variant="ghost"
          size="default"
          onClick={onResend}
          loading={loading}
          iconName="RefreshCw"
          iconPosition="left"
        >
          Resend OTP
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2 text-sm md:text-base text-muted-foreground">
      <Icon name="Clock" size={16} />
      <span>Resend OTP in {countdown}s</span>
    </div>
  );
};

export default ResendTimer;