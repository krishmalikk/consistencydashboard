import { InternshipTable } from './InternshipTable';
import { OpportunitiesFeed } from './OpportunitiesFeed';

export function InternshipTracker() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main tracker table */}
        <div className="lg:col-span-2">
          <InternshipTable />
        </div>

        {/* Opportunities feed */}
        <div className="lg:col-span-1">
          <OpportunitiesFeed />
        </div>
      </div>
    </div>
  );
}
