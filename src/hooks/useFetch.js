import { useEffect, useState } from "react";

export default function useFetch(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let off = false;
    setState((s) => ({ ...s, loading: true, error: "" }));
    fn()
      .then((data) => !off && setState({ data, loading: false, error: "" }))
      .catch((e) => !off && setState({ data: null, loading: false, error: e.message || "Something went wrong." }));
    return () => { off = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);
  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
