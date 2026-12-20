 "use client";

import { FormEvent, useState } from "react";
import styles from "./login.module.css";

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      "Login preview only — authentication is not connected yet. We’ll connect this form to Supabase before using it for real admin access."
    );
  }

  return (
    <main className={styles.page}>
      <section className={styles.brandPanel} aria-label="Sanjora brand">
        <div className={styles.brand}>
          <span className={styles.brandMark}>S</span>
          <span>
            <span className={styles.brandName}>sanjora</span>
            <span className={styles.brandSub}>ADMIN STUDIO</span>
          </span>
        </div>

        <div className={styles.brandMessage}>
          <span className={styles.eyebrow}>A LITTLE SPACE FOR BIG IDEAS</span>
          <h1>Make room<br />for the beautiful<br /><em>details.</em></h1>
          <p>Your creative business, thoughtfully brought together.</p>
        </div>

        <div className={styles.panelFooter}>
          <span>HANDCRAFTED WITH INTENTION</span>
          <span>EST. 2026</span>
        </div>
      </section>

      <section className={styles.formPanel}>
        <div className={styles.mobileBrand}>
          <span className={styles.brandMark}>S</span>
          <span>
            <span className={styles.brandName}>sanjora</span>
            <span className={styles.brandSub}>ADMIN STUDIO</span>
          </span>
        </div>

        <div className={styles.formWrap}>
          <div className={styles.formIntro}>
            <span className={styles.eyebrow}>WELCOME BACK</span>
            <h2>Good to see you<span className={styles.sparkle}> ✦</span></h2>
            <p>Sign in to manage your Sanjora store.</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              placeholder="you@sanjora.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <div className={styles.passwordHeading}>
              <label htmlFor="password">Password</label>
              <button
                className={styles.textButton}
                type="button"
                onClick={() => setNotice("Password recovery will be available after Supabase authentication is connected.")}
              >
                Forgot password?
              </button>
            </div>
            <div className={styles.passwordField}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                className={styles.showButton}
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <label className={styles.remember}>
              <input type="checkbox" />
              <span>Keep me signed in</span>
            </label>

            <button className={styles.submit} type="submit">
              Sign in <span aria-hidden="true">↗</span>
            </button>

            {notice && <p className={styles.notice} role="status">{notice}</p>}
          </form>

          <div className={styles.securityNote}>
            <span className={styles.lockIcon}>✧</span>
            <span>Private workspace for authorised Sanjora team members.</span>
          </div>
        </div>

        <footer className={styles.formFooter}>
          <span>© 2026 Sanjora Studio</span>
          <span>Made with care, in India</span>
        </footer>
      </section>
    </main>
  );
}
