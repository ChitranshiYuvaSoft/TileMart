import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import CustomerSelector from './components/CustomerSelector';
import ProductLineItem from './components/ProductLineItem';
import InvoiceSummary from './components/InvoiceSummary';
import CustomerLedgerPanel from './components/CustomerLedgerPanel';
import AddCustomerModal from './components/AddCustomerModal';
import InvoiceActionsBar from './components/InvoiceActionsBar';

const Billing = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [lineItems, setLineItems] = useState([]);
  const [invoiceDiscount, setInvoiceDiscount] = useState({ type: 'percentage', value: 0 });
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showInvoiceDiscount, setShowInvoiceDiscount] = useState(false);
  const [notification, setNotification] = useState(null);

  const availableProducts = [
    {
      id: 1,
      name: "Premium Vitrified Tiles",
      brand: "Kajaria",
      size: "600×600mm",
      category: "Floor",
      boxCoverage: 2.16,
      stock: 150,
      purchasePrice: 450,
      sellingPrice: 650,
      gstRate: 18
    },
    {
      id: 2,
      name: "Glossy Wall Tiles",
      brand: "Somany",
      size: "300×450mm",
      category: "Wall",
      boxCoverage: 1.35,
      stock: 200,
      purchasePrice: 280,
      sellingPrice: 420,
      gstRate: 18
    },
    {
      id: 3,
      name: "Italian Marble",
      brand: "Imported",
      size: "1200×600mm",
      category: "Marble",
      boxCoverage: 0.72,
      stock: 50,
      purchasePrice: 1800,
      sellingPrice: 2500,
      gstRate: 12
    },
    {
      id: 4,
      name: "Granite Tiles",
      brand: "Nitco",
      size: "600×600mm",
      category: "Granite",
      boxCoverage: 2.16,
      stock: 100,
      purchasePrice: 550,
      sellingPrice: 800,
      gstRate: 18
    },
    {
      id: 5,
      name: "Designer Wall Tiles",
      brand: "Johnson",
      size: "300×600mm",
      category: "Wall",
      boxCoverage: 1.8,
      stock: 180,
      purchasePrice: 320,
      sellingPrice: 480,
      gstRate: 18
    }
  ];

  const discountTypeOptions = [
    { value: 'percentage', label: '%' },
    { value: 'amount', label: '₹' }
  ];

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddLineItem = () => {
    const newItem = {
      id: Date.now(),
      productId: null,
      productName: '',
      brand: '',
      size: '',
      boxCoverage: 0,
      availableStock: 0,
      unit: 'box',
      quantity: 0,
      rate: 0,
      gstRate: 18,
      discount: { type: 'percentage', value: 0 }
    };
    setLineItems([...lineItems, newItem]);
  };

  const handleUpdateLineItem = (id, updatedItem) => {
    setLineItems(lineItems?.map(item => item?.id === id ? updatedItem : item));
  };

  const handleRemoveLineItem = (id) => {
    setLineItems(lineItems?.filter(item => item?.id !== id));
  };

  const handleAddCustomer = (newCustomer) => {
    setSelectedCustomer(newCustomer);
    showNotification('Customer added successfully');
  };

  const handleSaveEstimate = () => {
    showNotification('Estimate saved successfully');
  };

  const handleGenerateInvoice = () => {
    showNotification('Invoice generated successfully', 'success');
  };

  const handlePrint = () => {
    showNotification('Preparing PDF for print...');
  };

  const handleShare = (method) => {
    const messages = {
      whatsapp: 'Invoice shared via WhatsApp',
      email: 'Invoice sent via email',
      download: 'Invoice downloaded successfully'
    };
    showNotification(messages?.[method] || 'Invoice shared');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="w-full px-4 md:px-6 lg:px-8 py-4 md:py-6">
          <BreadcrumbTrail />

          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-1">
                Create Invoice
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Generate GST-compliant invoices with automatic calculations
              </p>
            </div>
          </div>

          {notification && (
            <div className={`mb-4 md:mb-6 p-4 rounded-[10px] flex items-center gap-3 ${
              notification?.type === 'success' ? 'bg-success/10 border border-success/20' : 'bg-error/10 border border-error/20'
            }`}>
              <Icon 
                name={notification?.type === 'success' ? 'CheckCircle' : 'AlertCircle'} 
                size={20} 
                color={notification?.type === 'success' ? 'var(--color-success)' : 'var(--color-error)'} 
              />
              <p className="text-sm font-medium text-foreground">{notification?.message}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="lg:col-span-2 space-y-4 md:space-y-6">
              <div className="bg-card border border-border rounded-[10px] p-4 md:p-6">
                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <Icon name="User" size={20} color="var(--color-primary)" />
                  <h2 className="text-lg font-heading font-semibold text-foreground">Customer Information</h2>
                </div>
                <CustomerSelector
                  selectedCustomer={selectedCustomer}
                  onCustomerSelect={setSelectedCustomer}
                  onAddNew={() => setShowAddCustomer(true)}
                />
              </div>

              <div className="bg-card border border-border rounded-[10px] p-4 md:p-6">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <div className="flex items-center gap-2">
                    <Icon name="Package" size={20} color="var(--color-primary)" />
                    <h2 className="text-lg font-heading font-semibold text-foreground">Line Items</h2>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Plus"
                    iconPosition="left"
                    onClick={handleAddLineItem}
                  >
                    Add Item
                  </Button>
                </div>

                <div className="space-y-3 md:space-y-4">
                  {lineItems?.length > 0 ? (
                    lineItems?.map((item) => (
                      <ProductLineItem
                        key={item?.id}
                        item={item}
                        onUpdate={(updatedItem) => handleUpdateLineItem(item?.id, updatedItem)}
                        onRemove={() => handleRemoveLineItem(item?.id)}
                        availableProducts={availableProducts}
                      />
                    ))
                  ) : (
                    <div className="text-center py-12 md:py-16">
                      <Icon name="Package" size={48} className="mx-auto mb-4 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-4">No items added yet</p>
                      <Button
                        variant="default"
                        size="default"
                        iconName="Plus"
                        iconPosition="left"
                        onClick={handleAddLineItem}
                      >
                        Add First Item
                      </Button>
                    </div>
                  )}
                </div>

                {lineItems?.length > 0 && (
                  <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-border">
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-medium text-foreground">Invoice Discount</label>
                      <button
                        onClick={() => setShowInvoiceDiscount(!showInvoiceDiscount)}
                        className="text-xs text-primary hover:underline"
                      >
                        {showInvoiceDiscount ? 'Remove' : 'Add'}
                      </button>
                    </div>
                    {showInvoiceDiscount && (
                      <div className="flex gap-3">
                        <input
                          type="number"
                          value={invoiceDiscount?.value || ''}
                          onChange={(e) => setInvoiceDiscount({ ...invoiceDiscount, value: parseFloat(e?.target?.value) || 0 })}
                          placeholder="0"
                          min="0"
                          className="flex-1 h-12 px-4 rounded-[10px] border border-border bg-input text-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
                        />
                        <Select
                          options={discountTypeOptions}
                          value={invoiceDiscount?.type}
                          onChange={(value) => setInvoiceDiscount({ ...invoiceDiscount, type: value })}
                          className="w-24"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              <InvoiceActionsBar
                onSaveEstimate={handleSaveEstimate}
                onGenerateInvoice={handleGenerateInvoice}
                onPrint={handlePrint}
                onShare={handleShare}
                hasItems={lineItems?.length > 0}
                selectedCustomer={selectedCustomer}
              />
            </div>

            <div className="space-y-4 md:space-y-6">
              <InvoiceSummary
                lineItems={lineItems}
                invoiceDiscount={invoiceDiscount}
              />

              <CustomerLedgerPanel customer={selectedCustomer} />
            </div>
          </div>
        </div>
      </main>
      <AddCustomerModal
        isOpen={showAddCustomer}
        onClose={() => setShowAddCustomer(false)}
        onAdd={handleAddCustomer}
      />
    </div>
  );
};

export default Billing;