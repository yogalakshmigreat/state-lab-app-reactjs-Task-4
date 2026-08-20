import { useState } from "react";
import {
  Plus,
  Minus,
  RotateCcw,
  Sun,
  Moon,
  LogIn,
  LogOut,
  Sparkles,
} from "lucide-react";
import "./App.css";

export default function App() {
  // ---- Counter state ----
  const [count, setCount] = useState(0);

  // ---- Theme state ----
  const [theme, setTheme] = useState("light");
  const isDark = theme === "dark";

  // ---- Auth state ----
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [nameInput, setNameInput] = useState("");

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const handleSignIn = () => {
    setUserName(nameInput.trim() || "Explorer");
    setIsSignedIn(true);
  };

  const handleSignOut = () => {
    setIsSignedIn(false);
    setNameInput("");
    setUserName("");
  };

  return (
    <div className="sl-root" data-theme={theme}>
      <div className="sl-container">
        {/* Header */}
        <header className="sl-header">
          <div className="sl-brand">
            <div className="sl-logo">
              <Sparkles size={20} />
            </div>
            <div>
              <h1 className="sl-title">State Lab</h1>
              <p className="sl-subtitle">A hands-on tour of the useState hook</p>
            </div>
          </div>

          <button className="sl-btn sl-theme-btn" onClick={toggleTheme}>
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
            {isDark ? "Light theme" : "Dark theme"}
          </button>
        </header>

        {/* Grid */}
        <div className="sl-grid">
          {/* Counter Card */}
          <section className="sl-card">
            <div className="sl-eyebrow">
              <span className="sl-dot" />
              <span>Counter</span>
            </div>
            <p className="sl-desc">
              Tracks a number in local state with increment, decrement, and reset.
            </p>

            <div className={`sl-count ${count < 0 ? "sl-count-negative" : ""}`}>
              {count}
            </div>

            <div className="sl-btn-row">
              <button
                className="sl-btn sl-btn-soft"
                onClick={() => setCount((c) => c - 1)}
              >
                <Minus size={16} /> Decrement
              </button>
              <button
                className="sl-btn sl-btn-ghost"
                onClick={() => setCount(0)}
              >
                <RotateCcw size={15} /> Reset
              </button>
              <button
                className="sl-btn sl-btn-solid"
                onClick={() => setCount((c) => c + 1)}
              >
                <Plus size={16} /> Increment
              </button>
            </div>
          </section>

          {/* Auth Card */}
          <section className="sl-card sl-card-flex">
            <div className="sl-eyebrow">
              <span className="sl-dot" />
              <span>Session</span>
            </div>
            <p className="sl-desc">
              A boolean flag decides which block renders: sign-in or welcome.
            </p>

            {!isSignedIn ? (
              <div key="signed-out" className="sl-fade sl-auth-block">
                <label className="sl-label">Your name</label>
                <input
                  className="sl-input"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSignIn()}
                  placeholder="e.g. yoga"
                />
                <button className="sl-btn sl-btn-solid sl-btn-full" onClick={handleSignIn}>
                  <LogIn size={16} /> Sign in
                </button>
              </div>
            ) : (
              <div key="signed-in" className="sl-fade sl-auth-block sl-auth-welcome">
                <div className="sl-avatar">{userName.charAt(0).toUpperCase()}</div>
                <h3 className="sl-welcome-title">Welcome, {userName}</h3>
                <p className="sl-desc">You're signed in. This is the home view.</p>
                <button className="sl-btn sl-btn-ghost sl-btn-danger" onClick={handleSignOut}>
                  <LogOut size={15} /> Sign out
                </button>
              </div>
            )}
          </section>
        </div>

        <footer className="sl-footer">
          Built with three independent <code>useState</code> hooks — count, theme, and session.
        </footer>
      </div>
    </div>
  );
}
