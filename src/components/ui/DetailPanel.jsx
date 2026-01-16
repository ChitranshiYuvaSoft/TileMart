import React from 'react';
import Icon from '../AppIcon';
import { formatDateLongWithTime } from 'utils/dateUtils';

const DetailPanel = ({
  title,
  icon,
  statusBadge,
  fields,
  timestamps
}) => {
  if (!fields || fields.length === 0) {
    return (
      <div className="bg-card border border-border rounded-[10px] p-6 text-center">
        <Icon name={icon} size={48} className="mx-auto mb-4 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          Select an item to view details
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-[10px] p-4 md:p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Icon name={icon} size={20} color="var(--color-primary)" />
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        {statusBadge}
      </div>

      {/* Fields */}
      <div className="space-y-4">
        {fields.map((field, idx) => (
          <div key={idx}>
            <label className="text-xs uppercase text-muted-foreground block mb-1">
              {field.label}
            </label>

            <div className="flex items-center gap-2 text-sm">
              {field.icon && <Icon name={field.icon} size={16} />}
              <span>{field.value || 'N/A'}</span>
            </div>
          </div>
        ))}

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div>
            <label className="text-xs uppercase text-muted-foreground block mb-1">
              Created At
            </label>
            <div className="text-sm">
              {formatDateLongWithTime(timestamps?.createdAt)}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase text-muted-foreground block mb-1">
              Updated At
            </label>
            <div className="text-sm">
              {formatDateLongWithTime(timestamps?.updatedAt)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPanel;
