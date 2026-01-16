import React from 'react';
import Icon from '../../../components/AppIcon';

const InvoiceSummary = ({ lineItems, invoiceDiscount }) => {
  const calculateSubtotal = () => {
    return lineItems?.reduce((sum, item) => {
      const itemAmount = item?.quantity * item?.rate;
      let discountedAmount = itemAmount;
      
      if (item?.discount?.value > 0) {
        if (item?.discount?.type === 'percentage') {
          discountedAmount -= (itemAmount * item?.discount?.value) / 100;
        } else {
          discountedAmount -= item?.discount?.value;
        }
      }
      
      return sum + discountedAmount;
    }, 0);
  };

  const calculateInvoiceDiscount = () => {
    const subtotal = calculateSubtotal();
    if (invoiceDiscount?.value > 0) {
      if (invoiceDiscount?.type === 'percentage') {
        return (subtotal * invoiceDiscount?.value) / 100;
      } else {
        return invoiceDiscount?.value;
      }
    }
    return 0;
  };

  const calculateGSTBreakdown = () => {
    const subtotal = calculateSubtotal();
    const invoiceDiscountAmount = calculateInvoiceDiscount();
    const amountAfterDiscount = subtotal - invoiceDiscountAmount;
    
    const gstBreakdown = {};
    
    lineItems?.forEach(item => {
      const itemAmount = item?.quantity * item?.rate;
      let discountedAmount = itemAmount;
      
      if (item?.discount?.value > 0) {
        if (item?.discount?.type === 'percentage') {
          discountedAmount -= (itemAmount * item?.discount?.value) / 100;
        } else {
          discountedAmount -= item?.discount?.value;
        }
      }
      
      const proportionalDiscount = (discountedAmount / subtotal) * invoiceDiscountAmount;
      const finalAmount = discountedAmount - proportionalDiscount;
      const gstAmount = (finalAmount * item?.gstRate) / 100;
      
      if (!gstBreakdown?.[item?.gstRate]) {
        gstBreakdown[item.gstRate] = {
          rate: item?.gstRate,
          taxableAmount: 0,
          cgst: 0,
          sgst: 0,
          total: 0
        };
      }
      
      gstBreakdown[item.gstRate].taxableAmount += finalAmount;
      gstBreakdown[item.gstRate].cgst += gstAmount / 2;
      gstBreakdown[item.gstRate].sgst += gstAmount / 2;
      gstBreakdown[item.gstRate].total += gstAmount;
    });
    
    return Object.values(gstBreakdown);
  };

  const calculateTotalGST = () => {
    const gstBreakdown = calculateGSTBreakdown();
    return gstBreakdown?.reduce((sum, item) => sum + item?.total, 0);
  };

  const calculateGrandTotal = () => {
    const subtotal = calculateSubtotal();
    const invoiceDiscountAmount = calculateInvoiceDiscount();
    const totalGST = calculateTotalGST();
    return subtotal - invoiceDiscountAmount + totalGST;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    })?.format(amount);
  };

  const gstBreakdown = calculateGSTBreakdown();

  return (
    <div className="bg-card border border-border rounded-[10px] p-4 md:p-6 space-y-4 md:space-y-6">
      <div className="flex items-center gap-2 pb-3 border-b border-border">
        <Icon name="Receipt" size={20} color="var(--color-primary)" />
        <h3 className="text-lg font-heading font-semibold text-foreground">Invoice Summary</h3>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-medium text-foreground">{formatCurrency(calculateSubtotal())}</span>
        </div>

        {invoiceDiscount?.value > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Invoice Discount ({invoiceDiscount?.type === 'percentage' ? `${invoiceDiscount?.value}%` : '₹'})
            </span>
            <span className="font-medium text-success">
              - {formatCurrency(calculateInvoiceDiscount())}
            </span>
          </div>
        )}

        <div className="pt-3 border-t border-border">
          <div className="text-sm font-medium text-foreground mb-3">GST Breakdown</div>
          {gstBreakdown?.length > 0 ? (
            <div className="space-y-2">
              {gstBreakdown?.map((gst, index) => (
                <div key={index} className="bg-muted/50 rounded-md p-3 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">GST @ {gst?.rate}%</span>
                    <span className="text-muted-foreground">{formatCurrency(gst?.taxableAmount)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>CGST ({gst?.rate / 2}%)</span>
                    <span>{formatCurrency(gst?.cgst)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>SGST ({gst?.rate / 2}%)</span>
                    <span>{formatCurrency(gst?.sgst)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-muted-foreground text-center py-2">
              No items added
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-sm pt-3 border-t border-border">
          <span className="text-muted-foreground">Total GST</span>
          <span className="font-medium text-foreground">{formatCurrency(calculateTotalGST())}</span>
        </div>
      </div>
      <div className="pt-4 border-t-2 border-border">
        <div className="flex items-center justify-between">
          <span className="text-base md:text-lg font-heading font-semibold text-foreground">Grand Total</span>
          <span className="text-xl md:text-2xl font-heading font-bold text-primary">
            {formatCurrency(calculateGrandTotal())}
          </span>
        </div>
      </div>
      <div className="bg-muted/50 rounded-md p-3 text-xs text-muted-foreground">
        <div className="flex items-start gap-2">
          <Icon name="Info" size={14} className="mt-0.5 flex-shrink-0" />
          <p>
            All amounts are in Indian Rupees (₹). GST is calculated as per applicable rates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvoiceSummary;