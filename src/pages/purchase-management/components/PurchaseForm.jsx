import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PurchaseForm = ({ onSubmit, suppliers, products }) => {
  const [formData, setFormData] = useState({
    supplierId: '',
    invoiceNumber: '',
    invoiceDate: new Date()?.toISOString()?.split('T')?.[0],
    paymentTerms: '30',
    warehouse: 'main'
  });

  const [lineItems, setLineItems] = useState([
    { id: 1, productId: '', quantity: '', rate: '', gst: '18', discount: '0' }
  ]);

  const [invoiceFile, setInvoiceFile] = useState(null);

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLineItemChange = (id, field, value) => {
    setLineItems(prev => prev?.map(item => 
      item?.id === id ? { ...item, [field]: value } : item
    ));
  };

  const addLineItem = () => {
    const newId = Math.max(...lineItems?.map(item => item?.id), 0) + 1;
    setLineItems(prev => [...prev, { 
      id: newId, 
      productId: '', 
      quantity: '', 
      rate: '', 
      gst: '18', 
      discount: '0' 
    }]);
  };

  const removeLineItem = (id) => {
    if (lineItems?.length > 1) {
      setLineItems(prev => prev?.filter(item => item?.id !== id));
    }
  };

  const calculateLineTotal = (item) => {
    const quantity = parseFloat(item?.quantity) || 0;
    const rate = parseFloat(item?.rate) || 0;
    const discount = parseFloat(item?.discount) || 0;
    const gst = parseFloat(item?.gst) || 0;

    let subtotal = quantity * rate;
    const discountAmount = (subtotal * discount) / 100;
    const taxableAmount = subtotal - discountAmount;
    const gstAmount = (taxableAmount * gst) / 100;
    
    return taxableAmount + gstAmount;
  };

  const calculateTotals = () => {
    let subtotal = 0;
    let totalDiscount = 0;
    let totalGst = 0;

    lineItems?.forEach(item => {
      const quantity = parseFloat(item?.quantity) || 0;
      const rate = parseFloat(item?.rate) || 0;
      const discount = parseFloat(item?.discount) || 0;
      const gst = parseFloat(item?.gst) || 0;

      const itemSubtotal = quantity * rate;
      const discountAmount = (itemSubtotal * discount) / 100;
      const taxableAmount = itemSubtotal - discountAmount;
      const gstAmount = (taxableAmount * gst) / 100;

      subtotal += itemSubtotal;
      totalDiscount += discountAmount;
      totalGst += gstAmount;
    });

    return {
      subtotal,
      totalDiscount,
      totalGst,
      grandTotal: subtotal - totalDiscount + totalGst
    };
  };

  const handleFileChange = (e) => {
    const file = e?.target?.files?.[0];
    if (file && file?.type === 'application/pdf') {
      setInvoiceFile(file);
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    const totals = calculateTotals();
    onSubmit({
      ...formData,
      lineItems,
      invoiceFile,
      totals
    });
  };

  const totals = calculateTotals();
  const selectedSupplier = suppliers?.find(s => s?.value === formData?.supplierId);

  return (
    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
      <div className="bg-card rounded-lg border border-border p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4">
          Purchase Details
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Supplier"
            placeholder="Select supplier"
            options={suppliers}
            value={formData?.supplierId}
            onChange={(value) => handleFormChange('supplierId', value)}
            required
            searchable
          />

          <Input
            label="Invoice Number"
            type="text"
            placeholder="INV-2026-001"
            value={formData?.invoiceNumber}
            onChange={(e) => handleFormChange('invoiceNumber', e?.target?.value)}
            required
          />

          <Input
            label="Invoice Date"
            type="date"
            value={formData?.invoiceDate}
            onChange={(e) => handleFormChange('invoiceDate', e?.target?.value)}
            required
          />

          <Select
            label="Payment Terms"
            options={[
              { value: '0', label: 'Immediate' },
              { value: '15', label: '15 Days' },
              { value: '30', label: '30 Days' },
              { value: '45', label: '45 Days' },
              { value: '60', label: '60 Days' }
            ]}
            value={formData?.paymentTerms}
            onChange={(value) => handleFormChange('paymentTerms', value)}
            required
          />

          <Select
            label="Warehouse"
            options={[
              { value: 'main', label: 'Main Warehouse' },
              { value: 'showroom', label: 'Showroom' }
            ]}
            value={formData?.warehouse}
            onChange={(value) => handleFormChange('warehouse', value)}
            required
          />

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Upload Invoice (PDF)
            </label>
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className="w-full text-sm text-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 file:cursor-pointer"
            />
            {invoiceFile && (
              <p className="text-xs text-muted-foreground mt-1">
                Selected: {invoiceFile?.name}
              </p>
            )}
          </div>
        </div>

        {selectedSupplier && (
          <div className="mt-4 p-3 bg-muted rounded-md">
            <div className="flex items-start gap-2">
              <Icon name="Info" size={16} className="text-primary mt-0.5" />
              <div className="text-sm">
                <p className="text-foreground font-medium">
                  {selectedSupplier?.label}
                </p>
                <p className="text-muted-foreground">
                  Outstanding: ₹{selectedSupplier?.outstanding?.toLocaleString('en-IN') || '0'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="bg-card rounded-lg border border-border p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Line Items
          </h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            onClick={addLineItem}
          >
            Add Item
          </Button>
        </div>

        <div className="space-y-4">
          {lineItems?.map((item, index) => (
            <div key={item?.id} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-foreground">
                  Item {index + 1}
                </span>
                {lineItems?.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLineItem(item?.id)}
                    className="text-error hover:text-error/80 transition-smooth"
                  >
                    <Icon name="Trash2" size={16} />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <Select
                  label="Product"
                  placeholder="Select product"
                  options={products}
                  value={item?.productId}
                  onChange={(value) => handleLineItemChange(item?.id, 'productId', value)}
                  required
                  searchable
                />

                <Input
                  label="Quantity"
                  type="number"
                  placeholder="0"
                  value={item?.quantity}
                  onChange={(e) => handleLineItemChange(item?.id, 'quantity', e?.target?.value)}
                  required
                  min="0"
                  step="0.01"
                />

                <Input
                  label="Rate (₹)"
                  type="number"
                  placeholder="0.00"
                  value={item?.rate}
                  onChange={(e) => handleLineItemChange(item?.id, 'rate', e?.target?.value)}
                  required
                  min="0"
                  step="0.01"
                />

                <Select
                  label="GST %"
                  options={[
                    { value: '0', label: '0%' },
                    { value: '5', label: '5%' },
                    { value: '12', label: '12%' },
                    { value: '18', label: '18%' },
                    { value: '28', label: '28%' }
                  ]}
                  value={item?.gst}
                  onChange={(value) => handleLineItemChange(item?.id, 'gst', value)}
                  required
                />

                <Input
                  label="Discount %"
                  type="number"
                  placeholder="0"
                  value={item?.discount}
                  onChange={(e) => handleLineItemChange(item?.id, 'discount', e?.target?.value)}
                  min="0"
                  max="100"
                  step="0.01"
                />

                <div className="flex items-end">
                  <div className="w-full">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Total
                    </label>
                    <div className="h-12 px-4 rounded-md border border-border bg-muted flex items-center">
                      <span className="text-foreground font-medium data-text">
                        ₹{calculateLineTotal(item)?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-card rounded-lg border border-border p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4">
          Purchase Summary
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm md:text-base">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="text-foreground font-medium data-text">
              ₹{totals?.subtotal?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm md:text-base">
            <span className="text-muted-foreground">Total Discount</span>
            <span className="text-error font-medium data-text">
              -₹{totals?.totalDiscount?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm md:text-base">
            <span className="text-muted-foreground">Total GST</span>
            <span className="text-foreground font-medium data-text">
              ₹{totals?.totalGst?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          
          <div className="pt-3 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-base md:text-lg font-heading font-semibold text-foreground">
                Grand Total
              </span>
              <span className="text-lg md:text-xl font-heading font-bold text-primary data-text">
                ₹{totals?.grandTotal?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          type="submit"
          variant="default"
          size="lg"
          iconName="Save"
          iconPosition="left"
          fullWidth
        >
          Save Purchase
        </Button>
        
        <Button
          type="button"
          variant="outline"
          size="lg"
          iconName="Package"
          iconPosition="left"
          fullWidth
        >
          Update Stock
        </Button>
      </div>
    </form>
  );
};

export default PurchaseForm;