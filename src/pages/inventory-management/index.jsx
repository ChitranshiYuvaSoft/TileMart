import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionButton from '../../components/ui/QuickActionButton';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import StockStatusBadge from './components/StockStatusBadge';
import LocationBadge from './components/LocationBadge';
import StockMovementCard from './components/StockMovementCard';
import StockTransferModal from './components/StockTransferModal';
import AdjustInventoryModal from './components/AdjustInventoryModal';
import SetReorderLevelModal from './components/SetReorderLevelModal';
import StockReportModal from './components/StockReportModal';
import InventoryStatsCard from './components/InventoryStatsCard';

const InventoryManagement = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [isAdjustModalOpen, setIsAdjustModalOpen] = useState(false);
  const [isReorderModalOpen, setIsReorderModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const inventoryData = [
    {
      id: 1,
      name: "Kajaria Eternity Vitrified Tiles",
      category: "Floor Tiles",
      size: "600×600mm",
      totalQuantity: 450,
      warehouseStock: 300,
      showroomStock: 150,
      reservedQuantity: 25,
      reorderLevel: 100,
      unit: "Box",
      lastRestocked: "2026-01-02T10:30:00",
      supplier: "Kajaria Ceramics Ltd"
    },
    {
      id: 2,
      name: "Somany Millennium Wall Tiles",
      category: "Wall Tiles",
      size: "300×450mm",
      totalQuantity: 85,
      warehouseStock: 50,
      showroomStock: 35,
      reservedQuantity: 10,
      reorderLevel: 80,
      unit: "Box",
      lastRestocked: "2025-12-28T14:20:00",
      supplier: "Somany Ceramics"
    },
    {
      id: 3,
      name: "Italian Carrara White Marble",
      category: "Marble",
      size: "Slab",
      totalQuantity: 12,
      warehouseStock: 8,
      showroomStock: 4,
      reservedQuantity: 2,
      reorderLevel: 5,
      unit: "Slab",
      lastRestocked: "2026-01-01T09:15:00",
      supplier: "Premium Marble Imports"
    },
    {
      id: 4,
      name: "Nitco Endura Parking Tiles",
      category: "Floor Tiles",
      size: "400×400mm",
      totalQuantity: 0,
      warehouseStock: 0,
      showroomStock: 0,
      reservedQuantity: 0,
      reorderLevel: 150,
      unit: "Box",
      lastRestocked: "2025-12-15T11:45:00",
      supplier: "Nitco Tiles"
    },
    {
      id: 5,
      name: "Johnson Marbonite Tiles",
      category: "Floor Tiles",
      size: "600×600mm",
      totalQuantity: 280,
      warehouseStock: 180,
      showroomStock: 100,
      reservedQuantity: 15,
      reorderLevel: 120,
      unit: "Box",
      lastRestocked: "2025-12-30T16:00:00",
      supplier: "Johnson Tiles"
    },
    {
      id: 6,
      name: "Black Galaxy Granite",
      category: "Granite",
      size: "Slab",
      totalQuantity: 18,
      warehouseStock: 12,
      showroomStock: 6,
      reservedQuantity: 3,
      reorderLevel: 8,
      unit: "Slab",
      lastRestocked: "2025-12-25T13:30:00",
      supplier: "Granite World"
    },
    {
      id: 7,
      name: "Cera Exotica Designer Tiles",
      category: "Wall Tiles",
      size: "300×600mm",
      totalQuantity: 65,
      warehouseStock: 40,
      showroomStock: 25,
      reservedQuantity: 8,
      reorderLevel: 60,
      unit: "Box",
      lastRestocked: "2026-01-03T10:00:00",
      supplier: "Cera Sanitaryware"
    },
    {
      id: 8,
      name: "RAK Ceramics Porcelain Tiles",
      category: "Floor Tiles",
      size: "800×800mm",
      totalQuantity: 195,
      warehouseStock: 120,
      showroomStock: 75,
      reservedQuantity: 20,
      reorderLevel: 100,
      unit: "Box",
      lastRestocked: "2025-12-29T15:45:00",
      supplier: "RAK Ceramics"
    }
  ];

  const stockMovements = [
    {
      id: 1,
      type: "sale",
      product: "Kajaria Eternity Vitrified Tiles",
      quantity: -25,
      description: "Sold to customer - Invoice #INV-2026-001",
      user: "Priya Sharma",
      timestamp: "2026-01-05T06:45:00"
    },
    {
      id: 2,
      type: "purchase",
      product: "Cera Exotica Designer Tiles",
      quantity: 50,
      description: "Purchase order received - PO #PO-2026-012",
      user: "Rajesh Kumar",
      timestamp: "2026-01-04T14:20:00"
    },
    {
      id: 3,
      type: "transfer",
      product: "Johnson Marbonite Tiles",
      quantity: 30,
      description: "Transferred from Warehouse to Showroom",
      user: "Amit Patel",
      timestamp: "2026-01-04T11:30:00"
    },
    {
      id: 4,
      type: "damage",
      product: "Somany Millennium Wall Tiles",
      quantity: -5,
      description: "Damaged during handling - Breakage reported",
      user: "Vikram Singh",
      timestamp: "2026-01-03T16:15:00"
    },
    {
      id: 5,
      type: "adjustment",
      product: "Italian Carrara White Marble",
      quantity: 2,
      description: "Stock count adjustment - Physical verification",
      user: "Rajesh Kumar",
      timestamp: "2026-01-03T09:00:00"
    },
    {
      id: 6,
      type: "sale",
      product: "Black Galaxy Granite",
      quantity: -3,
      description: "Sold to customer - Invoice #INV-2026-002",
      user: "Priya Sharma",
      timestamp: "2026-01-02T15:30:00"
    }
  ];

  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'warehouse', label: 'Warehouse' },
    { value: 'showroom', label: 'Showroom' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'Floor Tiles', label: 'Floor Tiles' },
    { value: 'Wall Tiles', label: 'Wall Tiles' },
    { value: 'Marble', label: 'Marble' },
    { value: 'Granite', label: 'Granite' }
  ];

  const stockFilterOptions = [
    { value: 'all', label: 'All Stock' },
    { value: 'low', label: 'Low Stock' },
    { value: 'out', label: 'Out of Stock' },
    { value: 'critical', label: 'Critical' }
  ];

  const filteredInventory = inventoryData?.filter(item => {
    const matchesSearch = item?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         item?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesLocation = locationFilter === 'all' || 
                           (locationFilter === 'warehouse' && item?.warehouseStock > 0) ||
                           (locationFilter === 'showroom' && item?.showroomStock > 0);
    const matchesCategory = categoryFilter === 'all' || item?.category === categoryFilter;
    
    let matchesStockFilter = true;
    if (stockFilter === 'low') {
      const percentage = (item?.totalQuantity / item?.reorderLevel) * 100;
      matchesStockFilter = percentage > 0 && percentage <= 50;
    } else if (stockFilter === 'out') {
      matchesStockFilter = item?.totalQuantity === 0;
    } else if (stockFilter === 'critical') {
      const percentage = (item?.totalQuantity / item?.reorderLevel) * 100;
      matchesStockFilter = percentage <= 25 && percentage > 0;
    }

    return matchesSearch && matchesLocation && matchesCategory && matchesStockFilter;
  });

  const totalStock = inventoryData?.reduce((sum, item) => sum + item?.totalQuantity, 0);
  const lowStockItems = inventoryData?.filter(item => {
    const percentage = (item?.totalQuantity / item?.reorderLevel) * 100;
    return percentage > 0 && percentage <= 50;
  })?.length;
  const outOfStockItems = inventoryData?.filter(item => item?.totalQuantity === 0)?.length;
  const warehouseTotal = inventoryData?.reduce((sum, item) => sum + item?.warehouseStock, 0);
  const showroomTotal = inventoryData?.reduce((sum, item) => sum + item?.showroomStock, 0);

  const handleSelectAll = (e) => {
    if (e?.target?.checked) {
      setSelectedProducts(filteredInventory?.map(item => item?.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (id) => {
    setSelectedProducts(prev => 
      prev?.includes(id) ? prev?.filter(p => p !== id) : [...prev, id]
    );
  };

  const tabs = [
    { id: 'all', label: 'All Stock', icon: 'Package' },
    { id: 'movements', label: 'Stock Movements', icon: 'Activity' },
    { id: 'alerts', label: 'Alerts', icon: 'Bell', count: lowStockItems + outOfStockItems }
  ];

  return (
    <>
      <Helmet>
        <title>Inventory Management - TileMart</title>
        <meta name="description" content="Manage your tile and marble inventory with real-time stock tracking, warehouse and showroom separation, and automated alerts." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <div className="w-full px-4 md:px-6 lg:px-8 py-6 md:py-8">
            <BreadcrumbTrail />

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 md:mb-8">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                  Inventory Management
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">
                  Track and manage your tile inventory across locations
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="outline"
                  size="default"
                  iconName="FileText"
                  iconPosition="left"
                  onClick={() => setIsReportModalOpen(true)}
                >
                  Generate Report
                </Button>
                <Button
                  variant="outline"
                  size="default"
                  iconName="Bell"
                  iconPosition="left"
                  onClick={() => setIsReorderModalOpen(true)}
                >
                  Set Reorder Level
                </Button>
                <Button
                  variant="outline"
                  size="default"
                  iconName="Settings"
                  iconPosition="left"
                  onClick={() => setIsAdjustModalOpen(true)}
                >
                  Adjust Inventory
                </Button>
                <Button
                  variant="default"
                  size="default"
                  iconName="ArrowRightLeft"
                  iconPosition="left"
                  onClick={() => setIsTransferModalOpen(true)}
                >
                  Stock Transfer
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
              <InventoryStatsCard
                title="Total Stock Items"
                value={totalStock?.toLocaleString('en-IN')}
                subtitle={`${inventoryData?.length} products`}
                icon="Package"
                colorClass="bg-primary/10 text-primary"
              />
              <InventoryStatsCard
                title="Warehouse Stock"
                value={warehouseTotal?.toLocaleString('en-IN')}
                subtitle="Units in warehouse"
                icon="Warehouse"
                trend="up"
                trendValue="12%"
                colorClass="bg-secondary/10 text-secondary"
              />
              <InventoryStatsCard
                title="Showroom Stock"
                value={showroomTotal?.toLocaleString('en-IN')}
                subtitle="Units in showroom"
                icon="Store"
                colorClass="bg-accent/10 text-accent-foreground"
              />
              <InventoryStatsCard
                title="Low Stock Alerts"
                value={lowStockItems + outOfStockItems}
                subtitle={`${outOfStockItems} out of stock`}
                icon="AlertTriangle"
                trend="down"
                trendValue="3"
                colorClass="bg-warning/10 text-warning"
              />
            </div>

            <div className="bg-card border border-border rounded-lg elevation-2">
              <div className="border-b border-border overflow-x-auto">
                <div className="flex items-center gap-1 p-2 min-w-max">
                  {tabs?.map(tab => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`relative flex items-center gap-2 px-4 py-2 rounded-md transition-smooth whitespace-nowrap ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <Icon name={tab?.icon} size={18} />
                      <span className="font-medium">{tab?.label}</span>
                      {tab?.count && tab?.count > 0 && (
                        <span className="ml-1 px-2 py-0.5 bg-error text-error-foreground text-xs font-bold rounded-full">
                          {tab?.count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {activeTab === 'all' && (
                <>
                  <div className="p-4 md:p-6 border-b border-border">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <Input
                        type="search"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e?.target?.value)}
                      />
                      <Select
                        placeholder="Filter by location"
                        options={locationOptions}
                        value={locationFilter}
                        onChange={setLocationFilter}
                      />
                      <Select
                        placeholder="Filter by category"
                        options={categoryOptions}
                        value={categoryFilter}
                        onChange={setCategoryFilter}
                      />
                      <Select
                        placeholder="Filter by stock status"
                        options={stockFilterOptions}
                        value={stockFilter}
                        onChange={setStockFilter}
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[1000px]">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="text-left p-4">
                            <input
                              type="checkbox"
                              checked={selectedProducts?.length === filteredInventory?.length && filteredInventory?.length > 0}
                              onChange={handleSelectAll}
                              className="w-4 h-4 rounded border-border"
                            />
                          </th>
                          <th className="text-left p-4 text-sm font-medium text-foreground">Product</th>
                          <th className="text-left p-4 text-sm font-medium text-foreground">Category</th>
                          <th className="text-center p-4 text-sm font-medium text-foreground">Total Stock</th>
                          <th className="text-center p-4 text-sm font-medium text-foreground">Warehouse</th>
                          <th className="text-center p-4 text-sm font-medium text-foreground">Showroom</th>
                          <th className="text-center p-4 text-sm font-medium text-foreground">Reserved</th>
                          <th className="text-center p-4 text-sm font-medium text-foreground">Status</th>
                          <th className="text-center p-4 text-sm font-medium text-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredInventory?.map((item) => (
                          <tr key={item?.id} className="border-b border-border hover:bg-muted/30 transition-smooth">
                            <td className="p-4">
                              <input
                                type="checkbox"
                                checked={selectedProducts?.includes(item?.id)}
                                onChange={() => handleSelectProduct(item?.id)}
                                className="w-4 h-4 rounded border-border"
                              />
                            </td>
                            <td className="p-4">
                              <div>
                                <p className="text-sm font-medium text-foreground">{item?.name}</p>
                                <p className="text-xs text-muted-foreground">{item?.size} • {item?.unit}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
                                {item?.category}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              <span className="text-sm font-semibold text-foreground">{item?.totalQuantity}</span>
                            </td>
                            <td className="p-4">
                              <div className="flex justify-center">
                                <LocationBadge location="warehouse" count={item?.warehouseStock} />
                              </div>
                            </td>
                            <td className="p-4">
                              <div className="flex justify-center">
                                <LocationBadge location="showroom" count={item?.showroomStock} />
                              </div>
                            </td>
                            <td className="p-4 text-center">
                              <span className="text-sm text-muted-foreground">{item?.reservedQuantity}</span>
                            </td>
                            <td className="p-4">
                              <div className="flex justify-center">
                                <StockStatusBadge 
                                  quantity={item?.totalQuantity} 
                                  reorderLevel={item?.reorderLevel} 
                                />
                              </div>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  className="w-8 h-8 rounded-md hover:bg-muted transition-smooth flex items-center justify-center"
                                  title="Transfer stock"
                                >
                                  <Icon name="ArrowRightLeft" size={16} />
                                </button>
                                <button
                                  className="w-8 h-8 rounded-md hover:bg-muted transition-smooth flex items-center justify-center"
                                  title="Adjust inventory"
                                >
                                  <Icon name="Settings" size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredInventory?.length === 0 && (
                    <div className="p-12 text-center">
                      <Icon name="Package" size={48} className="mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">No products found matching your filters</p>
                    </div>
                  )}
                </>
              )}

              {activeTab === 'movements' && (
                <div className="p-4 md:p-6">
                  <div className="space-y-3">
                    {stockMovements?.map((movement) => (
                      <StockMovementCard key={movement?.id} movement={movement} />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'alerts' && (
                <div className="p-4 md:p-6">
                  <div className="space-y-4">
                    {inventoryData?.filter(item => {
                        const percentage = (item?.totalQuantity / item?.reorderLevel) * 100;
                        return item?.totalQuantity === 0 || percentage <= 50;
                      })?.map((item) => (
                        <div key={item?.id} className="flex items-start gap-4 p-4 bg-warning/5 border border-warning/20 rounded-lg">
                          <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center flex-shrink-0">
                            <Icon name="AlertTriangle" size={20} className="text-warning" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div>
                                <h4 className="text-sm font-medium text-foreground">{item?.name}</h4>
                                <p className="text-xs text-muted-foreground">{item?.category} • {item?.size}</p>
                              </div>
                              <StockStatusBadge 
                                quantity={item?.totalQuantity} 
                                reorderLevel={item?.reorderLevel} 
                              />
                            </div>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>Current: {item?.totalQuantity}</span>
                              <span>Reorder Level: {item?.reorderLevel}</span>
                              <span>Supplier: {item?.supplier}</span>
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="ShoppingCart"
                            iconPosition="left"
                          >
                            Reorder
                          </Button>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        <QuickActionButton />
      </div>
      <StockTransferModal
        isOpen={isTransferModalOpen}
        onClose={() => setIsTransferModalOpen(false)}
        products={inventoryData}
      />
      <AdjustInventoryModal
        isOpen={isAdjustModalOpen}
        onClose={() => setIsAdjustModalOpen(false)}
        products={inventoryData}
      />
      <SetReorderLevelModal
        isOpen={isReorderModalOpen}
        onClose={() => setIsReorderModalOpen(false)}
        products={inventoryData}
      />
      <StockReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
      />
    </>
  );
};

export default InventoryManagement;