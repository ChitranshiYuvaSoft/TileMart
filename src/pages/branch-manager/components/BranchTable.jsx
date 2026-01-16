import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllBranches,
  fetchBranchDetails,
  deleteBranchData,
} from "redux/slice/branchSlice";
import Button from "components/ui/Button";
import BranchDetailPanel from "./BranchDetailPanel";
import DeleteBranchModal from "./DeleteBranchModal";
import DataTable from "config/common/DataTable";
import { branchActions, branchColumns } from "./branchTableConfig";

const BranchTable = ({ openEditForm }) => {
  const dispatch = useDispatch();
  const { branches = [], loading } = useSelector((state) => state.branch);

  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [branchToDelete, setBranchToDelete] = useState(null);

  useEffect(() => {
    dispatch(fetchAllBranches());
  }, [dispatch]);

  const openDetails = (id) => {
    setIsDetailOpen(true);
    dispatch(fetchBranchDetails(id));
  };

  const closeDetails = () => setIsDetailOpen(false);

  const openDeleteModal = (branch) => {
    setBranchToDelete(branch);
    setIsDeleteOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteOpen(false);
    setBranchToDelete(null);
  };

  const confirmDelete = () => {
    if (!branchToDelete?._id) return;

    dispatch(deleteBranchData(branchToDelete._id)).then((action) => {
      if (!action.error) {
        closeDeleteModal();
        dispatch(fetchAllBranches());
      }
    });
  };

  return (
    <div className="bg-card border border-border rounded-[10px] p-4 md:p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Branches</h2>
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <DataTable
          columns={branchColumns}
          data={branches}
          loading={loading}
          actions={branchActions({
            onView: openDetails,
            onEdit: openEditForm,
            onDelete: openDeleteModal,
          })}
        />
      </div>

      {isDetailOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="relative w-full max-w-2xl">
            <Button
              variant="ghost"
              size="icon"
              iconName="X"
              onClick={closeDetails}
              className="absolute top-1 right-3"
            />
            <BranchDetailPanel />
          </div>
        </div>
      )}

      <DeleteBranchModal
        isOpen={isDeleteOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        branch={branchToDelete}
      />
    </div>
  );
};

export default BranchTable;
