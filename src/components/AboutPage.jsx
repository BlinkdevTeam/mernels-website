/* ══════════════════════════════════════════
   PAGE: ABOUT
══════════════════════════════════════════ */
const AboutPage = ({ setPage, C, BtnPrimary, BtnOutline, BtnCrimson, BtnGhost, Eyebrow, SectionTitle, Divider, CakeCard, BranchCard }) => {
  const stats = [
    { num: "15+",  label: "Years of craft"    },
    { num: "4",    label: "Store locations"   },
    { num: "50k+", label: "Happy customers"   },
    { num: "200+", label: "Cake varieties"    },
  ];
  const timeline = [
    { year: "2008", text: "Mercedes Buenaventura begins baking cakes from her home in Quezon City, selling to neighbors and word-of-mouth customers." },
    { year: "2012", text: "Her daughter Nelia joins the business, and together they open the first MerNel's storefront along Timog Avenue, QC." },
    { year: "2016", text: "Rapid growth leads to expansion — the Makati and Pasig branches open within the same year to meet rising demand." },
    { year: "2020", text: "During the pandemic, MerNel's launches nationwide delivery and a custom online ordering portal." },
    { year: "2024", text: "The Marikina branch opens, bringing MerNel's to four locations across Metro Manila." },
  ];

  return (
    <>
      {/* hero */}
      <div className="px-[8%] py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" style={{ background: C.dark }}>
        <div>
          <Eyebrow light>Our story</Eyebrow>
          <h1 className="font-serif text-white leading-tight mb-6" style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(36px,4vw,52px)" }}>
            Baked with purpose,<br />shared with love.
          </h1>
          <p className="text-base font-light leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
            MerNel's began as a small home bakery in a Quezon City kitchen, driven by one woman's belief that every celebration deserves something handmade. Today, we're a beloved institution across Metro Manila — but the heart of what we do has never changed.
          </p>
        </div>
        <div className="hidden lg:flex items-center justify-center h-64 rounded-sm border text-8xl"
             style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" }}>
          🧑‍🍳
        </div>
      </div>

      {/* story + timeline */}
      <div className="px-[8%] py-20 bg-white grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* left */}
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <SectionTitle>Artisans first,<br />bakery second.</SectionTitle>
          <Divider />
          <p className="text-sm leading-relaxed mb-4" style={{ color: C.light }}>
            MerNel's is a family-owned artisan cake shop founded by Mercedes "Mer" and Nelia "Nel" Buenaventura — a mother-daughter duo who turned their passion for baking into a legacy business.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: C.light }}>
            Everything we create is made using time-honored recipes, premium locally sourced ingredients, and a genuine care for the people who will eat our cakes. We don't do mass production — every order is baked fresh to order, decorated with intention, and packaged with pride.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-10">
            {stats.map(s => (
              <div key={s.label} className="p-6 rounded-sm" style={{ background: C.blush }}>
                <div className="font-serif text-3xl font-semibold" style={{ fontFamily: "'Playfair Display',serif", color: C.crimson }}>{s.num}</div>
                <div className="text-[11px] font-bold tracking-widest uppercase mt-1" style={{ color: C.light }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        {/* right */}
        <div>
          <Eyebrow>Brief history</Eyebrow>
          <SectionTitle size="text-2xl">How it started</SectionTitle>
          <Divider />
          <div className="border-l-2 pl-7 mt-6" style={{ borderColor: C.border }}>
            {timeline.map((t, i) => (
              <div key={t.year} className={`relative ${i < timeline.length - 1 ? "pb-8" : ""}`}>
                <span className="absolute -left-[35px] top-1.5 w-3 h-3 rounded-full border-2 border-white ring-2"
                      style={{ background: C.crimson, ringColor: C.crimson }} />
                <div className="font-serif text-xl font-semibold" style={{ fontFamily: "'Playfair Display',serif", color: C.crimson }}>{t.year}</div>
                <p className="text-sm leading-relaxed mt-1" style={{ color: C.light }}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* branches */}
      <section id="branches" className="py-20 px-[8%]" style={{ background: C.cream }}>
        <Eyebrow>Where to find us</Eyebrow>
        <SectionTitle>Our store branches</SectionTitle>
        <Divider />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          <BranchCard num="01" name="Quezon City"  address="128 Timog Avenue, Diliman, QC" hours="Mon – Sun · 8:00 AM – 9:00 PM" />
          <BranchCard num="02" name="Makati"       address="Unit 4B, Greenbelt 3, Ayala Center" hours="Mon – Sun · 10:00 AM – 10:00 PM" />
          <BranchCard num="03" name="Pasig"        address="G/F Estancia Mall, Capitol Commons" hours="Mon – Sun · 10:00 AM – 9:00 PM" />
          <BranchCard num="04" name="Marikina"     address="45 Shoe Avenue, Sta. Elena" hours="Tue – Sun · 9:00 AM – 8:00 PM" />
        </div>
      </section>
    </>
  );
};

export default AboutPage;