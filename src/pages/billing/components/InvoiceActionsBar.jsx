import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const InvoiceActionsBar = ({ onSaveEstimate, onGenerateInvoice, onPrint, onShare, hasItems, selectedCustomer }) => {
  const [showShareOptions, setShowShareOptions] = useState(false);

  const handleShare = (method) => {
    onShare(method);
    setShowShareOptions(false);
  };

  const isDisabled = !hasItems || !selectedCustomer;

  return (
    <div className="bg-card border border-border rounded-[10px] p-4 md:p-6">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
        <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3">
          <Button
            variant="outline"
            size="default"
            iconName="FileText"
            iconPosition="left"
            onClick={onSaveEstimate}
            disabled={isDisabled}
            fullWidth
          >
            <span className="hidden md:inline">Save Estimate</span>
            <span className="md:hidden">Estimate</span>
          </Button>

          <Button
            variant="default"
            size="default"
            iconName="Receipt"
            iconPosition="left"
            onClick={onGenerateInvoice}
            disabled={isDisabled}
            fullWidth
          >
            <span className="hidden md:inline">Generate Invoice</span>
            <span className="md:hidden">Invoice</span>
          </Button>

          <Button
            variant="secondary"
            size="default"
            iconName="Printer"
            iconPosition="left"
            onClick={onPrint}
            disabled={isDisabled}
            fullWidth
          >
            <span className="hidden md:inline">Print PDF</span>
            <span className="md:hidden">Print</span>
          </Button>

          <div className="relative">
            <Button
              variant="success"
              size="default"
              iconName="Share2"
              iconPosition="left"
              onClick={() => setShowShareOptions(!showShareOptions)}
              disabled={isDisabled}
              fullWidth
            >
              <span className="hidden md:inline">Share</span>
              <span className="md:hidden">Share</span>
            </Button>

            {showShareOptions && (
              <>
                <div
                  className="fixed inset-0 z-[150]"
                  onClick={() => setShowShareOptions(false)}
                />
                <div className="absolute bottom-full left-0 right-0 lg:left-auto lg:right-0 lg:w-48 mb-2 bg-popover border border-border rounded-[10px] elevation-3 z-[151] overflow-hidden">
                  <button
                    onClick={() => handleShare('whatsapp')}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-smooth text-left"
                  >
                    <Icon name="MessageCircle" size={18} color="var(--color-success)" />
                    <span className="text-sm font-medium text-foreground">WhatsApp</span>
                  </button>
                  <button
                    onClick={() => handleShare('email')}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-smooth text-left border-t border-border"
                  >
                    <Icon name="Mail" size={18} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-foreground">Email</span>
                  </button>
                  <button
                    onClick={() => handleShare('download')}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-smooth text-left border-t border-border"
                  >
                    <Icon name="Download" size={18} color="var(--color-secondary)" />
                    <span className="text-sm font-medium text-foreground">Download</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {isDisabled && (
        <div className="mt-3 bg-warning/10 border border-warning/20 rounded-md p-3">
          <div className="flex items-start gap-2">
            <Icon name="AlertCircle" size={16} className="text-warning mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground">
              {!selectedCustomer ? 'Please select a customer to continue' : 'Add at least one item to the invoice'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceActionsBar;