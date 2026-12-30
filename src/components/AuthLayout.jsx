export default function AuthLayout({ children, subtitle, title }) {
  return (
    <main className="page-shell">
      <section className="auth-card">
        <a className="brand" href="/" aria-label="Account Portal home">
          <span className="brand-mark">A</span>
          <span>Account Portal</span>
        </a>
        <div className="auth-heading">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {children}
      </section>
      <p className="page-note">A simple, secure place to manage your account.</p>
    </main>
  );
}
