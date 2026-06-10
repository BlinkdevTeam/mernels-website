import { useState, useEffect } from "react";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import HomePage from "./components/Homepage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import ShopPage from "./components/ShopPage";

/* ── Google Fonts injected once ── */
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
  return null;
};

/* ── Brand colour tokens as Tailwind arbitrary values ── */
const C = {
  crimson: "#8B1A1A",
  dark:    "#5C0E0E",
  gold:    "#C8963E",
  blush:   "#F9EDE8",
  cream:   "#FDF7F2",
  mid:     "#5A3333",
  light:   "#9E7070",
  border:  "rgba(139,26,26,0.15)",
};

/* ── Reusable primitives ── */
const Eyebrow = ({ children, light }) => (
  <p className="text-xs font-bold tracking-widest uppercase mb-3"
     style={{ color: light ? "rgba(255,255,255,0.55)" : C.gold }}>
    {children}
  </p>
);

const SectionTitle = ({ children, light, size = "text-4xl" }) => (
  <h2 className={`font-serif ${size} leading-tight mb-3`}
      style={{ fontFamily: "'Playfair Display', serif", color: light ? "white" : C.dark }}>
    {children}
  </h2>
);

const Divider = ({ light }) => (
  <div className="w-10 h-0.5 my-4" style={{ background: light ? "rgba(255,255,255,0.25)" : C.crimson }} />
);

const BtnPrimary = ({ children, onClick }) => (
  <button onClick={onClick}
    className="px-9 py-4 text-xs font-bold tracking-widest uppercase text-white rounded-sm transition-all hover:opacity-90 active:scale-95"
    style={{ background: C.gold }}>
    {children}
  </button>
);

const BtnOutline = ({ children, onClick }) => (
  <button onClick={onClick}
    className="px-9 py-4 text-xs font-bold tracking-widest uppercase text-white rounded-sm border border-white/40 transition-all hover:border-white hover:bg-white/10 active:scale-95">
    {children}
  </button>
);

const BtnGhost = ({ children, onClick }) => (
  <button onClick={onClick}
    className="px-9 py-3 text-xs font-bold tracking-widest uppercase rounded-sm border-2 transition-all hover:text-white active:scale-95"
    style={{ color: C.crimson, borderColor: C.crimson }}
    onMouseEnter={e => { e.currentTarget.style.background = C.crimson; e.currentTarget.style.color = "white"; }}
    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.crimson; }}>
    {children}
  </button>
);

const BtnCrimson = ({ children, onClick }) => (
  <button onClick={onClick}
    className="px-4 py-2 text-xs font-bold tracking-wider uppercase text-white rounded-sm transition-all hover:opacity-85 active:scale-95"
    style={{ background: C.crimson }}>
    {children}
  </button>
);

/* ── Logo SVG ── */
const Logo = ({ size = 44 }) => (
  <svg width={size * 2.05} height={size} viewBox="0 0 180 88" xmlns="http://www.w3.org/2000/svg">
    <path d="M90 4 C130 4,176 30,176 44 C176 58,130 84,90 84 C50 84,4 58,4 44 C4 30,50 4,90 4Z" fill={C.crimson} />
    <text x="90" y="51" textAnchor="middle"
      fontFamily="'Playfair Display',Georgia,serif"
      fontSize="28" fontStyle="italic" fill="white">MerNel's</text>
  </svg>
);


/* ── Toast ── */
const Toast = ({ msg }) => (
  <div className={`fixed bottom-7 right-7 z-50 text-white text-sm px-5 py-3 rounded transition-all duration-300 ${msg ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"}`}
       style={{ background: C.crimson }}>
    {msg}
  </div>
);

/* ── Branch Card ── */
const BranchCard = ({ num, name, address, hours }) => (
  <div className="rounded-sm p-7 border" style={{ background: "white", borderColor: C.border }}>
    <div className="text-4xl font-serif mb-3 leading-none" style={{ fontFamily: "'Playfair Display',serif", color: C.border }}>{num}</div>
    <h3 className="text-lg font-serif mb-2" style={{ fontFamily: "'Playfair Display',serif", color: C.crimson }}>{name}</h3>
    <p className="text-sm leading-relaxed" style={{ color: C.light }}>{address}</p>
    <p className="text-xs font-bold mt-3" style={{ color: C.mid }}>{hours}</p>
  </div>
);

