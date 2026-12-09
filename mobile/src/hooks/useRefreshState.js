import { useCallback, useEffect, useRef, useState } from 'react';
import { triggerHaptic } from '../utils/haptics';

/**
 * Shared pull-to-refresh state hook with unmount-safe timer cleanup.
 */
export function useRefreshState(onCompleteToast, showToast, duration = 550) {
  const [refreshing, setRefreshing] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const onRefresh = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    triggerHaptic('light');
    setRefreshing(true);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setRefreshing(false);
      if (onCompleteToast) {
        showToast?.(onCompleteToast);
      }
    }, duration);
  }, [duration, onCompleteToast, showToast]);

  return { refreshing, onRefresh };
}
