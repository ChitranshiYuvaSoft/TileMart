import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';


const FilterBar = ({ filters, onFilterChange, onSearch, searchQuery }) => {
  const categoryOptions = [
    { value: '', label: 'All Categories' },
    { value: 'Wall', label: 'Wall Tiles' },
    { value: 'Floor', label: 'Floor Tiles' },
    { value: 'Marble', label: 'Marble' },
    { value: 'Granite', label: 'Granite' }
  ];

  const brandOptions = [
    { value: '', label: 'All Brands' },
    { value: 'Kajaria', label: 'Kajaria' },
    { value: 'Somany', label: 'Somany' },
    { value: 'Nitco', label: 'Nitco' },
    { value: 'Johnson', label: 'Johnson' },
    { value: 'Orient Bell', label: 'Orient Bell' }
  ];

  const sizeOptions = [
    { value: '', label: 'All Sizes' },
    { value: '600×600', label: '600×600 mm' },
    { value: '1200×600', label: '1200×600 mm' },
    { value: '800×800', label: '800×800 mm' },
    { value: '300×600', label: '300×600 mm' }
  ];

  const stockOptions = [
    { value: '', label: 'All Stock' },
    { value: 'in-stock', label: 'In Stock' },
    { value: 'low-stock', label: 'Low Stock' },
    { value: 'out-of-stock', label: 'Out of Stock' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-4">
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
        <div className="flex-1 w-full lg:w-auto">
          <div className="relative">
            <Icon
              name="Search"
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Search by name, code, or brand..."
              value={searchQuery}
              onChange={(e) => onSearch(e?.target?.value)}
              className="w-full h-10 pl-10 pr-4 rounded-md border border-border bg-input text-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
          <button
            onClick={() => onFilterChange('category', '')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-smooth ${
              filters?.category === '' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            All
          </button>
          <button
            onClick={() => onFilterChange('category', 'Wall')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-smooth ${
              filters?.category === 'Wall' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Wall
          </button>
          <button
            onClick={() => onFilterChange('category', 'Floor')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-smooth ${
              filters?.category === 'Floor' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Floor
          </button>
          <button
            onClick={() => onFilterChange('category', 'Marble')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-smooth ${
              filters?.category === 'Marble' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Marble
          </button>
          <button
            onClick={() => onFilterChange('category', 'Granite')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-smooth ${
              filters?.category === 'Granite' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Granite
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Select
          placeholder="Filter by brand"
          options={brandOptions}
          value={filters?.brand}
          onChange={(value) => onFilterChange('brand', value)}
        />

        <Select
          placeholder="Filter by size"
          options={sizeOptions}
          value={filters?.size}
          onChange={(value) => onFilterChange('size', value)}
        />

        <Select
          placeholder="Filter by stock"
          options={stockOptions}
          value={filters?.stock}
          onChange={(value) => onFilterChange('stock', value)}
        />

        <button
          onClick={() => {
            onFilterChange('category', '');
            onFilterChange('brand', '');
            onFilterChange('size', '');
            onFilterChange('stock', '');
            onSearch('');
          }}
          className="h-10 px-4 rounded-md border border-border bg-card text-foreground hover:bg-muted transition-smooth flex items-center justify-center gap-2"
        >
          <Icon name="X" size={16} />
          <span className="text-sm font-medium">Clear Filters</span>
        </button>
      </div>
    </div>
  );
};

export default FilterBar;