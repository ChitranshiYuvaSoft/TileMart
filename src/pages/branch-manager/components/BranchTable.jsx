import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllBranches,
  fetchBranchDetails,
  deleteBranchData,
} from "redux/slice/branchSlice";
import Button from "components/ui/Button";
import { formatDate } from "utils/dateUtils";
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

  /* ---------------- FETCH BRANCHES ---------------- */
  useEffect(() => {
    dispatch(fetchAllBranches());
  }, [dispatch]);

  /* ---------------- DETAILS ---------------- */
  const openDetails = (id) => {
    setIsDetailOpen(true);
    dispatch(fetchBranchDetails(id));
  };

  const closeDetails = () => setIsDetailOpen(false);

  /* ---------------- DELETE FLOW ---------------- */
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
        dispatch(fetchAllBranches()); // refresh list
      }
    });
  };

  return (
    <div className="bg-card border border-border rounded-[10px] p-4 md:p-6">
      {/* HEADER */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Branches</h2>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto border rounded-lg">
        {/* <table className="min-w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase">
            <tr>
              <th className="px-4 py-3 text-left">Branch Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Phone</th>
              <th className="px-4 py-3 text-left">Created</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            ) : branches.length ? (
              branches.map((branch) => (
                <tr key={branch._id} className="border-t">
                  <td className="px-4 py-3">{branch.branchName}</td>
                  <td className="px-4 py-3">
                    {branch.userId?.email || "-"}
                  </td>
                  <td className="px-4 py-3">
                    {branch.userId?.phoneNumber || "-"}
                  </td>
                  <td className="px-4 py-3">
                    {formatDate(branch.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        iconName="Eye"
                        onClick={() => openDetails(branch._id)}
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        iconName="Edit"
                        onClick={() => onEditBranch(branch)}
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        iconName="Trash2"
                        className="text-error"
                        onClick={() => openDeleteModal(branch)}
                      />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-6">
                  No branches found
                </td>
              </tr>
            )}
          </tbody>
        </table> */}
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

      {/* DETAILS MODAL */}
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

      {/* DELETE MODAL */}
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
