import DetailPanel from 'components/ui/DetailPanel';
import React from 'react';
import { useSelector } from 'react-redux';

const OwnerDetailPanel = () => {
  const { selectedOwner } = useSelector(state => state.user);

  if (!selectedOwner) {
    return <DetailPanel icon="User" />;
  }

  const isApproved =
    selectedOwner?.isApproved ||
    selectedOwner?.role?.includes('OWNER') ||
    selectedOwner?.role?.includes('MANAGER');

  const statusBadge = (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
        ${isApproved
          ? 'bg-success/10 text-success border border-success/20'
          : 'bg-warning/10 text-warning border border-warning/20'
        }`}
    >
      {isApproved ? 'Approved' : 'Pending Approval'}
    </span>
  );

  return (
    <DetailPanel
      title="Owner Details"
      icon="User"
      statusBadge={statusBadge}
      fields={[
        {
          label: 'Email Address',
          icon: 'Mail',
          value: selectedOwner?.userId?.email
        },
        {
          label: 'Phone Number',
          icon: 'Phone',
          value: selectedOwner?.userId?.phoneNumber
        },
        {
          label: 'Address',
          icon: 'MapPin',
          value: selectedOwner?.userId?.address
        },
        {
          label: 'Roles',
          type: 'badges',
          value: selectedOwner?.userId?.role
        }
      ]}
      timestamps={{
        createdAt: selectedOwner?.createdAt,
        updatedAt: selectedOwner?.updatedAt
      }}
    />
  );
};

export default OwnerDetailPanel;
