import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../components/ui/Header";
import BreadcrumbTrail from "../../components/ui/BreadcrumbTrail";
import OwnerTable from "./components/OwnerTable";
import OwnerActionsBar from "./components/OwnerActionsBar";
import DeleteConfirmModal from "./components/DeleteConfirmModal";
import { deleteMultipleOwners, approveMultipleOwners } from "redux/slice/userSlice";
import ApproveConfirmModal from "./components/ApproveConfirmModal";

const OwnerManager = () => {
    const dispatch = useDispatch();
    const [selectedOwners, setSelectedOwners] = useState([]);
    const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);

    const handleSelectOwner = (id, checked) => {
        setSelectedOwners((prev) => {
            if (checked) return [...new Set([...prev, id])];
            return prev.filter((i) => i !== id);
        });
    };

    const handleSelectAll = (checked, visibleIds = []) => {
        if (checked) {
            setSelectedOwners((prev) => Array.from(new Set([...prev, ...visibleIds])));
        } else {
            setSelectedOwners((prev) => prev.filter((id) => !visibleIds.includes(id)));
        }
    };

    const [isBulkApproveOpen, setIsBulkApproveOpen] = useState(false);

    const handleBulkApprove = () => {
        setIsBulkApproveOpen(true);
    };

    const handleBulkDeleteConfirm = async () => {
        if (selectedOwners.length === 0) return;
        dispatch(deleteMultipleOwners(selectedOwners));
        setSelectedOwners([]);
        setIsBulkDeleteOpen(false);
    };

    const handleBulkApproveConfirm = async () => {
        if (selectedOwners.length === 0) return;
        dispatch(approveMultipleOwners(selectedOwners));
        setSelectedOwners([]);
        setIsBulkApproveOpen(false);
    };

    const allOwners = useSelector(state => state.user.owners || []);
    const selectedPendingCount = selectedOwners.filter(id => allOwners.find(o => o._id === id && !o.isApproved)).length;
    const hasPendingOwners = selectedPendingCount > 0;

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <div className="w-full px-4 md:px-6 lg:px-8 py-6">
                    <BreadcrumbTrail />
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="text-3xl font-heading font-bold">
                                Owner Management
                            </h1>
                            <p className="text-muted-foreground">
                                Manage owners, approve requests, and assign roles
                            </p>
                        </div>
                    </div>

                    {
                        selectedOwners.length > 0 && (
                            <OwnerActionsBar
                                selectedCount={selectedOwners.length}
                                onBulkApprove={handleBulkApprove}
                                onBulkDelete={() => setIsBulkDeleteOpen(true)}
                                hasPendingOwners={hasPendingOwners}
                            />)
                    }

                    <OwnerTable
                        selectedOwners={selectedOwners}
                        onSelectOwner={handleSelectOwner}
                        onSelectAll={handleSelectAll}
                    />

                    <DeleteConfirmModal
                        isOpen={isBulkDeleteOpen}
                        onClose={() => setIsBulkDeleteOpen(false)}
                        ownerCount={selectedOwners.length}
                        onConfirm={handleBulkDeleteConfirm}
                    />

                    <ApproveConfirmModal
                        isOpen={isBulkApproveOpen}
                        onClose={() => setIsBulkApproveOpen(false)}
                        ownerCount={selectedPendingCount}
                        onConfirm={handleBulkApproveConfirm}
                    />
                </div>
            </main>
        </div>
    );
};

export default OwnerManager;
