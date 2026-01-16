import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import {
  createNewBranch,
  updateBranchData,
} from "redux/slice/branchSlice";

const initialFormState = {
  branchName: "",
  email: "",
  password: "",
  phoneNumber: "",
  address: "",
};

const BranchFormModal = ({ isOpen, onClose, initialData }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.branch);

  const isEditMode = Boolean(initialData?._id);
  const [form, setForm] = useState(initialFormState);

  useEffect(() => {
    if (!isOpen) return;

    if (isEditMode) {
      setForm({
        ...initialFormState,
        branchName: initialData?.branchName || "",
      });
    } else {
      setForm(initialFormState);
    }
  }, [isOpen, isEditMode, initialData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEditMode) {
      dispatch(
        updateBranchData({
          id: initialData._id,
          data: { branchName: form.branchName },
        })
      ).then((action) => {
        if (!action.error) onClose();
      });
    } else {
      dispatch(createNewBranch(form)).then((action) => {
        if (!action.error) onClose();
      });
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[1050] bg-black/40"
        onClick={onClose}
      />

      <div className="fixed inset-0 z-[1100] flex items-center justify-center px-4">
        <div className="w-full max-w-lg bg-card border rounded-xl">
          <div className="px-5 py-4 border-b">
            <h2 className="text-lg font-semibold">
              {isEditMode ? "Edit Branch Name" : "Create Branch"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {isEditMode
                ? "Update branch name"
                : "Add a new branch"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
            <Input
              label="Branch Name"
              name="branchName"
              required
              value={form.branchName}
              onChange={handleChange}
            />

            {!isEditMode && (
              <>
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                />

                <Input
                  label="Password"
                  name="password"
                  type="password"
                  required
                  value={form.password}
                  onChange={handleChange}
                />

                <Input
                  label="Phone Number"
                  name="phoneNumber"
                  required
                  value={form.phoneNumber}
                  onChange={handleChange}
                />

                <Input
                  label="Address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                />
              </>
            )}

            <div className="flex justify-end gap-3 pt-3 border-t">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button type="submit" size="sm" loading={loading}>
                {isEditMode ? "Save" : "Create Branch"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default BranchFormModal;
