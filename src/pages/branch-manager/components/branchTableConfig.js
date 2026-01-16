import { formatDate } from "utils/dateUtils";

export const branchColumns = [
  { key: "branchName", label: "Branch Name" },
  {
    key: "email",
    label: "Email",
    render: row => row.userId?.email,
  },
  {
    key: "phone",
    label: "Phone",
    render: row => row.userId?.phoneNumber,
  },
  {
    key: "createdAt",
    label: "Created",
    render: row => formatDate(row.createdAt),
  },
];

export const branchActions = ({ onView, onEdit, onDelete }) => [
  { icon: "Eye", onClick: row => onView(row._id) },
  { icon: "Edit", onClick: row => onEdit(row) },
  {
    icon: "Trash2",
    className: "text-error",
    onClick: row => onDelete(row),
  },
];
