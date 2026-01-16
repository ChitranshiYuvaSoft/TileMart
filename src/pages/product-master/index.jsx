import React, { useState, useMemo } from 'react';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionButton from '../../components/ui/QuickActionButton';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProductTableRow from './components/ProductTableRow';
import ProductCard from './components/ProductCard';
import ProductFormPanel from './components/ProductFormPanel';
import FilterBar from './components/FilterBar';
import BulkActionBar from './components/BulkActionBar';
import DeleteConfirmModal from './components/DeleteConfirmModal';

const ProductMaster = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Premium Glossy Wall Tile",
      code: "TL-WG-001",
      brand: "Kajaria",
      category: "Wall",
      size: "600×600",
      finish: "Glossy",
      pcsPerBox: 4,
      boxCoverage: 15.5,
      warehouseStock: 45,
      showroomStock: 12,
      purchasePrice: 450,
      sellingPrice: 650,
      gstRate: 18,
      supplier: "ABC Tiles Pvt Ltd",
      minStockLevel: 10,
      damagedStock: 2,
      description: "High-quality glossy wall tiles perfect for modern bathrooms and kitchens"
    },
    {
      id: 2,
      name: "Rustic Floor Tile",
      code: "TL-FR-002",
      brand: "Somany",
      category: "Floor",
      size: "1200×600",
      finish: "Rustic",
      pcsPerBox: 2,
      boxCoverage: 15.5,
      warehouseStock: 8,
      showroomStock: 5,
      purchasePrice: 850,
      sellingPrice: 1200,
      gstRate: 18,
      supplier: "XYZ Ceramics Ltd",
      minStockLevel: 10,
      damagedStock: 0,
      description: "Durable rustic finish floor tiles ideal for living rooms and outdoor spaces"
    },
    {
      id: 3,
      name: "Italian Marble Slab",
      code: "MB-IT-003",
      brand: "Orient Bell",
      category: "Marble",
      size: "Slab",
      finish: "Polished",
      pcsPerBox: 1,
      boxCoverage: 25,
      warehouseStock: 15,
      showroomStock: 3,
      purchasePrice: 3500,
      sellingPrice: 5200,
      gstRate: 18,
      supplier: "Premium Marble Imports",
      minStockLevel: 5,
      damagedStock: 1,
      description: "Premium Italian marble slabs with natural veining patterns"
    },
    {
      id: 4,
      name: "Black Granite Tile",
      code: "GR-BK-004",
      brand: "Nitco",
      category: "Granite",
      size: "600×600",
      finish: "Polished",
      pcsPerBox: 4,
      boxCoverage: 15.5,
      warehouseStock: 0,
      showroomStock: 0,
      purchasePrice: 680,
      sellingPrice: 950,
      gstRate: 18,
      supplier: "Granite World",
      minStockLevel: 10,
      damagedStock: 0,
      description: "Elegant black granite tiles perfect for countertops and flooring"
    },
    {
      id: 5,
      name: "Wooden Finish Floor Tile",
      code: "TL-FW-005",
      brand: "Johnson",
      category: "Floor",
      size: "1200×600",
      finish: "Wooden",
      pcsPerBox: 2,
      boxCoverage: 15.5,
      warehouseStock: 28,
      showroomStock: 8,
      purchasePrice: 920,
      sellingPrice: 1350,
      gstRate: 18,
      supplier: "ABC Tiles Pvt Ltd",
      minStockLevel: 10,
      damagedStock: 0,
      description: "Realistic wooden finish tiles that combine aesthetics with durability"
    },
    {
      id: 6,
      name: "Matte Wall Tile",
      code: "TL-WM-006",
      brand: "Kajaria",
      category: "Wall",
      size: "300×600",
      finish: "Matte",
      pcsPerBox: 8,
      boxCoverage: 12.5,
      warehouseStock: 52,
      showroomStock: 15,
      purchasePrice: 380,
      sellingPrice: 550,
      gstRate: 18,
      supplier: "XYZ Ceramics Ltd",
      minStockLevel: 15,
      damagedStock: 3,
      description: "Contemporary matte finish wall tiles for modern interiors"
    }
  ]);

  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    size: '',
    stock: ''
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [viewMode, setViewMode] = useState('table');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (searchQuery) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(
        p =>
          p?.name?.toLowerCase()?.includes(query) ||
          p?.code?.toLowerCase()?.includes(query) ||
          p?.brand?.toLowerCase()?.includes(query)
      );
    }

    if (filters?.category) {
      filtered = filtered?.filter(p => p?.category === filters?.category);
    }

    if (filters?.brand) {
      filtered = filtered?.filter(p => p?.brand === filters?.brand);
    }

    if (filters?.size) {
      filtered = filtered?.filter(p => p?.size === filters?.size);
    }

    if (filters?.stock) {
      filtered = filtered?.filter(p => {
        const totalStock = p?.warehouseStock + p?.showroomStock;
        if (filters?.stock === 'in-stock') return totalStock > p?.minStockLevel;
        if (filters?.stock === 'low-stock') return totalStock > 0 && totalStock <= p?.minStockLevel;
        if (filters?.stock === 'out-of-stock') return totalStock === 0;
        return true;
      });
    }

    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [products, searchQuery, filters, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSelectProduct = (id, checked) => {
    setSelectedProducts(prev =>
      checked ? [...prev, id] : prev?.filter(pid => pid !== id)
    );
  };

  const handleSelectAll = (checked) => {
    setSelectedProducts(checked ? filteredProducts?.map(p => p?.id) : []);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDuplicateProduct = (product) => {
    const duplicated = {
      ...product,
      id: Date.now(),
      code: `${product?.code}-COPY`,
      name: `${product?.name} (Copy)`,
      warehouseStock: 0,
      showroomStock: 0
    };
    setProducts(prev => [...prev, duplicated]);
  };

  const handleDeleteProduct = (product) => {
    setDeleteTarget([product?.id]);
    setIsDeleteModalOpen(true);
  };

  const handleBulkDelete = () => {
    setDeleteTarget(selectedProducts);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    setProducts(prev => prev?.filter(p => !deleteTarget?.includes(p?.id)));
    setSelectedProducts([]);
    setIsDeleteModalOpen(false);
    setDeleteTarget(null);
  };

  const handleSaveProduct = (productData) => {
    if (editingProduct) {
      setProducts(prev =>
        prev?.map(p => (p?.id === editingProduct?.id ? { ...p, ...productData } : p))
      );
    } else {
      setProducts(prev => [...prev, { ...productData, id: Date.now() }]);
    }
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleExportSelected = () => {
    const selectedData = products?.filter(p => selectedProducts?.includes(p?.id));
    const csv = [
      ['Code', 'Name', 'Brand', 'Category', 'Size', 'Warehouse Stock', 'Showroom Stock', 'Selling Price']?.join(','),
      ...selectedData?.map(p =>
        [p?.code, p?.name, p?.brand, p?.category, p?.size, p?.warehouseStock, p?.showroomStock, p?.sellingPrice]?.join(',')
      )
    ]?.join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `products-export-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    a?.click();
  };

  const lowStockCount = products?.filter(
    p => p?.warehouseStock + p?.showroomStock <= p?.minStockLevel && p?.warehouseStock + p?.showroomStock > 0
  )?.length;

  const outOfStockCount = products?.filter(p => p?.warehouseStock + p?.showroomStock === 0)?.length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="w-full px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <BreadcrumbTrail />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-2">
                Product Master
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Manage your tile and marble inventory with comprehensive tracking
              </p>
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              <Button
                variant="outline"
                size="default"
                iconName="Upload"
                iconPosition="left"
                className="flex-1 lg:flex-none"
              >
                Import
              </Button>
              <Button
                variant="default"
                size="default"
                iconName="Plus"
                iconPosition="left"
                onClick={handleAddProduct}
                className="flex-1 lg:flex-none"
              >
                Add Product
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Total Products</span>
                <Icon name="Package" size={20} className="text-primary" />
              </div>
              <div className="text-2xl font-heading font-semibold text-foreground">
                {products?.length}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Low Stock</span>
                <Icon name="AlertTriangle" size={20} className="text-warning" />
              </div>
              <div className="text-2xl font-heading font-semibold text-warning">
                {lowStockCount}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Out of Stock</span>
                <Icon name="XCircle" size={20} className="text-error" />
              </div>
              <div className="text-2xl font-heading font-semibold text-error">
                {outOfStockCount}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Total Value</span>
                <Icon name="IndianRupee" size={20} className="text-success" />
              </div>
              <div className="text-2xl font-heading font-semibold text-success">
                ₹{products?.reduce((sum, p) => sum + (p?.warehouseStock + p?.showroomStock) * p?.sellingPrice, 0)?.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onSearch={setSearchQuery}
            searchQuery={searchQuery}
          />

          <div className="bg-card border border-border rounded-lg mt-6">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-4">
                <h2 className="text-lg font-heading font-semibold text-foreground">
                  Products ({filteredProducts?.length})
                </h2>
                {selectedProducts?.length > 0 && (
                  <span className="text-sm text-muted-foreground">
                    {selectedProducts?.length} selected
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-2 rounded-md transition-smooth ${
                    viewMode === 'table' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                  aria-label="Table view"
                >
                  <Icon name="List" size={18} />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-smooth ${
                    viewMode === 'grid' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                  aria-label="Grid view"
                >
                  <Icon name="Grid3x3" size={18} />
                </button>
              </div>
            </div>

            {viewMode === 'table' ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <input
                          type="checkbox"
                          checked={selectedProducts?.length === filteredProducts?.length && filteredProducts?.length > 0}
                          onChange={(e) => handleSelectAll(e?.target?.checked)}
                          className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary"
                        />
                      </th>
                      <th className="px-4 py-3 text-left">
                        <button
                          onClick={() => handleSort('name')}
                          className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                        >
                          Product
                          <Icon name="ArrowUpDown" size={14} />
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <button
                          onClick={() => handleSort('brand')}
                          className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                        >
                          Brand
                          <Icon name="ArrowUpDown" size={14} />
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <span className="text-sm font-medium text-foreground">Category</span>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <span className="text-sm font-medium text-foreground">Size</span>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <span className="text-sm font-medium text-foreground">Finish</span>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <span className="text-sm font-medium text-foreground">Coverage</span>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <button
                          onClick={() => handleSort('warehouseStock')}
                          className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                        >
                          Warehouse
                          <Icon name="ArrowUpDown" size={14} />
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <button
                          onClick={() => handleSort('showroomStock')}
                          className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                        >
                          Showroom
                          <Icon name="ArrowUpDown" size={14} />
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <button
                          onClick={() => handleSort('sellingPrice')}
                          className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                        >
                          Price
                          <Icon name="ArrowUpDown" size={14} />
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <span className="text-sm font-medium text-foreground">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts?.map(product => (
                      <ProductTableRow
                        key={product?.id}
                        product={product}
                        onEdit={handleEditProduct}
                        onDuplicate={handleDuplicateProduct}
                        onDelete={handleDeleteProduct}
                        isSelected={selectedProducts?.includes(product?.id)}
                        onSelect={handleSelectProduct}
                      />
                    ))}
                  </tbody>
                </table>

                {filteredProducts?.length === 0 && (
                  <div className="py-12 text-center">
                    <Icon name="Package" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No products found</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProducts?.map(product => (
                    <ProductCard
                      key={product?.id}
                      product={product}
                      onEdit={handleEditProduct}
                      onDuplicate={handleDuplicateProduct}
                      onDelete={handleDeleteProduct}
                      isSelected={selectedProducts?.includes(product?.id)}
                      onSelect={handleSelectProduct}
                    />
                  ))}
                </div>

                {filteredProducts?.length === 0 && (
                  <div className="py-12 text-center">
                    <Icon name="Package" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No products found</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      <ProductFormPanel
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProduct(null);
        }}
        product={editingProduct}
        onSave={handleSaveProduct}
      />
      <BulkActionBar
        selectedCount={selectedProducts?.length}
        onExport={handleExportSelected}
        onDelete={handleBulkDelete}
        onClearSelection={() => setSelectedProducts([])}
      />
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={confirmDelete}
        productCount={deleteTarget?.length || 0}
      />
      <QuickActionButton />
    </div>
  );
};

export default ProductMaster;