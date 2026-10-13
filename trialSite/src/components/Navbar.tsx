import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const sectionLinks = [
  { href: "#featured", label: "Collection" },
  { href: "#about", label: "Our story" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const homeHref = (hash: string) => pathname === "/" ? hash : `/${hash}`;

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-[#f8f5ef]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-3 text-stone-950" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-stone-950 text-sm font-semibold text-white">MB</span>
          <span className="font-display text-xl font-semibold tracking-tight">Multiple Bits</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {sectionLinks.map((link) => <a key={link.label} href={homeHref(link.href)} className="rounded-full px-4 py-2 text-sm font-medium text-stone-600 transition hover:bg-white hover:text-stone-950">{link.label}</a>)}
        </div>
        <div className="flex items-center gap-2">
          <NavLink to="/cart" aria-label="Open shopping cart" className={({ isActive }) => `relative grid h-10 w-10 place-items-center rounded-full transition ${isActive ? "bg-[#c96442] text-white" : "bg-white text-stone-800 hover:bg-stone-950 hover:text-white"}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
            <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#c96442] px-1 text-[9px] font-bold text-white">1</span>
          </NavLink>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-white text-stone-800 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{open ? <path d="m6 6 12 12M18 6 6 18"/> : <path d="M4 7h16M4 12h16M4 17h16"/>}</svg>
          </button>
        </div>
      </nav>
      {open && <div className="border-t border-stone-200 bg-[#f8f5ef] px-5 py-3 md:hidden">{sectionLinks.map((link) => <a key={link.label} href={homeHref(link.href)} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-medium text-stone-700 hover:bg-white">{link.label}</a>)}</div>}
    </header>
  );
};

export default Navbar;
