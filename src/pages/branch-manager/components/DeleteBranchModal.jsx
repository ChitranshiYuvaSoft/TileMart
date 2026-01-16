import React from "react";
import Button from "../../../components/ui/Button";

const DeleteBranchModal = ({ isOpen, onClose, onConfirm, branch }) => {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-[1050] bg-black/40"
        onClick={onClose}
      />

      <div className="fixed inset-0 z-[1100] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-card border rounded-[12px]">
          <div className="px-5 py-4 border-b">
            <h2 className="text-lg font-semibold">Delete Branch</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                {branch?.branchName}
              </span>
              ? This action cannot be undone.
            </p>
          </div>

          <div className="px-5 py-4 flex justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              iconName="Trash2"
              onClick={onConfirm}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeleteBranchModal;
