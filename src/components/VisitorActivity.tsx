import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Search,
} from 'lucide-react';
import { hostName } from '../lib/visitDisplay';
import type { Visit, VisitState } from '../types';
import { Status } from './Status';
import { VisitActions } from './VisitActions';

interface VisitorActivityProps {
  visits: Visit[];
  pending: number;
  onPremises: number;
  onTransition: (visit: Visit, next: VisitState) => void;
}

function timeAgo(date: string) {
  const minutes = Math.max(
    0,
    Math.floor((Date.now() - new Date(date).getTime()) / 60000),
  );
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  return `${Math.floor(minutes / 60)}h ago`;
}

export function VisitorActivity({
  visits,
  pending,
  onPremises,
  onTransition,
}: VisitorActivityProps) {
  const [filter, setFilter] = useState<'All' | 'Pending' | 'On premises'>(
    'All',
  );
  const [query, setQuery] = useState('');
  const filtered = useMemo(
    () =>
      visits.filter(
        v =>
          (filter === 'All' ||
            (filter === 'Pending'
              ? v.state === 'PENDING'
              : v.state === 'CHECKED_IN')) &&
          `${v.visitor.name} ${v.id} ${v.purpose} ${hostName(v.hostEmployee)}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [visits, filter, query],
  );

  return (
    <div className="board-panel panel">
      <div className="panel-heading">
        <div>
          <div className="section-kicker">LIVE OVERVIEW</div>
          <h2>
            Visitor activity{' '}
            <span className="count-bubble">{visits.length}</span>
          </h2>
          <p>Track and manage today's visitors in real time.</p>
        </div>
        <button className="more-button">
          <MoreHorizontal size={20} />
        </button>
      </div>
      <div className="board-toolbar">
        <div className="tabs">
          <button
            className={filter === 'All' ? 'tab active-tab' : 'tab'}
            onClick={() => setFilter('All')}
          >
            All <span>{visits.length}</span>
          </button>
          <button
            className={filter === 'Pending' ? 'tab active-tab' : 'tab'}
            onClick={() => setFilter('Pending')}
          >
            Pending <span>{pending}</span>
          </button>
          <button
            className={filter === 'On premises' ? 'tab active-tab' : 'tab'}
            onClick={() => setFilter('On premises')}
          >
            On premises <span>{onPremises}</span>
          </button>
        </div>
        <div className="search-box">
          <Search size={15} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search visitors..."
          />
          <kbd>⌘ K</kbd>
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>VISITOR</th>
              <th>HOST EMPLOYEE</th>
              <th>PURPOSE</th>
              <th>STATUS</th>
              <th>ARRIVAL</th>
              <th>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(v => (
              <tr key={v.id}>
                <td>
                  <div className="visitor-cell">
                    <div
                      className={`visitor-avatar avatar-${v.visitor.name.charCodeAt(0) % 5}`}
                    >
                      {v.visitor.name
                        .split(' ')
                        .map(s => s[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                    <div>
                      <strong>{v.visitor.name}</strong>
                      <span>
                        {v.id} · {v.visitor.contact}
                      </span>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="host-cell">
                    <div className="host-mini">
                      {hostName(v.hostEmployee)
                        .split(' ')
                        .map(s => s[0])
                        .join('')}
                    </div>
                    <span>{hostName(v.hostEmployee)}</span>
                  </div>
                </td>
                <td>
                  <span className="purpose-text">{v.purpose}</span>
                </td>
                <td>
                  <Status state={v.state} />
                </td>
                <td>
                  <span className="arrival-text">{timeAgo(v.createdAt)}</span>
                </td>
                <td>
                  <VisitActions visit={v} onTransition={onTransition} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <Search size={20} />
            </div>
            <strong>No visitors found</strong>
            <p>Try adjusting your search or selected filter.</p>
            <button
              onClick={() => {
                setQuery('');
                setFilter('All');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
      <div className="table-footer">
        <span>
          Showing <strong>{filtered.length}</strong> of{' '}
          <strong>{visits.length}</strong> visitors
        </span>
        <div className="pagination">
          <button disabled>
            <ChevronLeft size={15} />
          </button>
          <button className="page-current">1</button>
          <button disabled>
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
