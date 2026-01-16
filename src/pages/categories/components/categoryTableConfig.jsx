import React from "react";

export const categoryColumns = [
  { key: "name", label: "Category" },
  { key: "code", label: "Code" },
  { key: "totalProducts", label: "Products" },
  {
    key: "isActive",
    label: "Status",
    render: (row) =>
      row.isActive ? (
        <span className="text-success">Active</span>
      ) : (
        <span className="text-error">Inactive</span>
      ),
  },
];

export const categoryActions = ({ onEdit, onDelete }) => [
  {
    icon: "Edit",
    onClick: (row) => onEdit(row),
  },
  {
    icon: "Trash2",
    className: "text-error",
    onClick: (row) => onDelete(row),
  },
];
