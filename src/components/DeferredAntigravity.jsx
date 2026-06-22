import React, { lazy, Suspense, useEffect, useRef, useState } from "react";

const Antigravity = lazy(() => import("./Antigravity.jsx"));

export default function DeferredAntigravity(props) {
  const containerRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEnabled(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="deferred-antigravity">
      {enabled ? (
        <Suspense fallback={null}>
          <Antigravity {...props} />
        </Suspense>
      ) : null}
    </div>
  );
}
