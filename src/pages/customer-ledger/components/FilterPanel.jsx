import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ filters, onFilterChange, onReset }) => {
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'credit_exceeded', label: 'Credit Limit Exceeded' },
    { value: 'inactive', label: 'Inactive' }
  ];

  const balanceRangeOptions = [
    { value: 'all', label: 'All Balances' },
    { value: '0-10000', label: '₹0 - ₹10,000' },
    { value: '10000-50000', label: '₹10,000 - ₹50,000' },
    { value: '50000-100000', label: '₹50,000 - ₹1,00,000' },
    { value: '100000+', label: 'Above ₹1,00,000' }
  ];

  const agingOptions = [
    { value: 'all', label: 'All Aging' },
    { value: '0-30', label: '0-30 days' },
    { value: '31-60', label: '31-60 days' },
    { value: '61-90', label: '61-90 days' },
    { value: '90+', label: 'Above 90 days' }
  ];

  return (
    <div className="p-4 md:p-6 bg-card rounded-lg border border-border elevation-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground flex items-center gap-2">
          <Icon name="Filter" size={20} />
          Filters
        </h3>
        <Button
          variant="ghost"
          size="sm"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={onReset}
        >
          Reset
        </Button>
      </div>
      <div className="space-y-4">
        <Select
          label="Status"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => onFilterChange('status', value)}
        />

        <Select
          label="Balance Range"
          options={balanceRangeOptions}
          value={filters?.balanceRange}
          onChange={(value) => onFilterChange('balanceRange', value)}
        />

        <Select
          label="Aging"
          options={agingOptions}
          value={filters?.aging}
          onChange={(value) => onFilterChange('aging', value)}
        />

        <div className="pt-2 border-t border-border">
          <Input
            label="From Date"
            type="date"
            value={filters?.fromDate}
            onChange={(e) => onFilterChange('fromDate', e?.target?.value)}
          />
        </div>

        <Input
          label="To Date"
          type="date"
          value={filters?.toDate}
          onChange={(e) => onFilterChange('toDate', e?.target?.value)}
        />
      </div>
    </div>
  );
};

export default FilterPanel;