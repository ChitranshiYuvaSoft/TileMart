import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ProductFormPanel = ({ isOpen, onClose, product, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    brand: '',
    category: '',
    size: '',
    finish: '',
    pcsPerBox: '',
    boxCoverage: '',
    warehouseStock: '',
    showroomStock: '',
    purchasePrice: '',
    sellingPrice: '',
    gstRate: '18',
    supplier: '',
    minStockLevel: '',
    damagedStock: '0',
    description: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setFormData({
        name: product?.name || '',
        code: product?.code || '',
        brand: product?.brand || '',
        category: product?.category || '',
        size: product?.size || '',
        finish: product?.finish || '',
        pcsPerBox: product?.pcsPerBox?.toString() || '',
        boxCoverage: product?.boxCoverage?.toString() || '',
        warehouseStock: product?.warehouseStock?.toString() || '',
        showroomStock: product?.showroomStock?.toString() || '',
        purchasePrice: product?.purchasePrice?.toString() || '',
        sellingPrice: product?.sellingPrice?.toString() || '',
        gstRate: product?.gstRate?.toString() || '18',
        supplier: product?.supplier || '',
        minStockLevel: product?.minStockLevel?.toString() || '',
        damagedStock: product?.damagedStock?.toString() || '0',
        description: product?.description || ''
      });
    } else {
      setFormData({
        name: '',
        code: '',
        brand: '',
        category: '',
        size: '',
        finish: '',
        pcsPerBox: '',
        boxCoverage: '',
        warehouseStock: '',
        showroomStock: '',
        purchasePrice: '',
        sellingPrice: '',
        gstRate: '18',
        supplier: '',
        minStockLevel: '',
        damagedStock: '0',
        description: ''
      });
    }
    setErrors({});
  }, [product, isOpen]);

  const categoryOptions = [
    { value: 'Wall', label: 'Wall Tiles' },
    { value: 'Floor', label: 'Floor Tiles' },
    { value: 'Marble', label: 'Marble' },
    { value: 'Granite', label: 'Granite' }
  ];

  const sizeOptions = [
    { value: '600×600', label: '600×600 mm' },
    { value: '1200×600', label: '1200×600 mm' },
    { value: '800×800', label: '800×800 mm' },
    { value: '300×600', label: '300×600 mm' },
    { value: '600×1200', label: '600×1200 mm' },
    { value: 'Slab', label: 'Slab (Marble/Granite)' }
  ];

  const finishOptions = [
    { value: 'Glossy', label: 'Glossy' },
    { value: 'Matte', label: 'Matte' },
    { value: 'Polished', label: 'Polished' },
    { value: 'Rustic', label: 'Rustic' },
    { value: 'Wooden', label: 'Wooden' }
  ];

  const gstOptions = [
    { value: '5', label: '5%' },
    { value: '12', label: '12%' },
    { value: '18', label: '18%' },
    { value: '28', label: '28%' }
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    if (field === 'pcsPerBox' && formData?.size !== 'Slab') {
      const pcs = parseFloat(value) || 0;
      const sizeMatch = formData?.size?.match(/(\d+)×(\d+)/);
      if (sizeMatch) {
        const [, width, height] = sizeMatch;
        const sqFtPerPiece = (parseFloat(width) * parseFloat(height)) / 92903.04;
        const coverage = (pcs * sqFtPerPiece)?.toFixed(2);
        setFormData(prev => ({ ...prev, boxCoverage: coverage }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData?.name?.trim()) newErrors.name = 'Product name is required';
    if (!formData?.code?.trim()) newErrors.code = 'Product code is required';
    if (!formData?.brand?.trim()) newErrors.brand = 'Brand is required';
    if (!formData?.category) newErrors.category = 'Category is required';
    if (!formData?.size) newErrors.size = 'Size is required';
    if (!formData?.finish) newErrors.finish = 'Finish is required';
    if (!formData?.purchasePrice || parseFloat(formData?.purchasePrice) <= 0) {
      newErrors.purchasePrice = 'Valid purchase price is required';
    }
    if (!formData?.sellingPrice || parseFloat(formData?.sellingPrice) <= 0) {
      newErrors.sellingPrice = 'Valid selling price is required';
    }
    if (parseFloat(formData?.sellingPrice) < parseFloat(formData?.purchasePrice)) {
      newErrors.sellingPrice = 'Selling price must be greater than purchase price';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      const productData = {
        ...formData,
        pcsPerBox: parseFloat(formData?.pcsPerBox) || 0,
        boxCoverage: parseFloat(formData?.boxCoverage) || 0,
        warehouseStock: parseFloat(formData?.warehouseStock) || 0,
        showroomStock: parseFloat(formData?.showroomStock) || 0,
        purchasePrice: parseFloat(formData?.purchasePrice),
        sellingPrice: parseFloat(formData?.sellingPrice),
        gstRate: parseFloat(formData?.gstRate),
        minStockLevel: parseFloat(formData?.minStockLevel) || 0,
        damagedStock: parseFloat(formData?.damagedStock) || 0
      };
      onSave(productData);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[1050]"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 bottom-0 w-full lg:w-[600px] bg-card border-l border-border z-[1100] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            {product ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-md transition-smooth"
            aria-label="Close panel"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Basic Information</h3>
            
            <Input
              label="Product Name"
              type="text"
              placeholder="e.g., Premium Glossy Wall Tile"
              value={formData?.name}
              onChange={(e) => handleChange('name', e?.target?.value)}
              error={errors?.name}
              required
            />

            <Input
              label="Product Code"
              type="text"
              placeholder="e.g., TL-WG-001"
              value={formData?.code}
              onChange={(e) => handleChange('code', e?.target?.value)}
              error={errors?.code}
              required
            />

            <Input
              label="Brand"
              type="text"
              placeholder="e.g., Kajaria, Somany"
              value={formData?.brand}
              onChange={(e) => handleChange('brand', e?.target?.value)}
              error={errors?.brand}
              required
            />

            <Select
              label="Category"
              placeholder="Select category"
              options={categoryOptions}
              value={formData?.category}
              onChange={(value) => handleChange('category', value)}
              error={errors?.category}
              required
            />

            <Select
              label="Size"
              placeholder="Select size"
              options={sizeOptions}
              value={formData?.size}
              onChange={(value) => handleChange('size', value)}
              error={errors?.size}
              required
            />

            <Select
              label="Finish"
              placeholder="Select finish"
              options={finishOptions}
              value={formData?.finish}
              onChange={(value) => handleChange('finish', value)}
              error={errors?.finish}
              required
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Box Specifications</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Pieces per Box"
                type="number"
                placeholder="e.g., 4"
                value={formData?.pcsPerBox}
                onChange={(e) => handleChange('pcsPerBox', e?.target?.value)}
                disabled={formData?.size === 'Slab'}
              />

              <Input
                label="Box Coverage (sq.ft)"
                type="number"
                placeholder="Auto-calculated"
                value={formData?.boxCoverage}
                onChange={(e) => handleChange('boxCoverage', e?.target?.value)}
                description={formData?.size === 'Slab' ? 'Enter slab area' : 'Auto-calculated from size'}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Stock Information</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Warehouse Stock"
                type="number"
                placeholder="0"
                value={formData?.warehouseStock}
                onChange={(e) => handleChange('warehouseStock', e?.target?.value)}
              />

              <Input
                label="Showroom Stock"
                type="number"
                placeholder="0"
                value={formData?.showroomStock}
                onChange={(e) => handleChange('showroomStock', e?.target?.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Min Stock Level"
                type="number"
                placeholder="e.g., 10"
                value={formData?.minStockLevel}
                onChange={(e) => handleChange('minStockLevel', e?.target?.value)}
                description="Alert when stock falls below"
              />

              <Input
                label="Damaged Stock"
                type="number"
                placeholder="0"
                value={formData?.damagedStock}
                onChange={(e) => handleChange('damagedStock', e?.target?.value)}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Pricing & GST</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Purchase Price (₹)"
                type="number"
                placeholder="e.g., 450"
                value={formData?.purchasePrice}
                onChange={(e) => handleChange('purchasePrice', e?.target?.value)}
                error={errors?.purchasePrice}
                required
              />

              <Input
                label="Selling Price (₹)"
                type="number"
                placeholder="e.g., 650"
                value={formData?.sellingPrice}
                onChange={(e) => handleChange('sellingPrice', e?.target?.value)}
                error={errors?.sellingPrice}
                required
              />
            </div>

            <Select
              label="GST Rate"
              options={gstOptions}
              value={formData?.gstRate}
              onChange={(value) => handleChange('gstRate', value)}
            />

            {formData?.purchasePrice && formData?.sellingPrice && (
              <div className="p-3 bg-success/10 border border-success/20 rounded-md">
                <div className="text-xs text-muted-foreground mb-1">Profit Margin</div>
                <div className="text-lg font-medium text-success">
                  ₹{(parseFloat(formData?.sellingPrice) - parseFloat(formData?.purchasePrice))?.toFixed(2)}
                  <span className="text-sm ml-2">
                    ({(((parseFloat(formData?.sellingPrice) - parseFloat(formData?.purchasePrice)) / parseFloat(formData?.purchasePrice)) * 100)?.toFixed(1)}%)
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Additional Details</h3>
            
            <Input
              label="Supplier"
              type="text"
              placeholder="e.g., ABC Tiles Pvt Ltd"
              value={formData?.supplier}
              onChange={(e) => handleChange('supplier', e?.target?.value)}
            />

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Description
              </label>
              <textarea
                value={formData?.description}
                onChange={(e) => handleChange('description', e?.target?.value)}
                placeholder="Enter product description, features, or notes..."
                rows={4}
                className="w-full px-4 py-3 rounded-md border border-border bg-input text-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-border sticky bottom-0 bg-card pb-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              className="flex-1"
            >
              {product ? 'Update Product' : 'Add Product'}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ProductFormPanel;