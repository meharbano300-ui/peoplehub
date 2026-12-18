import { AlertTriangle, Loader2 } from "lucide-react";

export function Loading({ label = "Loading…" }) {
  return <div className="status" role="status"><Loader2 className="spin" size={28} /><p>{label}</p></div>;
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="status status-error" role="alert">
      <AlertTriangle size={28} />
      <p>{message}</p>
      {onRetry && <button className="btn btn-primary" onClick={onRetry}>Try again</button>}
    </div>
  );
}
