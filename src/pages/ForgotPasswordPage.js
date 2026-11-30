import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthShell from '../components/AuthShell';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <AuthShell
      title={sent ? 'Check your inbox' : 'Forgot password?'}
      subtitle={sent ? undefined : "Enter your email and we'll send you a link to reset your password."}
    >
      {sent ? (
        <div className="stack">
          <div className="notice success">
            <i className="fa-regular fa-envelope-open" />
            <span>We've sent a password reset link to <strong>{email}</strong>. It expires in 30 minutes.</span>
          </div>
          <button className="btn btn-outline btn-block" onClick={() => setSent(false)}>Use a different email</button>
          <Link to="/login" className="btn btn-primary btn-block">Back to Sign In</Link>
        </div>
      ) : (
        <form
          className="stack"
          onSubmit={e => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label>
            Email address
            <div className="input-icon">
              <i className="fa-regular fa-envelope" />
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </label>
          <button type="submit" className="btn btn-primary btn-lg btn-block">Send Reset Link</button>
          <Link to="/login" className="link center"><i className="fa-solid fa-arrow-left" /> Back to sign in</Link>
        </form>
      )}
    </AuthShell>
  );
}
