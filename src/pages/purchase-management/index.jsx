import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionButton from '../../components/ui/QuickActionButton';
import PurchaseForm from './components/PurchaseForm';
import SupplierInfoPanel from './components/SupplierInfoPanel';
import StockImpactPreview from './components/StockImpactPreview';
import PurchaseHistoryTable from './components/PurchaseHistoryTable';
import OutstandingPaymentsCard from './components/OutstandingPaymentsCard';

import Button from '../../components/ui/Button';

const PurchaseManagement = () => {
  const [selectedSupplierId, setSelectedSupplierId] = useState('');
  const [lineItems, setLineItems] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const suppliers = [
    {
      value: 'SUP001',
      label: 'Kajaria Ceramics Ltd',
      category: 'Premium Tiles',
      phone: '+91 98765 43210',
      email: 'sales@kajariatiles.com',
      address: '123, Industrial Area, Phase 2, Morbi, Gujarat 363642',
      gstNumber: '24AABCK1234F1Z5',
      outstanding: 245000,
      creditTerms: 30,
      isOverdue: false,
      dueDate: '2026-02-05',
      recentPurchases: [
        { id: 1, invoiceNumber: 'KAJ/2026/001', date: '2026-01-02', amount: 125000 },
        { id: 2, invoiceNumber: 'KAJ/2025/458', date: '2025-12-28', amount: 98000 },
        { id: 3, invoiceNumber: 'KAJ/2025/432', date: '2025-12-15', amount: 156000 }
      ]
    },
    {
      value: 'SUP002',
      label: 'Somany Ceramics',
      category: 'Wall & Floor Tiles',
      phone: '+91 98765 43211',
      email: 'orders@somanyceramics.com',
      address: '456, Tile Market, Morbi, Gujarat 363641',
      gstNumber: '24AABCS5678G2Z6',
      outstanding: 180000,
      creditTerms: 45,
      isOverdue: true,
      dueDate: '2025-12-20',
      recentPurchases: [
        { id: 1, invoiceNumber: 'SOM/2025/789', date: '2025-12-18', amount: 89000 },
        { id: 2, invoiceNumber: 'SOM/2025/756', date: '2025-12-05', amount: 112000 }
      ]
    },
    {
      value: 'SUP003',
      label: 'Nitco Tiles',
      category: 'Designer Tiles',
      phone: '+91 98765 43212',
      email: 'purchase@nitcotiles.com',
      address: '789, Export Zone, Morbi, Gujarat 363640',
      gstNumber: '24AABCN9012H3Z7',
      outstanding: 320000,
      creditTerms: 30,
      isOverdue: false,
      dueDate: '2026-02-10',
      recentPurchases: [
        { id: 1, invoiceNumber: 'NIT/2026/045', date: '2026-01-03', amount: 178000 },
        { id: 2, invoiceNumber: 'NIT/2025/998', date: '2025-12-22', amount: 145000 }
      ]
    },
    {
      value: 'SUP004',
      label: 'Johnson Tiles',
      category: 'Bathroom Tiles',
      phone: '+91 98765 43213',
      email: 'sales@johnsontiles.com',
      address: '321, Ceramic Hub, Morbi, Gujarat 363643',
      gstNumber: '24AABCJ3456I4Z8',
      outstanding: 95000,
      creditTerms: 30,
      isOverdue: false,
      dueDate: '2026-01-25',
      recentPurchases: [
        { id: 1, invoiceNumber: 'JOH/2025/567', date: '2025-12-28', amount: 67000 }
      ]
    },
    {
      value: 'SUP005',
      label: 'RAK Ceramics',
      category: 'Imported Tiles',
      phone: '+91 98765 43214',
      email: 'india@rakceramics.com',
      address: '654, International Trade Center, Mumbai, Maharashtra 400001',
      gstNumber: '27AABCR7890J5Z9',
      outstanding: 450000,
      creditTerms: 60,
      isOverdue: true,
      dueDate: '2025-12-15',
      recentPurchases: [
        { id: 1, invoiceNumber: 'RAK/2025/234', date: '2025-12-10', amount: 289000 },
        { id: 2, invoiceNumber: 'RAK/2025/198', date: '2025-11-28', amount: 198000 }
      ]
    }
  ];

  const products = [
    {
      value: 'PROD001',
      label: 'Kajaria Eternity Vitrified - 600x600mm',
      currentStock: 45,
      unit: 'Box',
      lowStockThreshold: 20
    },
    {
      value: 'PROD002',
      label: 'Somany Millennium Wall Tiles - 300x450mm',
      currentStock: 120,
      unit: 'Box',
      lowStockThreshold: 50
    },
    {
      value: 'PROD003',
      label: 'Nitco Marvel Marble - 1200x600mm',
      currentStock: 15,
      unit: 'Box',
      lowStockThreshold: 10
    },
    {
      value: 'PROD004',
      label: 'Johnson Endura Bathroom Tiles - 300x300mm',
      currentStock: 85,
      unit: 'Box',
      lowStockThreshold: 30
    },
    {
      value: 'PROD005',
      label: 'RAK Ceramics Porcelain - 800x800mm',
      currentStock: 8,
      unit: 'Box',
      lowStockThreshold: 15
    },
    {
      value: 'PROD006',
      label: 'Kajaria Granite Floor Tiles - 600x600mm',
      currentStock: 65,
      unit: 'Box',
      lowStockThreshold: 25
    },
    {
      value: 'PROD007',
      label: 'Somany Designer Wall Tiles - 250x375mm',
      currentStock: 140,
      unit: 'Box',
      lowStockThreshold: 60
    },
    {
      value: 'PROD008',
      label: 'Nitco Italian Marble - 1200x1200mm',
      currentStock: 5,
      unit: 'Slab',
      lowStockThreshold: 8
    }
  ];

  const purchaseHistory = [
    {
      id: 1,
      invoiceNumber: 'PUR/2026/001',
      date: '2026-01-05',
      supplierName: 'Kajaria Ceramics Ltd',
      amount: 125000,
      paidAmount: 125000,
      status: 'Completed',
      hasDocument: true
    },
    {
      id: 2,
      invoiceNumber: 'PUR/2026/002',
      date: '2026-01-04',
      supplierName: 'Somany Ceramics',
      amount: 89000,
      paidAmount: 45000,
      status: 'Partial',
      hasDocument: true
    },
    {
      id: 3,
      invoiceNumber: 'PUR/2026/003',
      date: '2026-01-03',
      supplierName: 'Nitco Tiles',
      amount: 178000,
      paidAmount: 0,
      status: 'Pending',
      hasDocument: false
    },
    {
      id: 4,
      invoiceNumber: 'PUR/2025/458',
      date: '2025-12-28',
      supplierName: 'Johnson Tiles',
      amount: 67000,
      paidAmount: 67000,
      status: 'Completed',
      hasDocument: true
    },
    {
      id: 5,
      invoiceNumber: 'PUR/2025/457',
      date: '2025-12-28',
      supplierName: 'Kajaria Ceramics Ltd',
      amount: 98000,
      paidAmount: 98000,
      status: 'Completed',
      hasDocument: true
    },
    {
      id: 6,
      invoiceNumber: 'PUR/2025/456',
      date: '2025-12-22',
      supplierName: 'Nitco Tiles',
      amount: 145000,
      paidAmount: 145000,
      status: 'Completed',
      hasDocument: true
    },
    {
      id: 7,
      invoiceNumber: 'PUR/2025/455',
      date: '2025-12-18',
      supplierName: 'Somany Ceramics',
      amount: 89000,
      paidAmount: 89000,
      status: 'Completed',
      hasDocument: false
    },
    {
      id: 8,
      invoiceNumber: 'PUR/2025/454',
      date: '2025-12-15',
      supplierName: 'Kajaria Ceramics Ltd',
      amount: 156000,
      paidAmount: 100000,
      status: 'Partial',
      hasDocument: true
    },
    {
      id: 9,
      invoiceNumber: 'PUR/2025/453',
      date: '2025-12-10',
      supplierName: 'RAK Ceramics',
      amount: 289000,
      paidAmount: 0,
      status: 'Pending',
      hasDocument: true
    },
    {
      id: 10,
      invoiceNumber: 'PUR/2025/452',
      date: '2025-12-05',
      supplierName: 'Somany Ceramics',
      amount: 112000,
      paidAmount: 112000,
      status: 'Completed',
      hasDocument: true
    },
    {
      id: 11,
      invoiceNumber: 'PUR/2025/451',
      date: '2025-11-28',
      supplierName: 'RAK Ceramics',
      amount: 198000,
      paidAmount: 198000,
      status: 'Completed',
      hasDocument: false
    }
  ];

  const handlePurchaseSubmit = (purchaseData) => {
    console.log('Purchase submitted:', purchaseData);
    alert('Purchase order created successfully!');
  };

  const handleSupplierChange = (supplierId) => {
    setSelectedSupplierId(supplierId);
  };

  const selectedSupplier = suppliers?.find(s => s?.value === selectedSupplierId);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="w-full px-4 md:px-6 lg:px-8 py-6">
          <BreadcrumbTrail />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Purchase Management
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Manage supplier purchases and track inventory updates
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant={showHistory ? 'default' : 'outline'}
                size="default"
                iconName="History"
                iconPosition="left"
                onClick={() => setShowHistory(!showHistory)}
              >
                {showHistory ? 'New Purchase' : 'History'}
              </Button>
            </div>
          </div>

          {!showHistory ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              <div className="lg:col-span-2 space-y-4 md:space-y-6">
                <PurchaseForm
                  onSubmit={handlePurchaseSubmit}
                  suppliers={suppliers}
                  products={products}
                />
              </div>

              <div className="space-y-4 md:space-y-6">
                <SupplierInfoPanel supplier={selectedSupplier} />
                <StockImpactPreview lineItems={lineItems} products={products} />
                <OutstandingPaymentsCard suppliers={suppliers} />
              </div>
            </div>
          ) : (
            <div className="space-y-4 md:space-y-6">
              <PurchaseHistoryTable purchases={purchaseHistory} />
              <OutstandingPaymentsCard suppliers={suppliers} />
            </div>
          )}
        </div>
      </main>

      <QuickActionButton />
    </div>
  );
};

export default PurchaseManagement;