import { useCallback, useEffect, useState } from 'react';
import { useAdmin } from './AdminLayout';

// Loads `path` from the admin API and again whenever it changes. Answers that arrive too late are dropped.
export default function useLoad(path) {
  const { call } = useAdmin();
  const [state, setState] = useState({ data: null, error: null });
  const [round, setRound] = useState(0);

  useEffect(() => {
    let current = true;
    call(path)
      .then(data => current && setState({ data, error: null }))
      .catch(error => current && setState(s => ({ ...s, error })));
    return () => {
      current = false;
    };
  }, [call, path, round]);

  const reload = useCallback(() => setRound(n => n + 1), []);
  return { ...state, reload };
}
