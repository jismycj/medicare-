import { useEffect } from "react";

function Logo({ onContinue }) {
  useEffect(() => {
    const t = setTimeout(() => onContinue && onContinue(), 1800);
    return () => clearTimeout(t);
  }, [onContinue]);

  return (
    <div className="logo-page">
      <img src="/logo.svg" alt="MediCare Logo" className="logo-large" />
      <h1>MediCare Reminder</h1>
      <p>Your health, on time.</p>
      <button onClick={() => onContinue && onContinue()}>Continue</button>
    </div>
  );
}

export default Logo;
