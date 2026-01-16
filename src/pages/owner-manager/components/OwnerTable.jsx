import React, { useEffect, useState } from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import OwnerDetailPanel from "./OwnerDetailPanel";
import DeleteConfirmModal from "./DeleteConfirmModal";
import OwnerEditModal from "./OwnerEditModal";
import { useDispatch, useSelector } from "react-redux";
import { approveOwnerData, deleteOwnerData, fetchAllOwners, fetchOwnerDetails, updateOwnerData } from "redux/slice/userSlice";
import DataTable from "config/common/DataTable";
import { ownerActions, ownerColumns } from "./ownerTableConfig";

const OwnerTable = ({ onSelectOwner = () => { } }) => {
  const { owners, pagination, loading } = useSelector(state => state.user);

  const [searchQuery, setSearchQuery] = useState("");
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);

  const dispatch = useDispatch();

  // FETCH OWNERS
  useEffect(() => {
    dispatch(
      fetchAllOwners({
        page: pagination.page,
        limit: pagination.limit,
      })
    );
  }, [dispatch, pagination.page, pagination.limit]);


  // action handlers
  const onView = (_id) => {
    console.log("Fetching details for owner ID:", _id);
    setIsDetailOpen(true);
    dispatch(fetchOwnerDetails(_id));
  };

  const closeModal = () => {
    setIsDetailOpen(false);
  };

  const onApprove = (id) => {
    dispatch(approveOwnerData({ id, page: pagination.page, limit: pagination.limit }));
  }

  const onDelete = (id) => {
    setDeleteTargetId(id);
    setIsDeleteOpen(true);
  }


  const handleConfirmDelete = () => {
    if (!deleteTargetId) return;
    onSelectOwner(deleteTargetId, false);
    dispatch(deleteOwnerData({ id: deleteTargetId, page: pagination.page, limit: pagination.limit }));
    setIsDeleteOpen(false);
    setDeleteTargetId(null);
  }

  const onEdit = (owner) => {
    console.log("Editing owner: ", owner);
    if (!owner || !owner._id) return;
    setEditTarget(owner);
    setIsEditOpen(true);
  };

  const handleUpdateOwner = (data) => {
    console.log("Update data received in OwnerTable:", data);
    console.log("Edit target:", editTarget._id);
    if (!editTarget?._id) return;
    dispatch(updateOwnerData({
      id: editTarget._id,
      data: {
        email: data.email,
        phoneNumber: data.phoneNumber,
        address: data.address,
      }
    }))
    console.log("Update owner data called");
    setIsEditOpen(false)
  }

  // LOADING
  if (loading) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <div className="animate-spin h-10 w-10 border-b-2 border-primary mx-auto mb-4" />
        <p className="text-muted-foreground">Loading owners...</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Icon name="Users" size={20} />
            <h2 className="text-lg font-semibold">Owners</h2>
            <span className="text-muted-foreground text-sm">
              ({owners.length})
            </span>
          </div>

          <Input
            type="search"
            placeholder="Search by email / phone"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-xs"
          />
        </div>

        <div className="overflow-x-auto">
          <DataTable
            columns={ownerColumns}
            data={owners}
            loading={loading}
            actions={ownerActions({
              onView: onView,
              onEdit: onEdit,
              onDelete: onDelete,
              onApprove: onApprove,
            })}
          />
        </div>
      </div>

      {/* Owner Details MODAL */}
      {isDetailOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative w-full max-w-2xl">
            <Button
              variant="ghost"
              size="icon"
              iconName="X"
              onClick={closeModal}
              className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
            />
            <OwnerDetailPanel />
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setDeleteTargetId(null);
        }}
        onConfirm={handleConfirmDelete}
      />

      {/* Edit Owner Modal */}
      <OwnerEditModal
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setEditTarget(null);
        }}
        owner={editTarget}
        onConfirm={handleUpdateOwner}
      />
    </>
  );
};

export default OwnerTable;
