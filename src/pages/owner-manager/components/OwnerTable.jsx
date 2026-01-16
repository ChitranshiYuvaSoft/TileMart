import React, { useEffect, useState } from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import OwnerDetailPanel from "./OwnerDetailPanel";
import DeleteConfirmModal from "./DeleteConfirmModal";
import OwnerEditModal from "./OwnerEditModal";
import { useDispatch, useSelector } from "react-redux";
import { approveOwnerData, deleteOwnerData, fetchAllOwners, fetchOwnerDetails, updateOwnerData } from "redux/slice/userSlice";
import { formatDate } from "utils/dateUtils";

const OwnerTable = ({ selectedOwners = [], onSelectOwner = () => {}, onSelectAll = () => {} }) => {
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

  // search filter
  const filteredOwners = owners.filter((owner) => {
    const q = searchQuery.toLowerCase();
    return (
      owner?.userId?.email?.toLowerCase().includes(q) ||
      owner?.userId?.phoneNumber?.includes(searchQuery)
    );
  });


  const getStatusBadge = (owner) => (
    <span
      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${owner?.isApproved
        ? "bg-success/10 text-success border border-success/20"
        : "bg-warning/10 text-warning border border-warning/20"
        }`}
    >
      {owner?.isApproved ? "Approved" : "Pending"}
    </span>
  );


  // action handlers
  const handleViewDetails = (_id) => {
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
    // open confirmation modal
    setDeleteTargetId(id);
    setIsDeleteOpen(true);
  }

  const onEdit = (owner) => {
    console.log("Editing owner: ", owner);
    setEditTarget(owner);
    setIsEditOpen(true);
  }

  const handleConfirmDelete = () => {
    if (!deleteTargetId) return;
    // If this owner was selected in bulk selection, remove it from selection
    onSelectOwner(deleteTargetId, false);
    dispatch(deleteOwnerData({ id: deleteTargetId, page: pagination.page, limit: pagination.limit }));
    setIsDeleteOpen(false);
    setDeleteTargetId(null);
  }

  const handleEditConfirm = (data) => {
    if (!editTarget) return;
    // Send only changed fields (simple behavior: send provided values)
    dispatch(updateOwnerData({ id: editTarget._id, data: { userId: { email: data.email, phoneNumber: data.phoneNumber }, address: data.address }, page: pagination.page, limit: pagination.limit }));
    setIsEditOpen(false);
    setEditTarget(null);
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

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={
                      selectedOwners.length === filteredOwners.length &&
                      filteredOwners.length > 0
                    }
                    onChange={(e) => onSelectAll(e.target.checked, filteredOwners.map(o => o._id))}
                  />
                </th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Phone</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Created</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredOwners.map((owner) => (
                <tr key={owner._id} className="border-b hover:bg-muted/40">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedOwners.includes(owner._id)}
                      onChange={(e) => onSelectOwner(owner._id, e.target.checked)}
                    />
                  </td>

                  <td className="px-4 py-3">{owner?.userId?.email}</td>
                  <td className="px-4 py-3">
                    {owner?.userId?.phoneNumber || "—"}
                  </td>

                  <td className="px-4 py-3">
                    {owner?.userId?.role?.map((r, i) => (
                      <span
                        key={i}
                        className="inline-flex mr-1 px-2 py-0.5 text-xs rounded bg-primary/10 border border-primary/20"
                      >
                        {r}
                      </span>
                    ))}
                  </td>

                  <td className="px-4 py-3">{getStatusBadge(owner)}</td>

                  <td className="px-4 py-3 text-muted-foreground">
                    {formatDate(owner.createdAt)}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        iconName="Eye"
                        onClick={() => handleViewDetails(owner._id)}
                      />

                      <Button
                        variant="ghost"
                        size="icon"
                        iconName="Edit"
                        onClick={() => onEdit(owner)}
                      />

                      {!owner.isApproved ? (
                        <Button
                          variant="ghost"
                          size="icon"
                          iconName="CheckCircle"
                          onClick={() => onApprove(owner._id)}
                          className="text-success"
                        />
                      ) : (
                        <Button
                          variant="ghost"
                          size="icon"
                          iconName="CheckCircle"
                          disabled
                        />
                      )}

                      <Button
                        variant="ghost"
                        size="icon"
                        iconName="Trash2"
                        onClick={() => onDelete(owner._id)}
                        className="text-error"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Pagination */}
          <div className="flex items-center gap-4 mt-4">
            <button
              disabled={pagination.page === 1}
              onClick={() =>
                dispatch(
                  fetchAllOwners({
                    page: pagination.page - 1,
                    limit: pagination.limit,
                  })
                )
              }
            >
              Prev
            </button>

            <span>
              Page {pagination.page} of{" "}
              {Math.ceil(pagination.total / pagination.limit)}
            </span>

            <button
              disabled={
                pagination.page >=
                Math.ceil(pagination.total / pagination.limit)
              }
              onClick={() =>
                dispatch(
                  fetchAllOwners({
                    page: pagination.page + 1,
                    limit: pagination.limit,
                  })
                )
              }
            >
              Next
            </button>
          </div>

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
        onConfirm={handleEditConfirm}
      />
    </>
  );
};

export default OwnerTable;
