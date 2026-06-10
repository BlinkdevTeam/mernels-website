import { useState, useEffect } from "react";

/* ══════════════════════════════════════════
   PAGE: SHOP
══════════════════════════════════════════ */
const ALL_CAKES = [
  { icon:"🎂", badge:"Bestseller", badgeGold:true,  name:"Classic Red Velvet",        desc:"Rich cocoa layers with tangy cream cheese frosting.",           price:"₱850",  category:"signature"   },
  { icon:"☕", badge:"New",        badgeGold:false, name:"Caramel Macchiato",          desc:"Espresso-soaked sponge, salted caramel drizzle, mascarpone.",    price:"₱980",  category:"signature"   },
  { icon:"🍓", badge:null,         badgeGold:false, name:"Strawberry Royale",          desc:"Fresh strawberry compote between vanilla chiffon layers.",       price:"₱920",  category:"signature"   },
  { icon:"🍫", badge:null,         badgeGold:false, name:"Chocolate Fudge Tower",      desc:"Dark Belgian chocolate ganache, triple-layered.",                price:"₱1,050",category:"celebration" },
  { icon:"🥭", badge:"Seasonal",   badgeGold:false, name:"Mango Float Cake",           desc:"Layers of fresh Carabao mango and sweetened cream.",             price:"₱780",  category:"seasonal"    },
  { icon:"💜", badge:"Local Fave", badgeGold:true,  name:"Ube Halaya Dream",           desc:"Classic Filipino ube with coconut cream frosting.",              price:"₱850",  category:"signature"   },
  { icon:"🍋", badge:null,         badgeGold:false, name:"Lemon Lavender",             desc:"Bright citrus sponge with floral lavender buttercream.",         price:"₱880",  category:"seasonal"    },
  { icon:"🎉", badge:null,         badgeGold:false, name:"Birthday Confetti",          desc:"Classic vanilla with rainbow sprinkle buttercream.",             price:"₱750",  category:"celebration" },
  { icon:"🥛", badge:null,         badgeGold:false, name:"Tres Leches",                desc:"Milk-soaked sponge with dulce de leche topping.",                price:"₱820",  category:"signature"   },
  { icon:"🔥", badge:"Premium",    badgeGold:true,  name:"Cheesecake Brûlée",          desc:"New York-style cheesecake with caramelized sugar top.",          price:"₱1,100",category:"celebration" },
  { icon:"🧁", badge:null,         badgeGold:false, name:"Red Velvet Cupcakes (12)",   desc:"Mini versions of our bestselling Red Velvet.",                   price:"₱560",  category:"cupcakes"    },
  { icon:"🧁", badge:null,         badgeGold:false, name:"Chocolate Cupcakes (12)",    desc:"Rich chocolate with whipped ganache swirls.",                    price:"₱520",  category:"cupcakes"    },
];
const CATS = ["All","Signature","Celebration","Seasonal","Cupcakes"];

const ShopPage = ({ toast, C, BtnPrimary, BtnOutline, BtnCrimson, BtnGhost, Eyebrow, SectionTitle, Divider, CakeCard, BranchCard }) => {
  const [query, setQuery] = useState("");
  const [cat, setCat]     = useState("All");

  const filtered = ALL_CAKES.filter(c => {
    const matchCat = cat === "All" || c.category === cat.toLowerCase();
    const matchQ   = c.name.toLowerCase().includes(query.toLowerCase()) || c.desc.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <>
      {/* header */}
      <div className="px-[8%] py-16" style={{ background: C.crimson }}>
        <h1 className="font-serif text-5xl text-white" style={{ fontFamily: "'Playfair Display',serif" }}>Our cakes</h1>
        <p className="mt-2 text-base" style={{ color: "rgba(255,255,255,0.7)" }}>Handcrafted daily. Order at least 3 days in advance for custom designs.</p>
      </div>

      {/* controls */}
      <div className="px-[8%] py-7 bg-white border-b flex flex-wrap gap-4 items-center" style={{ borderColor: C.border }}>
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base" style={{ color: C.light }}>🔍</span>
          <input
            type="text" value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search cakes by name…"
            className="w-full pl-10 pr-4 py-3 text-sm border rounded-sm outline-none transition-all"
            style={{ background: C.cream, borderColor: C.border, color: C.dark, fontFamily: "'Lato',sans-serif" }}
            onFocus={e => e.target.style.borderColor = C.crimson}
            onBlur={e => e.target.style.borderColor = C.border}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className="px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-full border transition-all"
              style={{
                borderColor: cat === c ? C.crimson : C.border,
                background:  cat === c ? C.crimson : "transparent",
                color:       cat === c ? "white"   : C.mid,
              }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* grid */}
      <div className="px-[8%] py-14" style={{ background: C.cream }}>
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-lg" style={{ color: C.light }}>No cakes found. Try a different search.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {filtered.map(c => <CakeCard key={c.name} {...c} onOrder={() => toast(`"${c.name}" added! We'll reach out to confirm.`)} />)}
          </div>
        )}
      </div>
    </>
  );
};

export default ShopPage;