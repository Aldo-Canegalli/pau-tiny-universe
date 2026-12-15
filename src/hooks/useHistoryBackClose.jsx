// src/hooks/useHistoryBackClose.jsx
import { useEffect, useRef } from "react";

/**
 * Synchronizes an open modal/lightbox with browser history so mobile Back
 * gestures close the overlay instead of navigating away from the page.
 */
export function useHistoryBackClose(isOpen, onClose, key) {
  const pushedRef = useRef(false);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    if (!pushedRef.current) {
      const nextState = {
        ...(window.history.state || {}),
        modalKey: key,
      };
      window.history.pushState(nextState, "");
      pushedRef.current = true;
    }

    const handlePopState = () => {
      if (pushedRef.current) {
        pushedRef.current = false;
        onCloseRef.current?.();
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      if (pushedRef.current) {
        pushedRef.current = false;
        if (window.history.state?.modalKey === key) {
          window.history.back();
        }
      }
    };
  }, [isOpen, key]);
}
