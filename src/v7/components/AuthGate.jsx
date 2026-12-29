import { useState } from "react";
import { supabase } from '../../lib/supabase';
import Header from "./Header";

const authCss = `
.auth { box-sizing:border-box; width:calc(100% - 32px); max-width:400px; margin:32px auto 48px; padding:28px; border:1px solid var(--line,#d9cfd8); border-radius:12px; background:#fff; font-family:Inter,sans-serif; color:var(--ink,#2b2230); }
.auth h1 { margin:0 0 8px; font:500 24px/1.3 Poppins,sans-serif; letter-spacing:0; color:var(--plum,#4a1f45); }
.auth p { margin:0 0 20px; font-size:14px; line-height:21px; }
.auth label { display:block; margin-bottom:12px; font-size:13px; font-weight:600; }
.auth input { display:block; box-sizing:border-box; width:100%; margin-top:4px; padding:8px 12px; border:1px solid var(--line,#d9cfd8); border-radius:6px; font:400 15px Inter,sans-serif; }
.auth input:focus-visible, .auth button:focus-visible { outline:3px solid var(--plum,#4a1f45); outline-offset:2px; }
.auth-submit { width:100%; min-height:44px; margin-top:6px; border:0; border-radius:999px; background:var(--pink,#c2367a); color:#fff; font-size:15px; font-weight:700; cursor:pointer; }
.auth-submit:disabled { opacity:.6; cursor:wait; }
.auth-switch, .auth-out button { padding:0; border:0; background:none; color:var(--plum,#4a1f45); font-size:14px; text-decoration:underline; cursor:pointer; }
.auth-switch { margin-top:16px; }
.auth-msg { margin-top:20px; padding:14px 16px; background:#f7dfec; font-size:14px; line-height:20px; }
.auth input.auth-matched { border-color:#2e8b57; animation:auth-glow .7s ease-out; }
.auth-match { display:flex; align-items:center; gap:8px; margin:-4px 0 12px; color:#1f7a47; font-size:13px; font-weight:600; animation:auth-pop .35s ease-out; }
.auth-match span { display:grid; place-items:center; width:18px; height:18px; border-radius:50%; background:#2e8b57; color:#fff; font-size:12px; }
@keyframes auth-pop { from { opacity:0; transform:scale(.8); } 70% { transform:scale(1.05); } to { opacity:1; transform:scale(1); } }
@keyframes auth-glow { from { box-shadow:0 0 0 0 #2e8b5788; } to { box-shadow:0 0 0 8px #2e8b5700; } }
@media (prefers-reduced-motion:reduce) { .auth input.auth-matched, .auth-match { animation:none; } }
.auth-out { display:flex; justify-content:flex-end; gap:16px; padding:12px 20px; font-size:16px; }
`;

const USER_KEY = "v7-user";

function savedUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export default function AuthGate({ children }) {
  const [user, setUser] = useState(savedUser);
  const [mode, setMode] = useState("register");
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", email: "", password: "", confirm: "" });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const registering = mode === "register";
  const matched = form.confirm !== "" && form.password === form.confirm;

  const signIn = (next) => {
    try {
      if (next) localStorage.setItem(USER_KEY, JSON.stringify(next));
      else localStorage.removeItem(USER_KEY);
    } catch {
      // Without storage, the login lasts until the page is reloaded.
    }
    setUser(next);
    setForm({ firstName: "", lastName: "", phone: "", email: "", password: "", confirm: "" });
  };

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const switchMode = () => {
    setMode(registering ? "login" : "register");
    setMessage("");
    setForm({ ...form, password: "", confirm: "" });
  };

  async function submit(e) {
    e.preventDefault();
    setMessage("");
    if (registering && form.password !== form.confirm) {
      setMessage("The two passwords don’t match. Type them again.");
      return;
    }
    setBusy(true);
    const email = form.email.trim();
    try {
      const { data, error } = registering
        ? await supabase.rpc("register_v7", {
            p_first: form.firstName.trim(),
            p_last: form.lastName.trim(),
            p_email: email,
            p_phone: form.phone.trim(),
            p_password: form.password,
          })
        : await supabase.rpc("login_v7", { p_email: email, p_password: form.password });

      if (error) setMessage(error.message);
      else if (registering) {
        setMode("login");
        setForm({ ...form, password: "", confirm: "" });
        setMessage("Registration successful. Please log in.");
      }
      else if (data.length) signIn(data[0]);
      else setMessage("Wrong email or password.");
    } catch {
      setMessage("We couldn’t reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (user) {
    return (
      <>
        <style>{authCss}</style>
        <div className="auth-out">
          <span>{user.first_name}</span>
          <button onClick={() => signIn(null)}>Log out</button>
        </div>
        {children}
      </>
    );
  }

  return (
    <div className="v7">
      <Header current="" completed={0} total={25} onNavigate={() => {}} />
      <main className="auth">
        <style>{authCss}</style>
        <h1>{registering ? "Register for the course" : "Log in to your course"}</h1>
        <p>Fat Around the Middle with Dr Marilyn Glenville PhD</p>

        <form onSubmit={submit}>
          {registering && (
            <>
              <label>
                First name
                <input name="firstName" value={form.firstName} onChange={update} autoComplete="given-name" required />
              </label>
              <label>
                Last name
                <input name="lastName" value={form.lastName} onChange={update} autoComplete="family-name" required />
              </label>
              <label>
                Phone
                <input name="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" required />
              </label>
            </>
          )}
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" required />
          </label>
          <label>
            Password{registering && " (at least 8 characters)"}
            <input name="password" type="password" value={form.password} onChange={update}
              autoComplete={registering ? "new-password" : "current-password"}
              minLength={registering ? 8 : undefined} required />
          </label>
          {registering && (
            <label>
              Confirm password
              <input name="confirm" type="password" value={form.confirm} onChange={update}
                className={matched ? "auth-matched" : ""}
                autoComplete="new-password" required />
            </label>
          )}
          {registering && (
            <div role="status">
              {matched && (
                <div className="auth-match"><span aria-hidden="true">✓</span> Passwords match</div>
              )}
            </div>
          )}
          <button className="auth-submit" disabled={busy}>
            {busy ? "Please wait…" : registering ? "Register" : "Log in"}
          </button>
        </form>

        {message && <div className="auth-msg" role="alert">{message}</div>}

        <button className="auth-switch" onClick={switchMode}>
          {registering ? "Already registered? Log in" : "New here? Register"}
        </button>
      </main>
    </div>
  );
}
