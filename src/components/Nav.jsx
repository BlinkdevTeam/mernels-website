/* ── Nav ── */
const Nav = ({ page, setPage, C, Logo }) => {
  const links = [
    { id: "home",    label: "Home" },
    { id: "shop",    label: "Shop" },
    { id: "about",   label: "About" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] h-[70px] border-b" style={{ background: "rgba(253,247,242,0.97)", borderColor: C.border, backdropFilter: "blur(8px)" }}>
      <button onClick={() => setPage("home")} className="flex items-center">
        <Logo size={40} />
      </button>
      <ul className="hidden md:flex gap-8 list-none">
        {links.map(l => (
          <li key={l.id}>
            <button onClick={() => setPage(l.id)}
              className="text-xs font-bold tracking-widest uppercase transition-colors"
              style={{ color: page === l.id ? C.crimson : C.mid }}>
              {l.label}
            </button>
          </li>
        ))}
      </ul>
      <button onClick={() => setPage("shop")}
        className="px-6 py-2.5 text-xs font-bold tracking-widest uppercase text-white rounded-sm transition-all hover:opacity-85"
        style={{ background: C.crimson }}>
        Order Now
      </button>
    </nav>
  );
};

export default Nav;