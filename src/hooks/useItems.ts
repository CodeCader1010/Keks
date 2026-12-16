import { useCallback, useEffect, useState } from 'react';
import { fetchItems } from '../api/ps99';
import type { DataResult } from '../types';

export function useItems() {
  const [data, setData] = useState<DataResult>();
  const [loading, setLoading] = useState(true);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    fetchItems(ctrl.signal)
      .then((r) => { setData(r); setLoading(false); })
      .catch(() => { /* request aborted */ });
    return () => ctrl.abort();
  }, [nonce]);

  const reload = useCallback(() => setNonce((n) => n + 1), []);
  return { data, loading, reload };
}
