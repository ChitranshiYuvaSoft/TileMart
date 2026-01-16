import { formatDate } from "utils/dateUtils";

export const ownerColumns = [
  {
    key: "email",
    label: "Email",
    render: o => o.userId?.email,
  },
  {
    key: "phone",
    label: "Phone",
    render: o => o.userId?.phoneNumber,
  },
  {
    key: "role",
    label: "Role",
    render: o =>
      o.userId?.role?.map(r => (
        <span key={r} className="mr-1 px-2 py-0.5 text-xs bg-primary/10 rounded">
          {r}
        </span>
      )),
  },
  {
    key: "status",
    label: "Status",
    render: o =>
      o.isApproved ? (
        <span className="text-success">Approved</span>
      ) : (
        <span className="text-warning">Pending</span>
      ),
  },
  {
    key: "createdAt",
    label: "Created",
    render: o => formatDate(o.createdAt),
  },
];
