import { useEffect, useState } from 'react';
import { STORAGE_CHANGE_EVENT, type StorageChangeDetail } from './storageEvents';

/**
 * A counter that increments whenever localStorage changes (in this tab or
 * another). Components that derive values from stored progress include it in
 * their memo dependencies to stay live.
 */
export function useStorageVersion(filter?: (key: string | null) => boolean): number {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onChange = (event: Event) => {
      const { key } = (event as CustomEvent<StorageChangeDetail>).detail;
      if (filter && !filter(key)) return;
      // Coalesce bursts of writes (e.g. a sync applying many keys) into one render.
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setVersion((v) => v + 1));
    };
    window.addEventListener(STORAGE_CHANGE_EVENT, onChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(STORAGE_CHANGE_EVENT, onChange);
    };
  }, [filter]);

  return version;
}
