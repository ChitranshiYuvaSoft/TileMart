import React from 'react';
import Icon from '../../../components/AppIcon';


const BulkActionBar = ({ selectedCount, onExport, onDelete, onClearSelection }) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-2rem)] max-w-2xl">
      <div className="bg-primary text-primary-foreground rounded-lg elevation-4 px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
            <span className="text-sm font-bold">{selectedCount}</span>
          </div>
          <span className="text-sm font-medium">
            {selectedCount} {selectedCount === 1 ? 'product' : 'products'} selected
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onExport}
            className="px-4 py-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-md transition-smooth flex items-center gap-2"
          >
            <Icon name="Download" size={16} />
            <span className="hidden sm:inline text-sm font-medium">Export</span>
          </button>
          <button
            onClick={onDelete}
            className="px-4 py-2 bg-error/20 hover:bg-error/30 rounded-md transition-smooth flex items-center gap-2"
          >
            <Icon name="Trash2" size={16} />
            <span className="hidden sm:inline text-sm font-medium">Delete</span>
          </button>
          <button
            onClick={onClearSelection}
            className="p-2 hover:bg-primary-foreground/10 rounded-md transition-smooth"
            aria-label="Clear selection"
          >
            <Icon name="X" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkActionBar;