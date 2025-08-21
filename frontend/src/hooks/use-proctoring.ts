import { useEffect, useState, useCallback, useMemo, useRef } from "react";

interface ProctorOptions {
  maxSwitches?: number;
  warningThreshold?: number;
  warningTimeout?: number;
}

interface ProctorState {
  switchCount: number;
  isWarning: boolean;
  isFlagged: boolean;
}

interface WindowAndTabSwitchProctoringReturn extends ProctorState {
  closeWarning: () => void;
  resetCount: () => void;
}

export const useWindowAndTabSwitchProctoring = (
  options: ProctorOptions = {},
): WindowAndTabSwitchProctoringReturn => {
  const {
    maxSwitches = 5,
    warningThreshold = 3,
    warningTimeout = 3000,
  } = options;

  const [state, setState] = useState<ProctorState>({
    switchCount: 0,
    isWarning: false,
    isFlagged: false,
  });

  const lastSwitchTimestampRef = useRef<number>(0);

  const closeWarning = useCallback(() => {
    setState((prev) => ({ ...prev, isWarning: false }));
  }, []);

  const resetCount = useCallback(() => {
    setState((prev) => ({ ...prev, switchCount: 0, isFlagged: false }));
  }, []);

  useEffect(() => {
    let warningTimer: NodeJS.Timeout;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        const now = Date.now();
        if (now - lastSwitchTimestampRef.current < 500) {
          // Ignore switches that occur within 500ms of each other
          return;
        }
        lastSwitchTimestampRef.current = now;

        setState((prev) => {
          const newCount = prev.switchCount + 1;
          const isWarning =
            newCount >= warningThreshold && newCount < maxSwitches;
          const isFlagged = newCount >= maxSwitches;

          if (isWarning) {
            clearTimeout(warningTimer);
            warningTimer = setTimeout(closeWarning, warningTimeout);
          }

          return {
            switchCount: newCount,
            isWarning,
            isFlagged,
          };
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearTimeout(warningTimer);
    };
  }, [maxSwitches, warningThreshold, warningTimeout, closeWarning]);

  return useMemo(
    () => ({
      ...state,
      closeWarning,
      resetCount,
    }),
    [state, closeWarning, resetCount],
  );
};
