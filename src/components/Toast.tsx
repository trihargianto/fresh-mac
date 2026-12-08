"use client";

import { Icon } from "./Icon";
import { usePicks } from "./PicksProvider";

export function Toast() {
  const { notice, undo, dismissNotice } = usePicks();
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {notice && (
        <div className="toast">
          <span>{notice.message}</span>
          <button type="button" className="btn btn-sm btn-quiet" onClick={undo}>
            Undo
          </button>
          <button type="button" className="btn btn-icon btn-sm btn-quiet" onClick={dismissNotice} aria-label="Dismiss">
            <Icon name="plus" size={14} className="rotate-45" />
          </button>
        </div>
      )}
    </div>
  );
}
