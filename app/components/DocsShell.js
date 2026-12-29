'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { navigation } from '../../lib/docs';

function iconFor(label) {
  const icons = { Ecommerce: '◈', Institution: '▦', 'Travel Agency': '⌁', 'Setup Account': '⚙', 'Setup Profile': '◎', 'Payment Gateway': '▣', 'WhatsApp API': '⌘', 'WhatsApp Web': '◉', 'Email API': '✉', 'Accounting & Finance': '◌', 'HR & Payroll': '♙', 'Lead Management': '↗', CRM: '◍', 'Cloud Drive': '□' };
  return icons[label] || '•';
}

export default function DocsShell({ children, tocItems }) {
  const pathname = usePathname();
  const [open, setOpen] = useState({});
  const [query, setQuery] = useState('');
  const [dark, setDark] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const filtered = useMemo(() => query.trim().toLowerCase(), [query]);

  useEffect(() => { document.body.classList.toggle('dark', dark); }, [dark]);
  useEffect(() => { setMobileMenu(false); }, [pathname]);

  const isActive = (href) => pathname === href || pathname === `${href}/`;
  const isChildActive = (slug) => pathname.includes(`/${slug}`);

  return <div className="site-frame">
    <header className="topbar">
      <Link className="brand" href="/"><img src="/assets/chatb-logo.png" alt="ChatB" /></Link>
      <nav className="primary-nav" aria-label="Primary navigation"><Link className="active" href="/">Product guide</Link><Link href="/whatsapp-api/">API reference</Link><Link href="/changelog/">Changelog</Link></nav>
      <div className="top-actions"><Link className="login" href="/contact/">Contact support</Link><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme">◐</button></div>
    </header>
    <div className="mobile-toolbar"><button onClick={() => setMobileMenu(!mobileMenu)} aria-expanded={mobileMenu}>☰ <span>Contents</span></button><button onClick={() => setMobileMenu(true)}>⌕ <span>Search</span></button></div>
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}><div className="sidebar-inner">
        <label className="searchbox"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search docs" aria-label="Search docs" /><kbd>⌘ K</kbd></label>
        <div className="nav-section"><p className="eyebrow">CHATB PLATFORM</p>
          {navigation.map((item) => {
            const parent = Array.isArray(item) ? { label: item[0], slug: item[1], description: item[2] } : item;
            const children = parent.children || [];
            const matches = !filtered || parent.label.toLowerCase().includes(filtered) || children.some(([label]) => label.toLowerCase().includes(filtered));
            if (!matches) return null;
            const href = `/${parent.slug}/`;
            if (!children.length) return <Link key={parent.slug} className={`side-link ${isActive(href) ? 'selected' : ''}`} href={href}><span>{iconFor(parent.label)} <span>{parent.label}</span></span></Link>;
            const expanded = open[parent.slug] ?? (isChildActive(parent.slug) || Boolean(filtered));
            return <div key={parent.slug} className="nav-group"><div className={`side-link parent-link ${isActive(href) ? 'selected' : ''}`}><Link href={href}><span>{iconFor(parent.label)} <span>{parent.label}</span></span></Link><button onClick={() => setOpen({ ...open, [parent.slug]: !expanded })} aria-label={`Toggle ${parent.label}`}>{expanded ? '⌄' : '›'}</button></div>{expanded && <div className="nested-links">{children.filter(([label]) => !filtered || label.toLowerCase().includes(filtered) || parent.label.toLowerCase().includes(filtered)).map(([label, slug]) => { const childHref = `/${parent.slug}/${slug}/`; return <Link key={childHref} className={isActive(childHref) ? 'active-child' : ''} href={childHref}>{label}</Link>; })}</div>}</div>;
          })}
        </div>
      </div></aside>
      <main className="content"><div className="content-grid"><div className="article">{children}</div><aside className="toc" aria-label="On this page"><p>ON THIS PAGE</p>{(tocItems || [{ href: '#overview', label: 'Overview' }, { href: '#next-steps', label: 'Next steps' }, { href: '#related', label: 'Related docs' }]).map((item, index) => <a className={index === 0 ? 'toc-active' : ''} href={item.href} key={item.href}>{item.label}</a>)}</aside></div></main>
    </div>
  </div>;
}
