interface Props {
  source: 'api' | 'mock';
  error?: string;
  onRetry: () => void;
}

export function StatusBanner({ source, error, onRetry }: Props) {
  if (source === 'api') return null;
  return (
    <div className={`banner${error ? ' error' : ''}`} role={error ? 'alert' : 'status'}>
      <strong>Mock data</strong>
      <span>
        {error
          ? `Couldn't load the live API (${error}). Showing sample values, not real prices.`
          : 'No API configured. Showing sample values, not real prices.'}
      </span>
      {error && <button type="button" className="btn" onClick={onRetry}>Retry</button>}
    </div>
  );
}
