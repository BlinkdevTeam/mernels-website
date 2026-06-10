/* ── Footer ── */
const Footer = ({ setPage, C }) => (
  <footer className="px-[8%] pt-12 pb-8" style={{ background: C.dark, color: "rgba(255,255,255,0.6)" }}>
    <div className="flex flex-wrap justify-between gap-10 mb-10">
      <div>
        <svg width="80" height="38" viewBox="0 0 180 88" xmlns="http://www.w3.org/2000/svg">
          <path d="M90 4 C130 4,176 30,176 44 C176 58,130 84,90 84 C50 84,4 58,4 44 C4 30,50 4,90 4Z" fill="rgba(255,255,255,0.15)" />
          <text x="90" y="51" textAnchor="middle" fontFamily="'Playfair Display',Georgia,serif" fontSize="28" fontStyle="italic" fill="white">MerNel's</text>
        </svg>
        <p className="text-sm mt-3 max-w-[220px] leading-relaxed">Artisan cakes made with love, delivered fresh across Metro Manila since 2008.</p>
      </div>
      {[
        { title: "Navigate", items: [["Home","home"],["Shop","shop"],["About","about"],["Contact","contact"]] },
        { title: "Branches", items: [["Quezon City","about"],["Makati","about"],["Pasig","about"],["Marikina","about"]] },
      ].map(col => (
        <div key={col.title}>
          <h4 className="text-xs font-bold tracking-[2px] uppercase mb-4" style={{ color: C.gold }}>{col.title}</h4>
          <ul className="flex flex-col gap-2">
            {col.items.map(([label, id]) => (
              <li key={label}>
                <button onClick={() => setPage(id)} className="text-sm hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.6)" }}>{label}</button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div>
        <h4 className="text-xs font-bold tracking-[2px] uppercase mb-4" style={{ color: C.gold }}>Follow us</h4>
        <ul className="flex flex-col gap-2 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
          {["Facebook","Instagram","TikTok","Twitter / X"].map(s => <li key={s}>{s}</li>)}
        </ul>
      </div>
    </div>
    <div className="border-t pt-6 flex flex-wrap justify-between gap-2 text-xs" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
      <p>© 2025 MerNel's Artisan Cakes. All rights reserved.</p>
      <p>hello@mernels.com</p>
    </div>
  </footer>
);

export default Footer;