import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import TransactionHistory from './TransactionHistory';
import PaymentModal from './PaymentModal';
import AdvanceModal from './AdvanceModal';

const CustomerDetailPanel = ({ customer, onClose }) => {
  const [activeTab, setActiveTab] = useState('transactions');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showAdvanceModal, setShowAdvanceModal] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };

  const handleRecordPayment = (paymentData) => {
    console.log('Recording payment:', paymentData);
    setShowPaymentModal(false);
  };

  const handleAddAdvance = (advanceData) => {
    console.log('Adding advance:', advanceData);
    setShowAdvanceModal(false);
  };

  const handleSendReminder = () => {
    console.log('Sending payment reminder to:', customer?.phone);
  };

  const handleGenerateStatement = () => {
    console.log('Generating statement for:', customer?.name);
  };

  const handleShareWhatsApp = () => {
    console.log('Sharing statement via WhatsApp to:', customer?.phone);
  };

  const tabs = [
    { id: 'transactions', label: 'Transactions', icon: 'Receipt' },
    { id: 'details', label: 'Details', icon: 'User' }
  ];

  const creditUtilization = ((customer?.outstandingBalance / customer?.creditLimit) * 100)?.toFixed(0);

  return (
    <>
      <div className="h-full flex flex-col bg-card">
        <div className="p-4 md:p-6 border-b border-border">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-2">
                {customer?.name}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Icon name="Phone" size={16} />
                  <span>{customer?.phone}</span>
                </div>
                {customer?.email && (
                  <div className="flex items-center gap-2">
                    <Icon name="Mail" size={16} />
                    <span>{customer?.email}</span>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg hover:bg-muted transition-smooth flex items-center justify-center lg:hidden"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-error/10 border border-error/20">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="AlertCircle" size={18} className="text-error" />
                <span className="text-sm font-medium text-error">Outstanding Balance</span>
              </div>
              <div className="font-heading font-bold text-2xl text-error">
                {formatCurrency(customer?.outstandingBalance)}
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="CreditCard" size={18} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Credit Limit</span>
              </div>
              <div className="font-heading font-bold text-2xl text-foreground mb-2">
                {formatCurrency(customer?.creditLimit)}
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Utilization: {creditUtilization}%</span>
                <div className="w-24 h-1.5 bg-background rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-smooth ${
                      creditUtilization >= 90 ? 'bg-error' :
                      creditUtilization >= 70 ? 'bg-warning': 'bg-success'
                    }`}
                    style={{ width: `${Math.min(creditUtilization, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <Button
              variant="default"
              size="sm"
              iconName="ArrowDownLeft"
              iconPosition="left"
              onClick={() => setShowPaymentModal(true)}
            >
              Record Payment
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Wallet"
              iconPosition="left"
              onClick={() => setShowAdvanceModal(true)}
            >
              Add Advance
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="FileText"
              iconPosition="left"
              onClick={handleGenerateStatement}
            >
              Statement
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Bell"
              iconPosition="left"
              onClick={handleSendReminder}
            >
              Reminder
            </Button>
          </div>
        </div>

        <div className="border-b border-border overflow-x-auto">
          <div className="flex gap-1 p-2 min-w-max">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-smooth ${
                  activeTab === tab?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                <Icon name={tab?.icon} size={18} />
                <span className="font-medium">{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {activeTab === 'transactions' && (
            <TransactionHistory transactions={customer?.transactions} />
          )}

          {activeTab === 'details' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Icon name="Phone" size={20} className="text-muted-foreground mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Phone</div>
                      <div className="text-base font-medium text-foreground">{customer?.phone}</div>
                    </div>
                  </div>
                  {customer?.email && (
                    <div className="flex items-start gap-3">
                      <Icon name="Mail" size={20} className="text-muted-foreground mt-0.5" />
                      <div>
                        <div className="text-sm text-muted-foreground">Email</div>
                        <div className="text-base font-medium text-foreground">{customer?.email}</div>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <Icon name="MapPin" size={20} className="text-muted-foreground mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Address</div>
                      <div className="text-base font-medium text-foreground">{customer?.address}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Business Details</h3>
                <div className="space-y-3">
                  {customer?.gstNumber && (
                    <div className="flex items-start gap-3">
                      <Icon name="FileText" size={20} className="text-muted-foreground mt-0.5" />
                      <div>
                        <div className="text-sm text-muted-foreground">GST Number</div>
                        <div className="text-base font-medium text-foreground font-mono">{customer?.gstNumber}</div>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <Icon name="Calendar" size={20} className="text-muted-foreground mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Customer Since</div>
                      <div className="text-base font-medium text-foreground">
                        {new Date(customer.createdDate)?.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Account Summary</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-muted">
                    <div className="text-sm text-muted-foreground mb-1">Total Invoices</div>
                    <div className="text-2xl font-heading font-bold text-foreground">{customer?.totalInvoices}</div>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <div className="text-sm text-muted-foreground mb-1">Total Paid</div>
                    <div className="text-2xl font-heading font-bold text-success">{formatCurrency(customer?.totalPaid)}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {showPaymentModal && (
        <PaymentModal
          customer={customer}
          onClose={() => setShowPaymentModal(false)}
          onSubmit={handleRecordPayment}
        />
      )}
      {showAdvanceModal && (
        <AdvanceModal
          customer={customer}
          onClose={() => setShowAdvanceModal(false)}
          onSubmit={handleAddAdvance}
        />
      )}
    </>
  );
};

export default CustomerDetailPanel;