import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, ownerCount = 1 }) => {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[1050]"
        onClick={onClose}
      />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-md bg-card border border-border rounded-lg elevation-4 z-[1100] p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Icon name="AlertTriangle" size={24} className="text-error" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
              Delete {ownerCount === 1 ? 'Owner' : 'Owners'}?
            </h3>
            <p className="text-sm text-muted-foreground">
              {ownerCount === 1
                ? 'This action cannot be undone. The owner and related data will be permanently removed.'
                : `This action cannot be undone. All ${ownerCount} selected owners and their data will be permanently removed.`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            className="flex-1"
          >
            Delete {ownerCount === 1 ? 'Owner' : `${ownerCount} Owners`}
          </Button>
        </div>
      </div>
    </>
  );
};

export default DeleteConfirmModal;
