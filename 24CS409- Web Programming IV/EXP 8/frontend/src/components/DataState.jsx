import { AlertCircle, Inbox, Loader2 } from 'lucide-react';

export function LoadingCard({ message = 'Loading QuickBite data from MongoDB...' }) {
  return (
    <div
      className="qb-card"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: 48,
        color: '#777777',
      }}
    >
      <Loader2 size={20} color="#FF6B00" className="qb-spin" />
      <span style={{ fontWeight: 600 }}>{message}</span>
    </div>
  );
}

export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '36px 20px',
        borderRadius: 12,
        background: '#FFF9F3',
        border: '1px dashed #DFD3C8',
      }}
    >
      <Inbox size={28} color="#FF6B00" style={{ marginBottom: 8 }} />
      <h4 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 700, color: '#080808' }}>
        {title}
      </h4>
      <p style={{ margin: '0 0 14px', fontSize: 13, color: '#777777' }}>{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="qb-btn qb-btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  if (!message) return null;
  return (
    <div
      className="qb-alert qb-alert-error"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <AlertCircle size={17} style={{ flexShrink: 0 }} />
        <span>{message}</span>
      </div>
      {onRetry && (
        <button
          type="button"
          className="qb-btn qb-btn-outline"
          style={{ padding: '5px 10px', fontSize: 12 }}
          onClick={onRetry}
        >
          Retry
        </button>
      )}
    </div>
  );
}
