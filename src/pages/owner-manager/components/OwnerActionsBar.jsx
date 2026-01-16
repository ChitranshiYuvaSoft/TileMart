import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OwnerActionsBar = ({ onAddNew, onBulkApprove, onBulkDelete, selectedCount = 0, hasPendingOwners = false }) => {
  return (
    <div className="bg-card border border-border rounded-[10px] p-4 md:p-6 mb-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Icon name="Settings" size={20} color="var(--color-primary)" />
            <h2 className="text-lg font-heading font-semibold text-foreground">Actions</h2>
          </div>
          {selectedCount > 0 && (
            <span className="text-sm text-muted-foreground">
              {selectedCount} owner{selectedCount !== 1 ? 's' : ''} selected
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* {selectedCount === 0 ? (
            <Button
              variant="default"
              size="default"
              iconName="Plus"
              iconPosition="left"
              onClick={onAddNew}
            >
              Add Owner
            </Button>
          ) : (
            <> */}
              <Button
                variant="success"
                size="default"
                iconName="CheckCircle"
                iconPosition="left"
                onClick={onBulkApprove}
                disabled={!hasPendingOwners}
              >
                Approve Selected
              </Button>
              <Button
                variant="destructive"
                size="default"
                iconName="Trash2"
                iconPosition="left"
                onClick={onBulkDelete}
              >
                Delete Selected
              </Button>
            {/* </>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default OwnerActionsBar;
