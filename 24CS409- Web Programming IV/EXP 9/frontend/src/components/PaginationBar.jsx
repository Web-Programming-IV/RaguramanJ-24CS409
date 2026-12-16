import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PaginationBar({ pagination, onPageChange }) {
  if (!pagination || pagination.totalRecords === 0) return null;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        marginTop: 18,
        paddingTop: 14,
        borderTop: '1px solid #EFE5DC',
        flexWrap: 'wrap',
        fontSize: 13,
        color: '#777777',
      }}
    >
      <span>
        Page <strong style={{ color: '#080808' }}>{pagination.page}</strong> of{' '}
        <strong style={{ color: '#080808' }}>{pagination.totalPages}</strong> ({pagination.totalRecords}{' '}
        total records)
      </span>

      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          className="qb-btn qb-btn-outline"
          style={{ padding: '6px 12px', fontSize: 12 }}
          disabled={!pagination.hasPrevPage}
          onClick={() => onPageChange(pagination.page - 1)}
        >
          <ChevronLeft size={14} />
          Previous
        </button>
        <button
          type="button"
          className="qb-btn qb-btn-outline"
          style={{ padding: '6px 12px', fontSize: 12 }}
          disabled={!pagination.hasNextPage}
          onClick={() => onPageChange(pagination.page + 1)}
        >
          Next
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
