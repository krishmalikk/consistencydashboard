import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Plus, Filter } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { InternshipRow } from './InternshipRow';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import type { ApplicationStatus } from '../../types';
import { STATUS_LABELS } from '../../types';

type SortField = 'company' | 'role' | 'status' | 'applicationDate';
type SortDirection = 'asc' | 'desc';

export function InternshipTable() {
  const { internships, addInternship, updateInternship, deleteInternship } = useStore();
  const [sortField, setSortField] = useState<SortField>('company');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [filterStatus, setFilterStatus] = useState<ApplicationStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newInternship, setNewInternship] = useState({
    company: '',
    role: '',
    location: '',
    url: '',
    notes: '',
  });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedInternships = useMemo(() => {
    let result = [...internships];

    // Filter by status
    if (filterStatus !== 'all') {
      result = result.filter((i) => i.status === filterStatus);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.company.toLowerCase().includes(query) ||
          i.role.toLowerCase().includes(query) ||
          i.location.toLowerCase().includes(query)
      );
    }

    // Sort
    result.sort((a, b) => {
      let aVal: string | number = a[sortField] || '';
      let bVal: string | number = b[sortField] || '';

      if (sortField === 'applicationDate') {
        aVal = a.applicationDate ? new Date(a.applicationDate).getTime() : 0;
        bVal = b.applicationDate ? new Date(b.applicationDate).getTime() : 0;
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [internships, sortField, sortDirection, filterStatus, searchQuery]);

  const handleAddInternship = () => {
    if (!newInternship.company || !newInternship.role) return;

    addInternship({
      ...newInternship,
      status: 'not_applied',
      applicationDate: null,
    });

    setNewInternship({ company: '', role: '', location: '', url: '', notes: '' });
    setIsAddModalOpen(false);
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  return (
    <div className="bg-bg-card rounded-xl border border-border overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 border-b border-border flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Input
            placeholder="Search companies, roles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-xs"
          />

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-text-muted" />
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as ApplicationStatus | 'all')}
              options={[
                { value: 'all', label: 'All Statuses' },
                ...Object.entries(STATUS_LABELS).map(([value, label]) => ({
                  value,
                  label,
                })),
              ]}
              className="w-36"
            />
          </div>
        </div>

        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Application
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-bg-secondary text-left">
              <th
                className="px-4 py-3 text-sm font-medium text-text-secondary cursor-pointer hover:text-text-primary"
                onClick={() => handleSort('company')}
              >
                <div className="flex items-center gap-1">
                  Company
                  <SortIcon field="company" />
                </div>
              </th>
              <th
                className="px-4 py-3 text-sm font-medium text-text-secondary cursor-pointer hover:text-text-primary"
                onClick={() => handleSort('role')}
              >
                <div className="flex items-center gap-1">
                  Role
                  <SortIcon field="role" />
                </div>
              </th>
              <th className="px-4 py-3 text-sm font-medium text-text-secondary">Location</th>
              <th
                className="px-4 py-3 text-sm font-medium text-text-secondary cursor-pointer hover:text-text-primary"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center gap-1">
                  Status
                  <SortIcon field="status" />
                </div>
              </th>
              <th
                className="px-4 py-3 text-sm font-medium text-text-secondary cursor-pointer hover:text-text-primary"
                onClick={() => handleSort('applicationDate')}
              >
                <div className="flex items-center gap-1">
                  Applied
                  <SortIcon field="applicationDate" />
                </div>
              </th>
              <th className="px-4 py-3 text-sm font-medium text-text-secondary">Notes</th>
              <th className="px-4 py-3 text-sm font-medium text-text-secondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedInternships.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-text-muted">
                  No internship applications yet. Click "Add Application" to get started.
                </td>
              </tr>
            ) : (
              filteredAndSortedInternships.map((internship) => (
                <InternshipRow
                  key={internship.id}
                  internship={internship}
                  onUpdate={updateInternship}
                  onDelete={deleteInternship}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Stats footer */}
      <div className="p-4 border-t border-border flex items-center gap-6 text-sm">
        <span className="text-text-muted">
          Total: <span className="text-text-primary font-medium">{internships.length}</span>
        </span>
        <span className="text-text-muted">
          Applied:{' '}
          <span className="text-text-primary font-medium">
            {internships.filter((i) => i.status !== 'not_applied').length}
          </span>
        </span>
        <span className="text-text-muted">
          Offers:{' '}
          <span className="text-green-400 font-medium">
            {internships.filter((i) => i.status === 'offer').length}
          </span>
        </span>
      </div>

      {/* Add Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Internship Application"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Company"
            value={newInternship.company}
            onChange={(e) => setNewInternship({ ...newInternship, company: e.target.value })}
            placeholder="e.g., Google"
            required
          />
          <Input
            label="Role"
            value={newInternship.role}
            onChange={(e) => setNewInternship({ ...newInternship, role: e.target.value })}
            placeholder="e.g., Software Engineer Intern"
            required
          />
          <Input
            label="Location"
            value={newInternship.location}
            onChange={(e) => setNewInternship({ ...newInternship, location: e.target.value })}
            placeholder="e.g., Mountain View, CA"
          />
          <Input
            label="Application URL"
            value={newInternship.url}
            onChange={(e) => setNewInternship({ ...newInternship, url: e.target.value })}
            placeholder="https://..."
          />
          <Input
            label="Notes"
            value={newInternship.notes}
            onChange={(e) => setNewInternship({ ...newInternship, notes: e.target.value })}
            placeholder="Any additional notes..."
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddInternship}>Add Application</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
