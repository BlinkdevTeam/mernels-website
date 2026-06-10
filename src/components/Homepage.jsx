import mainCake from "../assets/main_cake.png"

/* ══════════════════════════════════════════
   PAGE: HOME
══════════════════════════════════════════ */
const HomePage = ({ setPage, toast, C, BtnPrimary, BtnOutline, BtnCrimson, BtnGhost, Eyebrow, SectionTitle, Divider, CakeCard, BranchCard }) => {
  const featured = [
    { icon: "☕", badge: "Bestseller", badgeGold: true,  name: "Classic Red Velvet",  desc: "Rich cocoa layers with tangy cream cheese frosting. Our most-loved signature.", price: "₱850" },
    { icon: "☕", badge: "New",         badgeGold: false, name: "Caramel Macchiato",   desc: "Espresso-soaked sponge, salted caramel drizzle, whipped mascarpone.", price: "₱980" },
    { icon: "💜", badge: "Local Fave",  badgeGold: true,  name: "Ube Halaya Dream",    desc: "Classic Filipino ube with coconut cream frosting and toasted coconut flakes.", price: "₱850" },
  ];
  const testimonials = [
    { quote: "The Red Velvet was the centerpiece of our wedding — everyone kept asking where it was from. Absolutely perfect.", name: "Maria Santos", loc: "Quezon City" },
    { quote: "I've ordered from MerNel's for four birthdays in a row. The quality is always consistent and the presentation is stunning.", name: "Carlo Reyes", loc: "Makati" },
    { quote: "They made a custom cake for my daughter's debut that looked exactly like the inspiration photo. Incredible craftsmanship.", name: "Lyn dela Cruz", loc: "Pasig" },
  ];

  return (
    <>
        {/* HERO */}
        <section className="relative min-h-[92vh] flex items-center overflow-hidden" style={{ background: `linear-gradient(135deg, ${C.dark} 0%, ${C.crimson} 55%, #A0251F 100%)` }}>

        {/* ── ANIMATED SPRINKLES ── */}
        <style>{`
            @keyframes floatUp {
            0%   { transform: translateY(0px)   rotate(0deg);   opacity: 0.7; }
            50%  { transform: translateY(-18px) rotate(180deg); opacity: 1;   }
            100% { transform: translateY(0px)   rotate(360deg); opacity: 0.7; }
            }
            @keyframes floatDrift {
            0%   { transform: translateY(0px)   translateX(0px)  rotate(0deg);   opacity: 0.5; }
            33%  { transform: translateY(-22px) translateX(8px)  rotate(120deg); opacity: 0.9; }
            66%  { transform: translateY(-10px) translateX(-6px) rotate(240deg); opacity: 0.6; }
            100% { transform: translateY(0px)   translateX(0px)  rotate(360deg); opacity: 0.5; }
            }
            .sprinkle {
            position: absolute;
            border-radius: 999px;
            animation: floatDrift linear infinite;
            pointer-events: none;
            }
        `}</style>

        {/* Sprinkle dots — vary size, color, position, duration, delay */}
        {[
            { w:6,  h:18, top:"8%",  left:"5%",  bg:"#C8963E", dur:"4.2s", delay:"0s"    },
            { w:5,  h:14, top:"15%", left:"18%", bg:"#fff",    dur:"5.8s", delay:"0.6s"  },
            { w:7,  h:20, top:"30%", left:"3%",  bg:"#C8963E", dur:"3.9s", delay:"1.2s"  },
            { w:4,  h:12, top:"55%", left:"12%", bg:"#fff",    dur:"6.1s", delay:"0.3s"  },
            { w:6,  h:16, top:"72%", left:"6%",  bg:"#F5C6A0", dur:"4.7s", delay:"1.8s"  },
            { w:5,  h:15, top:"85%", left:"22%", bg:"#C8963E", dur:"5.2s", delay:"0.9s"  },
            { w:7,  h:19, top:"5%",  left:"35%", bg:"#fff",    dur:"3.6s", delay:"2.1s"  },
            { w:4,  h:13, top:"20%", left:"45%", bg:"#F5C6A0", dur:"6.4s", delay:"0.4s"  },
            { w:6,  h:17, top:"65%", left:"38%", bg:"#C8963E", dur:"4.0s", delay:"1.5s"  },
            { w:5,  h:14, top:"90%", left:"50%", bg:"#fff",    dur:"5.5s", delay:"0.7s"  },
            { w:7,  h:21, top:"10%", left:"62%", bg:"#F5C6A0", dur:"3.8s", delay:"2.4s"  },
            { w:4,  h:12, top:"40%", left:"70%", bg:"#C8963E", dur:"6.0s", delay:"1.1s"  },
            { w:6,  h:18, top:"75%", left:"78%", bg:"#fff",    dur:"4.3s", delay:"0.2s"  },
            { w:5,  h:15, top:"25%", left:"85%", bg:"#F5C6A0", dur:"5.7s", delay:"1.7s"  },
            { w:7,  h:20, top:"55%", left:"92%", bg:"#C8963E", dur:"3.5s", delay:"0.8s"  },
            { w:4,  h:13, top:"88%", left:"88%", bg:"#fff",    dur:"6.2s", delay:"2.0s"  },
            { w:6,  h:16, top:"48%", left:"58%", bg:"#C8963E", dur:"4.6s", delay:"1.3s"  },
            { w:5,  h:14, top:"33%", left:"28%", bg:"#F5C6A0", dur:"5.1s", delay:"2.6s"  },
        ].map((s, i) => (
            <div
            key={i}
            className="sprinkle"
            style={{
                width: s.w, height: s.h,
                top: s.top, left: s.left,
                background: s.bg,
                opacity: 0.65,
                animationDuration: s.dur,
                animationDelay: s.delay,
                transform: `rotate(${i * 23}deg)`,
            }}
            />
        ))}

        <div className="flex items-center w-full px-[8%] lg:px-[10%]">
            {/* LEFT — text */}
            <div className="relative z-10 flex-1 w-[100%] lg:w-[50%]">
            <p className="text-[11px] font-bold tracking-[3px] uppercase mb-5" style={{ color: C.gold }}>Artisan Cake Shop · Est. 2008</p>
            <h1 className="font-serif leading-[1.08] text-white mb-6" style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(46px,6vw,74px)" }}>
                The Home of the Famous<br /> Chocolate Cake
            </h1>
            <p className="text-lg font-light leading-relaxed mb-10 max-w-[460px]" style={{ color: "rgba(255,255,255,0.78)" }}>
                Indulge on sweet chocolate cakes in celebrating life's precious moments.
            </p>
            <div className="flex gap-4 flex-wrap">
                <BtnPrimary onClick={() => setPage("shop")}>Order Now</BtnPrimary>
                <BtnOutline onClick={() => setPage("about")}>Our Story</BtnOutline>
            </div>
            </div>

            {/* RIGHT — floating cake image */}
            <div className="lg:w-[50%] flex items-center justify-center">
            <div className="hidden lg:flex flex-shrink-0 w-[580px] h-[580px] rounded-full items-center justify-center border"
                style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" }}>
                <img src={mainCake} alt="Main cake" className="w-[80%] h-[80%] object-contain rounded-full" />
            </div>
            </div>
        </div>

        {/* badge */}
        <div className="hidden md:flex absolute bottom-14 right-[8%] items-center gap-3 bg-white px-5 py-4 rounded shadow-lg">
            <span className="font-serif text-3xl font-semibold leading-none" style={{ fontFamily: "'Playfair Display',serif", color: C.crimson }}>15+</span>
            <span className="text-xs leading-snug" style={{ color: C.mid }}>Years of<br />handcrafted joy</span>
        </div>

        </section>

        {/* FEATURED */}
        <section className="py-24 px-[8%] bg-white">
            <div className="flex flex-wrap justify-between items-end gap-6 mb-12">
                <div>
                    <Eyebrow>Signature Creations</Eyebrow>
                    <SectionTitle>Our bestsellers</SectionTitle>
                    <Divider />
                    <p className="text-base font-light leading-relaxed max-w-md" style={{ color: C.light }}>Lovingly baked and beautifully finished — the cakes our customers keep coming back for.</p>
                </div>
                <BtnGhost onClick={() => setPage("shop")}>View full menu →</BtnGhost>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {featured.map(c => <CakeCard key={c.name} {...c} onOrder={() => { toast(`"${c.name}" added! We'll reach out to confirm.`); setPage("shop"); }} />)}
            </div>
            <div className="text-center mt-12">
                <BtnGhost onClick={() => setPage("shop")}>Shop all cakes</BtnGhost>
            </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 px-[8%]" style={{ background: C.crimson }}>
            <Eyebrow light>What our customers say</Eyebrow>
            <SectionTitle light>Made for moments<br />worth remembering</SectionTitle>
            <Divider light />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                {testimonials.map(t => (
                    <div key={t.name} className="rounded-sm p-7 border" style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.12)" }}>
                        <div className="text-sm tracking-widest mb-4" style={{ color: C.gold }}>
                            ★★★★★
                        </div>
                        <p className="font-serif text-base italic leading-relaxed mb-5" style={{ fontFamily: "'Playfair Display',serif", color: "rgba(255,255,255,0.88)" }}>
                            "{t.quote}"
                        </p>
                        <p className="text-xs font-bold tracking-wider uppercase" style={{ color: C.gold }}>{t.name}</p>
                        <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>{t.loc}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* BRANCHES */}
        <section className="py-24 px-[8%]" style={{ background: C.cream }}>
            <Eyebrow>Find us nearby</Eyebrow>
            <SectionTitle>Our branches</SectionTitle>
            <Divider />
            <p className="text-base font-light leading-relaxed max-w-md mb-12" style={{ color: C.light }}>Visit any of our stores and taste the difference fresh-baked makes.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <BranchCard num="01" name="Quezon City"  address="128 Timog Avenue, Diliman, Quezon City" hours="Mon – Sun · 8:00 AM – 9:00 PM" />
                <BranchCard num="02" name="Makati"       address="Unit 4B, Greenbelt 3, Ayala Center, Makati" hours="Mon – Sun · 10:00 AM – 10:00 PM" />
                <BranchCard num="03" name="Pasig"        address="G/F Estancia Mall, Capitol Commons, Pasig" hours="Mon – Sun · 10:00 AM – 9:00 PM" />
                <BranchCard num="04" name="Marikina"     address="45 Shoe Avenue, Sta. Elena, Marikina City" hours="Tue – Sun · 9:00 AM – 8:00 PM" />
            </div>
        </section>

        {/* MAP */}
        <div className="leading-none">
            <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247174.25862073!2d120.8823!3d14.6091!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b1037d6e7e9d%3A0xd7b76a5bef8d8b97!2sQuezon%20City%2C%20Metro%20Manila!5e0!3m2!1sen!2sph!4v1"
            className="w-full h-[380px] border-0 block"
            allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
    </>
  );
};


export default HomePage;