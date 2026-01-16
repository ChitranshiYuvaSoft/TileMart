import Button from "components/ui/Button";
import React from "react";
// import Button from "../ui/Button";
// import { formatDate } from "utils/dateUtils";

const DataTable = ({
  columns = [],
  data = [],
  loading = false,
  selectable = false,
  selectedIds = [],
  onSelect,
  onSelectAll,
  actions = [],
  pagination,
  onPageChange,
}) => {
  if (loading) {
    return (
      <div className="p-10 text-center">
        <div className="animate-spin h-8 w-8 border-b-2 border-primary mx-auto mb-3" />
        Loading...
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border rounded-lg">
      <table className="w-full text-sm">
        <thead className="bg-muted/50">
          <tr>
            {selectable && (
              <th className="px-4 py-3">
                <input
                  type="checkbox"
                  checked={
                    selectedIds.length === data.length && data.length > 0
                  }
                  onChange={(e) =>
                    onSelectAll(e.target.checked, data.map(d => d._id))
                  }
                />
              </th>
            )}

            {columns.map(col => (
              <th key={col.key} className="px-4 py-3 text-left">
                {col.label}
              </th>
            ))}

            {actions.length > 0 && (
              <th className="px-4 py-3 text-right">Actions</th>
            )}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + 2}
                className="text-center py-6"
              >
                No records found
              </td>
            </tr>
          ) : (
            data.map(row => (
              <tr key={row._id} className="border-t hover:bg-muted/40">
                {selectable && (
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(row._id)}
                      onChange={(e) =>
                        onSelect(row._id, e.target.checked)
                      }
                    />
                  </td>
                )}

                {columns.map(col => (
                  <td key={col.key} className="px-4 py-3">
                    {col.render
                      ? col.render(row)
                      : row[col.key] ?? "—"}
                  </td>
                ))}

                {actions.length > 0 && (
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      {actions.map(action => (
                        <Button
                          key={action.icon}
                          variant="ghost"
                          size="icon"
                          iconName={action.icon}
                          className={action.className}
                          disabled={action.disabled?.(row)}
                          onClick={() => action.onClick(row)}
                        />
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {pagination && (
        <div className="flex items-center justify-between p-4">
          <button
            disabled={pagination.page === 1}
            onClick={() => onPageChange(pagination.page - 1)}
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
            onClick={() => onPageChange(pagination.page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default DataTable;
