import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const StockReportModal = ({ isOpen, onClose }) => {
  const [reportType, setReportType] = useState('');
  const [location, setLocation] = useState('');
  const [includeOptions, setIncludeOptions] = useState({
    lowStock: false,
    outOfStock: false,
    damaged: false,
    aging: false
  });

  const reportTypeOptions = [
    { value: 'current', label: 'Current Stock Report' },
    { value: 'movement', label: 'Stock Movement Report' },
    { value: 'valuation', label: 'Stock Valuation Report' },
    { value: 'aging', label: 'Stock Aging Report' }
  ];

  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'warehouse', label: 'Warehouse Only' },
    { value: 'showroom', label: 'Showroom Only' }
  ];

  const handleCheckboxChange = (field, checked) => {
    setIncludeOptions(prev => ({ ...prev, [field]: checked }));
  };

  const handleGenerate = () => {
    console.log('Generating report:', { reportType, location, includeOptions });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[1100]" onClick={onClose} />
      <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-lg elevation-4 w-full max-w-lg max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">Generate Stock Report</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-md hover:bg-muted transition-smooth flex items-center justify-center"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <div className="p-4 md:p-6 space-y-4">
            <Select
              label="Report Type"
              placeholder="Select report type"
              options={reportTypeOptions}
              value={reportType}
              onChange={setReportType}
              required
            />

            <Select
              label="Location Filter"
              placeholder="Select location"
              options={locationOptions}
              value={location}
              onChange={setLocation}
              required
            />

            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Include in Report</label>
              <div className="space-y-2">
                <Checkbox
                  label="Low Stock Items"
                  checked={includeOptions?.lowStock}
                  onChange={(e) => handleCheckboxChange('lowStock', e?.target?.checked)}
                />
                <Checkbox
                  label="Out of Stock Items"
                  checked={includeOptions?.outOfStock}
                  onChange={(e) => handleCheckboxChange('outOfStock', e?.target?.checked)}
                />
                <Checkbox
                  label="Damaged Stock"
                  checked={includeOptions?.damaged}
                  onChange={(e) => handleCheckboxChange('damaged', e?.target?.checked)}
                />
                <Checkbox
                  label="Stock Aging Analysis"
                  checked={includeOptions?.aging}
                  onChange={(e) => handleCheckboxChange('aging', e?.target?.checked)}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <Button 
                variant="default" 
                iconName="FileText" 
                iconPosition="left" 
                onClick={handleGenerate}
                disabled={!reportType || !location}
                fullWidth
              >
                Generate Report
              </Button>
              <Button variant="outline" onClick={onClose} fullWidth>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StockReportModal;