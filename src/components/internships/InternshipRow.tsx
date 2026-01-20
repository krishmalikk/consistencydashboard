import { useState } from 'react';
import { Trash2, ExternalLink, Edit2, Check, X } from 'lucide-react';
import type { InternshipApplication, ApplicationStatus } from '../../types';
import { STATUS_LABELS } from '../../types';
import { StatusBadge } from './StatusBadge';
import { Button } from '../ui/Button';
import { formatDate } from '../../utils/dateUtils';

interface InternshipRowProps {
  internship: InternshipApplication;
  onUpdate: (id: string, updates: Partial<InternshipApplication>) => void;
  onDelete: (id: string) => void;
}

export function InternshipRow({ internship, onUpdate, onDelete }: InternshipRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    company: internship.company,
    role: internship.role,
    location: internship.location,
    notes: internship.notes,
  });

  const handleSave = () => {
    onUpdate(internship.id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      company: internship.company,
      role: internship.role,
      location: internship.location,
      notes: internship.notes,
    });
    setIsEditing(false);
  };

  const handleStatusChange = (status: ApplicationStatus) => {
    onUpdate(internship.id, {
      status,
      applicationDate: status !== 'not_applied' ? new Date().toISOString() : null,
    });
  };

  if (isEditing) {
    return (
      <tr className="border-b border-border bg-bg-hover/30">
        <td className="px-4 py-3">
          <input
            type="text"
            value={editData.company}
            onChange={(e) => setEditData({ ...editData, company: e.target.value })}
            className="w-full px-2 py-1 bg-bg-secondary border border-border rounded text-sm text-text-primary"
          />
        </td>
        <td className="px-4 py-3">
          <input
            type="text"
            value={editData.role}
            onChange={(e) => setEditData({ ...editData, role: e.target.value })}
            className="w-full px-2 py-1 bg-bg-secondary border border-border rounded text-sm text-text-primary"
          />
        </td>
        <td className="px-4 py-3">
          <input
            type="text"
            value={editData.location}
            onChange={(e) => setEditData({ ...editData, location: e.target.value })}
            className="w-full px-2 py-1 bg-bg-secondary border border-border rounded text-sm text-text-primary"
          />
        </td>
        <td className="px-4 py-3">
          <StatusBadge status={internship.status} />
        </td>
        <td className="px-4 py-3 text-sm text-text-secondary">
          {internship.applicationDate ? formatDate(internship.applicationDate) : '-'}
        </td>
        <td className="px-4 py-3">
          <input
            type="text"
            value={editData.notes}
            onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
            className="w-full px-2 py-1 bg-bg-secondary border border-border rounded text-sm text-text-primary"
            placeholder="Add notes..."
          />
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={handleSave} className="p-1 text-green-400">
              <Check className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleCancel} className="p-1 text-red-400">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-b border-border hover:bg-bg-hover/30 transition-colors">
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="font-medium text-text-primary">{internship.company}</span>
          {internship.url && (
            <a
              href={internship.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent-green"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-text-secondary">{internship.role}</td>
      <td className="px-4 py-3 text-sm text-text-secondary">{internship.location}</td>
      <td className="px-4 py-3">
        <select
          value={internship.status}
          onChange={(e) => handleStatusChange(e.target.value as ApplicationStatus)}
          className="bg-transparent text-sm cursor-pointer focus:outline-none"
        >
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value} className="bg-bg-card">
              {label}
            </option>
          ))}
        </select>
        <div className="mt-1">
          <StatusBadge status={internship.status} />
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-text-secondary">
        {internship.applicationDate ? formatDate(internship.applicationDate) : '-'}
      </td>
      <td className="px-4 py-3 text-sm text-text-muted max-w-[200px] truncate">
        {internship.notes || '-'}
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)} className="p-1">
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(internship.id)}
            className="p-1 text-red-400 hover:text-red-300"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </td>
    </tr>
  );
}
