import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowUpRight, Bell, LogOut, Menu, Sparkles, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const close = () => setOpen(false);
  return (
    <header className="topbar">
      <Link to="/" className="brand" onClick={close} aria-label="ArtTrail home">
        <span className="brand-mark"><span /><span /><span /><span /></span>
        <span className="brand-word">arttrail<small>THE CAMPUS ART CLUBHOUSE</small></span>
      </Link>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/gallery" onClick={close}>Discover</NavLink>
        <NavLink to="/museum" onClick={close}>3D Museum</NavLink>
        <a href="/#about" onClick={close}>Our idea</a>
        {user && <NavLink to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={close}>{user.role === 'admin' ? 'Curator desk' : 'My studio'}</NavLink>}
        <span className="nav-divider" />
        {user ? <>
          <button className="icon-btn" onClick={() => { nav('/dashboard'); close(); }} aria-label="Open notifications"><Bell size={17} /></button>
          <button className="nav-cta nav-cta-outline" onClick={() => { logout(); nav('/'); close(); }}>Sign out <LogOut size={14} /></button>
        </> : <>
          <Link to="/login" className="nav-login" onClick={close}>Sign in</Link>
          <Link to="/register" className="nav-cta" onClick={close}>Join the community <ArrowUpRight size={15} /></Link>
        </>}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link to="/" className="brand">
            <span className="brand-mark"><span /><span /><span /><span /></span>
            <span className="brand-word">arttrail<small>THE CAMPUS ART CLUBHOUSE</small></span>
          </Link>
          <p>A shared space for student artists, curious minds and the work that makes campus more colourful.</p>
        </div>
        <div className="footer-links"><span>EXPLORE</span><Link to="/gallery">Discover art</Link><Link to="/museum">Walk the museum</Link><Link to="/register">Share your work</Link></div>
        <div className="footer-note"><Sparkles size={18} /><p>Make a little room<br />for imagination.</p><Link to="/register" className="footer-cta">Become a member <ArrowUpRight size={15} /></Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} ArtTrail. Made for campus creatives.</span><span><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></span></div>
    </footer>
  );
}

export function Shell({ children }) {
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></>;
}
