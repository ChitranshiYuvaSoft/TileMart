import React from "react";
import { categoryColumns } from "./categoryTableConfig";
import { categoryActions } from "./categoryTableConfig";
import DataTable from "config/common/DataTable";
const CategoryTable = ({
  categories = [],
  loading = false,
  onEdit,
  onDelete,
}) => {
  // 🔑 normalize id → _id for DataTable
  const tableData = categories.map(c => ({
    ...c,
    _id: c.id,
  }));

  return (
    <DataTable
      columns={categoryColumns}
      data={tableData}
      loading={loading}
      actions={categoryActions({
        onEdit,
        onDelete,
      })}
    />
  );
};

export default CategoryTable;
