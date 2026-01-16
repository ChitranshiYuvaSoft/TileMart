import React, { useRef, useEffect } from 'react';

const OTPInput = ({ length = 6, value, onChange, error, disabled }) => {
  const inputRefs = useRef([]);

  useEffect(() => {
    if (inputRefs?.current?.[0]) {
      inputRefs?.current?.[0]?.focus();
    }
  }, []);

  const handleChange = (index, e) => {
    const val = e?.target?.value;
    
    if (!/^\d*$/?.test(val)) return;

    const newOTP = value?.split('');
    newOTP[index] = val?.slice(-1);
    const newValue = newOTP?.join('');
    
    onChange(newValue);

    if (val && index < length - 1) {
      inputRefs?.current?.[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e?.key === 'Backspace') {
      if (!value?.[index] && index > 0) {
        inputRefs?.current?.[index - 1]?.focus();
      }
    } else if (e?.key === 'ArrowLeft' && index > 0) {
      inputRefs?.current?.[index - 1]?.focus();
    } else if (e?.key === 'ArrowRight' && index < length - 1) {
      inputRefs?.current?.[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e?.preventDefault();
    const pastedData = e?.clipboardData?.getData('text/plain')?.slice(0, length);
    
    if (!/^\d+$/?.test(pastedData)) return;
    
    onChange(pastedData?.padEnd(length, ''));
    
    const nextIndex = Math.min(pastedData?.length, length - 1);
    inputRefs?.current?.[nextIndex]?.focus();
  };

  return (
    <div>
      <label className="block text-sm font-medium text-card-foreground mb-3">
        One-Time Password
      </label>
      <div className="flex gap-2 md:gap-3 lg:gap-4 justify-center">
        {Array.from({ length })?.map((_, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value?.[index] || ''}
            onChange={(e) => handleChange(index, e)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            disabled={disabled}
            className={`w-10 h-12 md:w-12 md:h-14 lg:w-14 lg:h-16 text-center text-lg md:text-xl lg:text-2xl font-semibold rounded-lg border-2 transition-smooth ${
              error
                ? 'border-error bg-error/5 text-error' :'border-border bg-input text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            aria-label={`OTP digit ${index + 1}`}
          />
        ))}
      </div>
      {error && (
        <p className="mt-2 text-sm text-error flex items-center gap-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
};

export default OTPInput;