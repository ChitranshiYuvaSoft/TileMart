import React from 'react';
import { useSelector } from 'react-redux';
import DetailPanel from 'components/ui/DetailPanel';

const BranchDetailPanel = () => {
  const {selectedBranch} = useSelector(state => state.branch);

  console.log(selectedBranch, "selectbranch")

  if (!selectedBranch) {
    return <DetailPanel icon="Building" />;
  }

  return (
    <DetailPanel
      title="Branch Details"
      icon="Building"
      statusBadge={
        <span className="px-3 py-1 text-sm mr-7 rounded-full bg-success/10 text-success border border-success/20">
          Active
        </span>
      }
      fields={[
        {
          label: 'Branch Name',
          icon: 'Building',
          value: selectedBranch.data.branchName
        },
        {
          label: 'User Email',
          icon: 'User',
          value: selectedBranch.data.userId.email
        },
        {
          label: 'Phone',
          icon: 'Phone',
          value: selectedBranch.data.userId.phoneNumber
        },
        {
          label: 'Address',
          icon: 'MapPin',
          value: selectedBranch.data.userId.address
        }
      ]}
      timestamps={{
        createdAt: selectedBranch.data.createdAt,
        updatedAt: selectedBranch.data.updatedAt
      }}
    />
  );
};

export default BranchDetailPanel;
