import { useEffect, useState } from "react";
import { supabase } from '../../lib/supabase';
import Header from "./Header";

const authCss = `
.auth { max-width:460px; margin:0 auto; padding:56px 20px 72px; font-family:Inter,sans-serif; color:var(--ink,#2b2230); }
.auth h1 { margin:0 0 12px; font:500 34px/1.2 Poppins,sans-serif; color:var(--plum,#4a1f45); }
.auth p { margin:0 0 28px; font-size:18px; line-height:28px; }
.auth label { display:block; margin-bottom:18px; font-size:16px; font-weight:600; }
.auth input { display:block; box-sizing:border-box; width:100%; margin-top:6px; padding:12px 14px; border:1px solid var(--line,#d9cfd8); border-radius:4px; font:400 18px Inter,sans-serif; }
.auth input:focus-visible, .auth button:focus-visible { outline:3px solid var(--plum,#4a1f45); outline-offset:2px; }
.auth-submit { width:100%; min-height:56px; border:0; border-radius:999px; background:var(--pink,#c2367a); color:#fff; font-size:18px; font-weight:700; cursor:pointer; }
.auth-submit:disabled { opacity:.6; cursor:wait; }
.auth-switch, .auth-out button { padding:0; border:0; background:none; color:var(--plum,#4a1f45); font-size:16px; text-decoration:underline; cursor:pointer; }
.auth-switch { margin-top:22px; }
.auth-msg { margin-top:20px; padding:14px 16px; background:#f7dfec; font-size:16px; line-height:24px; }
.auth-out { display:flex; justify-content:flex-end; gap:16px; padding:12px 20px; font-size:16px; }
`;

export default function AuthGate({ children }) {
  const [session, setSession] = useState(undefined); // undefined = still checking
  const [mode, setMode] = useState("register");
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", email: "", password: "", confirm: "" });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const registering = mode === "register";

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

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
        ? await supabase.auth.signUp({
            email,
            password: form.password,
            options: {
              data: {
                first_name: form.firstName.trim(),
                last_name: form.lastName.trim(),
                phone: form.phone.trim(),
              },
              emailRedirectTo: window.location.href,
            },
          })
        : await supabase.auth.signInWithPassword({ email, password: form.password });

      if (error) setMessage(error.message);
      else if (registering && !data.session) {
        setMode("login");
        setForm({ ...form, password: "", confirm: "" });
        setMessage("Check your email and click the confirmation link, then log in here.");
      }
    } catch {
      setMessage("We couldn’t reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (session === undefined) {
    return <main className="auth"><style>{authCss}</style><p>Loading…</p></main>;
  }

  if (session) {
    return (
      <>
        <style>{authCss}</style>
        <div className="auth-out">
          <span>{session.user.user_metadata?.first_name || session.user.email}</span>
          <button onClick={() => supabase.auth.signOut()}>Log out</button>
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
                autoComplete="new-password" required />
            </label>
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
