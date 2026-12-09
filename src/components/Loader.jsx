import React, { useState, useEffect } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Hide loader once component is mounted / brief delay for smooth appearance
    const timer = setTimeout(() => {
      setHidden(true);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loader-overlay ${hidden ? 'hide' : ''}`} id="loader" aria-hidden={hidden}>
      <div className="loader-mark">
        <div className="loader-ring"></div>
        <span>Swaminarayan University</span>
      </div>
    </div>
  );
}
