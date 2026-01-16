import React, { useState } from "react";
import { useDispatch } from "react-redux";
import Header from "../../components/ui/Header";
import BreadcrumbTrail from "../../components/ui/BreadcrumbTrail";
import Button from "../../components/ui/Button";
import BranchTable from "./components/BranchTable";
import BranchFormModal from "./components/BranchFormModal";
import DeleteBranchModal from "./components/DeleteBranchModal";
import { deleteBranchData } from "redux/slice/branchSlice";

const BranchManager = () => {
  const dispatch = useDispatch();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [branchToDelete, setBranchToDelete] = useState(null);

  const openCreateForm = () => {
    setEditingBranch(null);
    setIsFormOpen(true);
  };

  const openEditForm = (branch) => {
    setEditingBranch(branch);
    setIsFormOpen(true);
  };

  // const openDeleteModal = (_id) => {
  //   setIsDeleteOpen(true);
  // };

  const closeForm = () => {
    setIsFormOpen(false);
  };

  

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-16">
        <div className="w-full px-4 md:px-6 lg:px-8 py-6">
          <BreadcrumbTrail />

          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
            <div>
              <h1 className="text-3xl font-heading font-bold">
                Branch Management
              </h1>
              <p className="text-muted-foreground text-sm md:text-base">
                Manage your branches, locations, and branch managers.
              </p>
            </div>

            <Button
              variant="default"
              size="sm"
              iconName="Plus"
              iconPosition="left"
              onClick={openCreateForm}
            >
              Add Branch
            </Button>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="lg:col-span-2">
              <BranchTable
                openEditForm={openEditForm}
                // onDeleteBranch={aopenDeleteModal}
              />
            </div>

            <div className="space-y-4 md:space-y-6">
              <div className="bg-card border border-border rounded-[10px] p-4 md:p-6">
                <h2 className="text-lg font-semibold mb-2">
                  Branch Overview
                </h2>
                <p className="text-sm text-muted-foreground">
                  Organize branches across cities and showrooms.
                  Branches help segment inventory, billing, and staff access.
                </p>
              </div>

              <div className="bg-card border border-dashed border-border rounded-[10px] p-4 md:p-6">
                <p className="text-sm text-muted-foreground">
                  Coming soon: branch analytics, KPIs, and billing summaries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      <BranchFormModal
        isOpen={isFormOpen}
        onClose={closeForm}
        initialData={editingBranch}
      />

     
    </div>
  );
};

export default BranchManager;