/* ── Cake Card ── */
const CakeCard = ({ icon, badge, badgeGold, name, desc, price, onOrder }) => (
  <div className="rounded-sm border overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
       style={{ background: "#FDF7F2", borderColor: C.border, boxShadow: "none" }}
       onMouseEnter={e => e.currentTarget.style.boxShadow = `0 12px 32px rgba(139,26,26,0.12)`}
       onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
    <div className="h-52 flex items-center justify-center relative text-7xl" style={{ background: C.blush }}>
      {icon}
      {badge && (
        <span className="absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase text-white px-2.5 py-1 rounded-sm"
              style={{ background: badgeGold ? C.gold : C.crimson }}>
          {badge}
        </span>
      )}
    </div>
    <div className="p-5 pb-6">
      <h3 className="font-serif text-lg mb-1.5" style={{ fontFamily: "'Playfair Display',serif", color: C.dark }}>{name}</h3>
      <p className="text-xs leading-relaxed mb-4" style={{ color: C.light }}>{desc}</p>
      <div className="flex items-center justify-between">
        <span className="font-serif text-xl font-semibold" style={{ fontFamily: "'Playfair Display',serif", color: C.crimson }}>
          {price} <span className="text-xs font-sans font-light" style={{ color: C.light }}>/ 6-inch</span>
        </span>
        <BtnCrimson onClick={onOrder}>Order</BtnCrimson>
      </div>
    </div>
  </div>
);

/* ══════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════ */
export default function App() {
  const [page, setPage]     = useState("home");
  const [toastMsg, setToast] = useState("");

  const toast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3400);
  };

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Lato',sans-serif", background: C.cream, minHeight: "100vh" }}>
      <FontLoader />
      <Nav 
        page={page} 
        setPage={navigate} 
        C={C}
        Logo={Logo}
      />
      <div style={{ paddingTop: 70 }}>
        {page === "home"    && 
          <HomePage    
            setPage={navigate} 
            toast={toast} C={C} 
            BtnPrimary={BtnPrimary} 
            BtnOutline={BtnOutline} 
            BtnCrimson={BtnCrimson} 
            BtnGhost={BtnGhost} 
            Eyebrow={Eyebrow}
            SectionTitle={SectionTitle}
            Divider={Divider}
            CakeCard={CakeCard}
            BranchCard={BranchCard}
          />
        }
        {page === "shop"    && 
          <ShopPage    
            toast={toast} C={C} 
            BtnPrimary={BtnPrimary} 
            BtnOutline={BtnOutline} 
            BtnCrimson={BtnCrimson} 
            BtnGhost={BtnGhost} 
            Eyebrow={Eyebrow}
            SectionTitle={SectionTitle}
            Divider={Divider}
            CakeCard={CakeCard}
            BranchCard={BranchCard}
          />
        }
        {page === "about"   && 
          <AboutPage   
            setPage={navigate} C={C} 
            BtnPrimary={BtnPrimary} 
            BtnOutline={BtnOutline} 
            BtnCrimson={BtnCrimson} 
            BtnGhost={BtnGhost} 
            Eyebrow={Eyebrow}
            SectionTitle={SectionTitle}
            Divider={Divider}
            CakeCard={CakeCard}
            BranchCard={BranchCard}
          />
        }
        {page === "contact" && 
          <ContactPage 
            toast={toast} C={C} 
            BtnPrimary={BtnPrimary} 
            BtnOutline={BtnOutline} 
            BtnCrimson={BtnCrimson} 
            BtnGhost={BtnGhost} 
            Eyebrow={Eyebrow}
            SectionTitle={SectionTitle}
            Divider={Divider}
            CakeCard={CakeCard}
            BranchCard={BranchCard}
          />
        }
      </div>
      <Footer 
        setPage={navigate} 
        C={C}
      />
      <Toast msg={toastMsg} />
    </div>
  );
}
