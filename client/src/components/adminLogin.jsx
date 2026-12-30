import { useState } from "react";
import { API_BASE_URL } from "../config/api";
import logo from "../assets/logo.jpg";
import SEO from "./SEO/SEO";

const styles = `
  .login-root {
    min-height: calc(100vh - 85px);
    display: grid;
    grid-template-columns: minmax(320px, 0.82fr) minmax(480px, 1.18fr);
    background: #f8fafc;
    color: #142033;
  }

  .login-brand-panel {
    position: relative;
    display: flex;
    min-height: 650px;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    padding: clamp(36px, 5vw, 76px);
    background: radial-gradient(circle at 18% 75%, rgba(190, 35, 48, .23), transparent 34%), #101a2c;
    color: white;
  }

  .login-brand-panel::before {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
    background-size: 54px 54px;
    content: "";
    pointer-events: none;
  }

  .login-brand-top, .login-brand-copy, .login-brand-footer { position: relative; z-index: 1; }
  .login-brand-logo { display: block; width: min(210px, 70%); height: auto; border-radius: 12px; background: white; padding: 5px; }
  .login-brand-copy { max-width: 540px; padding: 64px 0; }
  .login-eyebrow { display: inline-flex; align-items: center; gap: 9px; color: #fecaca; font-size: 11px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; }
  .login-eyebrow::before { width: 22px; height: 2px; background: #dc2626; content: ""; }
  .login-brand-title { margin: 22px 0 16px; color: #fff; font-size: clamp(38px, 4.4vw, 58px); font-weight: 800; line-height: 1.06; letter-spacing: -.04em; }
  .login-brand-title span { color: #fca5a5; }
  .login-brand-description { max-width: 420px; color: rgba(255,255,255,.72); font-size: 15px; line-height: 1.8; }
  .login-brand-footer { display: flex; flex-wrap: wrap; gap: 10px; }
  .login-brand-chip { border: 1px solid rgba(255,255,255,.16); border-radius: 999px; padding: 9px 13px; color: rgba(255,255,255,.76); font-size: 11px; font-weight: 700; letter-spacing: .04em; }

  .login-form-panel { display: grid; min-width: 0; place-items: center; padding: 48px clamp(24px, 6vw, 88px); }
  .login-card { width: 100%; max-width: 510px; border: 1px solid #e2e8f0; border-radius: 28px; background: #fff; padding: clamp(28px, 4vw, 48px); box-shadow: 0 24px 70px rgba(15,23,42,.09); animation: loginCardIn .55s cubic-bezier(.16,1,.3,1) both; }
  .login-card-kicker { color: #b91c1c; font-size: 11px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; }
  .login-form-title { margin-top: 12px; color: #101a2c; font-size: clamp(32px, 3vw, 42px); font-weight: 800; line-height: 1.12; letter-spacing: -.035em; }
  .login-form-subtitle { margin-top: 10px; color: #64748b; font-size: 14px; line-height: 1.7; }
  .login-form { margin-top: 34px; }
  .login-input-group { margin-top: 20px; }
  .login-input-label { display: block; margin-bottom: 8px; color: #334155; font-size: 13px; font-weight: 700; }
  .login-form-input { display: block; width: 100%; min-height: 50px; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff; padding: 12px 14px; color: #0f172a; font: inherit; font-size: 15px; transition: border-color .18s ease, box-shadow .18s ease, background .18s ease; }
  .login-form-input::placeholder { color: #94a3b8; }
  .login-form-input:focus { border-color: #dc2626; outline: 0; box-shadow: 0 0 0 4px rgba(220,38,38,.12); }
  .login-form-input:disabled { background: #f8fafc; color: #64748b; cursor: wait; }
  .login-message { display: flex; align-items: flex-start; gap: 10px; margin-top: 20px; border-radius: 12px; padding: 12px 14px; font-size: 13px; line-height: 1.55; }
  .login-message.error { border: 1px solid #fecaca; background: #fef2f2; color: #991b1b; }
  .login-message.success { border: 1px solid #bbf7d0; background: #f0fdf4; color: #166534; }
  .login-submit { display: flex; width: 100%; min-height: 52px; align-items: center; justify-content: center; gap: 10px; margin-top: 24px; border: 0; border-radius: 999px; background: linear-gradient(135deg,#dc2626,#991b1b); color: #fff; font: inherit; font-size: 14px; font-weight: 800; cursor: pointer; box-shadow: 0 12px 24px rgba(185,28,28,.2); transition: transform .18s ease, box-shadow .18s ease, filter .18s ease; }
  .login-submit:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 16px 30px rgba(185,28,28,.25); filter: saturate(1.08); }
  .login-submit:focus-visible { outline: 3px solid rgba(220,38,38,.35); outline-offset: 3px; }
  .login-submit:disabled { opacity: .7; cursor: not-allowed; }
  .login-spinner { width: 16px; height: 16px; border: 2px solid rgba(255,255,255,.45); border-top-color: white; border-radius: 50%; animation: loginSpin .7s linear infinite; }
  .login-note { margin-top: 22px; border-top: 1px solid #e2e8f0; padding-top: 18px; color: #64748b; font-size: 12px; line-height: 1.65; }
  .login-note strong { color: #334155; }

  @keyframes loginSpin { to { transform: rotate(360deg); } }
  @keyframes loginCardIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }

  @media (max-width: 960px) {
    .login-root { min-height: calc(100vh - 65px); grid-template-columns: 1fr; }
    .login-brand-panel { display: none; }
    .login-form-panel { min-height: calc(100vh - 65px); padding: 36px 22px; }
  }
  @media (max-width: 520px) {
    .login-form-panel { align-items: start; padding: 24px 16px; }
    .login-card { border-radius: 22px; padding: 26px 22px; }
    .login-form { margin-top: 26px; }
    .login-brand-footer { gap: 7px; }
    .login-brand-chip { font-size: 10px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .login-card { animation: none; }
    .login-spinner { animation-duration: 1.5s; }
    .login-submit { transition: none; }
  }
`;

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("adminToken", data.token);
        setIsSuccess(true);
        window.setTimeout(() => { window.location.href = "/admin"; }, 1200);
      } else {
        setError(data.message || "The email or password wasn’t recognized. Please try again.");
      }
    } catch {
      setError("We couldn’t connect to the sign-in service. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO title="Admin Login | CAIALS" description="CAIALS staff sign-in." robots="noindex, nofollow" />
      <style>{styles}</style>
      <main className="login-root">
        <section className="login-brand-panel" aria-label="CAIALS team portal">
          <div className="login-brand-top">
            <img className="login-brand-logo" src={logo} alt="CAIALS Immigration Services" />
          </div>
          <div className="login-brand-copy">
            <p className="login-eyebrow">CAIALS team portal</p>
            <h2 className="login-brand-title">Good service starts with <span>clear follow-through.</span></h2>
            <p className="login-brand-description">Sign in to review client requests and help keep each next step organized for the CAIALS team.</p>
          </div>
          <div className="login-brand-footer" aria-label="CAIALS office locations and service areas">
            <span className="login-brand-chip">Fremont</span>
            <span className="login-brand-chip">Tracy</span>
            <span className="login-brand-chip">Client support</span>
          </div>
        </section>

        <section className="login-form-panel" aria-label="Staff sign in">
          <div className="login-card">
            <p className="login-card-kicker">Staff sign-in</p>
            <h1 className="login-form-title">Welcome back.</h1>
            <p className="login-form-subtitle">Use your CAIALS team email and password to continue.</p>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="login-input-group">
                <label className="login-input-label" htmlFor="admin-email">Email address</label>
                <input
                  id="admin-email"
                  className="login-form-input"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@caials.in"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck="false"
                  required
                  disabled={isLoading || isSuccess}
                />
              </div>

              <div className="login-input-group">
                <label className="login-input-label" htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  className="login-form-input"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={isLoading || isSuccess}
                />
              </div>

              {error && <div className="login-message error" role="alert">{error}</div>}
              {isSuccess && <div className="login-message success" role="status">Sign-in successful. Opening the admin workspace…</div>}

              <button className="login-submit" type="submit" disabled={isLoading || isSuccess}>
                {isLoading && <span className="login-spinner" aria-hidden="true" />}
                {isLoading ? "Signing in…" : isSuccess ? "Signed in" : "Sign in"}
              </button>
            </form>

            <p className="login-note"><strong>Need access help?</strong> Contact your CAIALS team administrator.</p>
          </div>
        </section>
      </main>
    </>
  );
}
