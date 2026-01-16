import React, { useEffect, useState } from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";

const OwnerEditModal = ({ isOpen, onClose, owner, onConfirm }) => {
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (owner) {
      setEmail(owner?.userId?.email || "");
      setPhoneNumber(owner?.userId?.phoneNumber || "");
      setAddress(owner?.userId?.address || "");
    }
  }, [owner]);

  if (!isOpen) return null;

  const validate = () => {
    if (!email) {
      setError("Email is required");
      return false;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Invalid email");
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onConfirm({
      email: email.trim(),
      phoneNumber: phoneNumber.trim(),
      address: address.trim(),
    });
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[1050]"
        onClick={onClose}
      />

      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-card border rounded-lg z-[1100] p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="Edit2" size={20} />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Edit Owner</h3>
            <p className="text-sm text-muted-foreground">
              Update owner details
            </p>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <Input label="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <Input label="Phone" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} />
          <Input label="Address" value={address} onChange={e => setAddress(e.target.value)} />
          {error && <p className="text-error text-sm">{error}</p>}
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} className="flex-1">
            Save
          </Button>
        </div>
        {error && <p className="text-error text-sm">{error}</p>}

      </div>
    </>
  );
};

export default OwnerEditModal;
