
import { useState } from 'react';

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    onLogin();
  }

  return (
    <section className="auth-card">
      <p className="eyebrow">
        YOUR CAREER JOURNEY STARTS HERE
      </p>

      <h1>
        {isLogin ? 'Welcome back!' : 'Create your account'}
      </h1>

      <p className="description">
        {isLogin
          ? 'Sign in and continue your preparation.'
          : 'Take the first step towards your dream role.'}
      </p>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <label>
            Full name
            <input
              type="text"
              placeholder="Enter your name"
              required
            />
          </label>
        )}

        <label>
          Email address
          <input
            type="email"
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            placeholder="Enter your password"
            required
          />
        </label>

        <button type="submit" className="primary-button">
          {isLogin ? 'Login' : 'Create account'}
        </button>
      </form>

      <p className="auth-switch">
        {isLogin
          ? "Don't have an account?"
          : 'Already have an account?'}{' '}

        <button
          type="button"
          className="text-button"
          onClick={() => setIsLogin((previous) => !previous)}
        >
          {isLogin ? 'Sign up' : 'Login'}
        </button>
      </p>

      <p className="small-note">
        Demo only: this form does not verify or create accounts.
      </p>
    </section>
  );
}

export default Auth;
