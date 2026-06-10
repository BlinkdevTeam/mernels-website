import { useState, useEffect } from "react";

/* ══════════════════════════════════════════
   PAGE: CONTACT
══════════════════════════════════════════ */
const ContactPage = ({ toast, C, BtnPrimary, BtnOutline, BtnCrimson, BtnGhost, Eyebrow, SectionTitle, Divider, CakeCard, BranchCard }) => {
  const [form, setForm] = useState({ name:"", email:"", subject:"Custom order inquiry", message:"" });
  const channels = [
    { icon:"📧", label:"Email",       value:"hello@mernels.com",          href:"mailto:hello@mernels.com" },
    { icon:"📘", label:"Facebook",    value:"facebook.com/MerNelsCakes",   href:"https://facebook.com/MerNelsCakes" },
    { icon:"📸", label:"Instagram",   value:"@mernelscakes",               href:"https://instagram.com/mernelscakes" },
    { icon:"🎵", label:"TikTok",      value:"@mernelscakes",               href:"https://tiktok.com/@mernelscakes" },
    { icon:"🐦", label:"Twitter / X", value:"@mernelscakes",               href:"https://twitter.com/mernelscakes" },
  ];

  return (
    <>
      {/* header */}
      <div className="px-[8%] py-20" style={{ background: C.crimson }}>
        <Eyebrow light>Get in touch</Eyebrow>
        <h1 className="font-serif text-white leading-tight mb-5" style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(36px,5vw,52px)" }}>
          We'd love to hear<br />from you.
        </h1>
        <p className="text-base font-light leading-relaxed max-w-lg" style={{ color: "rgba(255,255,255,0.75)" }}>
          Whether you're placing a custom order, have a question, or just want to say hello — reach us through any of these channels.
        </p>
      </div>

      {/* body */}
      <div className="px-[8%] py-20 bg-white grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* channels */}
        <div>
          <Eyebrow>Contact channels</Eyebrow>
          <SectionTitle size="text-2xl">Find us on</SectionTitle>
          <Divider />
          <div className="flex flex-col gap-4 mt-6">
            {channels.map(ch => (
              <a key={ch.label} href={ch.href} target="_blank" rel="noreferrer"
                 className="flex items-center gap-5 p-5 rounded-sm border no-underline transition-all"
                 style={{ borderColor: C.border }}
                 onMouseEnter={e => { e.currentTarget.style.borderColor = C.crimson; e.currentTarget.style.background = C.blush; }}
                 onMouseLeave={e => { e.currentTarget.style.borderColor = C.border;   e.currentTarget.style.background = "transparent"; }}>
                <div className="w-11 h-11 rounded-full flex items-center justify-center text-xl flex-shrink-0" style={{ background: C.blush }}>{ch.icon}</div>
                <div>
                  <div className="text-[11px] font-bold tracking-[1.5px] uppercase" style={{ color: C.light }}>{ch.label}</div>
                  <div className="text-sm mt-0.5" style={{ color: C.dark }}>{ch.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* form */}
        <div>
          <h3 className="font-serif text-2xl mb-7" style={{ fontFamily: "'Playfair Display',serif", color: C.dark }}>Send us a message</h3>
          {[
            { label:"Full name",      key:"name",    type:"text",  placeholder:"Your name" },
            { label:"Email address",  key:"email",   type:"email", placeholder:"you@example.com" },
          ].map(f => (
            <div key={f.key} className="mb-5">
              <label className="block text-[11px] font-bold tracking-[1.5px] uppercase mb-2" style={{ color: C.mid }}>{f.label}</label>
              <input type={f.type} value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})}
                placeholder={f.placeholder}
                className="w-full px-4 py-3 text-sm border rounded-sm outline-none transition-all"
                style={{ background: C.cream, borderColor: C.border, color: C.dark }}
                onFocus={e => e.target.style.borderColor = C.crimson}
                onBlur={e => e.target.style.borderColor = C.border} />
            </div>
          ))}
          <div className="mb-5">
            <label className="block text-[11px] font-bold tracking-[1.5px] uppercase mb-2" style={{ color: C.mid }}>Subject</label>
            <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
              className="w-full px-4 py-3 text-sm border rounded-sm outline-none"
              style={{ background: C.cream, borderColor: C.border, color: C.dark }}>
              {["Custom order inquiry","General question","Wholesale / events","Feedback","Other"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="mb-6">
            <label className="block text-[11px] font-bold tracking-[1.5px] uppercase mb-2" style={{ color: C.mid }}>Message</label>
            <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})}
              placeholder="Tell us how we can help…" rows={5}
              className="w-full px-4 py-3 text-sm border rounded-sm outline-none resize-y"
              style={{ background: C.cream, borderColor: C.border, color: C.dark }}
              onFocus={e => e.target.style.borderColor = C.crimson}
              onBlur={e => e.target.style.borderColor = C.border} />
          </div>
          <button onClick={() => toast("Message sent! We'll get back to you within 24 hours.")}
            className="w-full py-4 text-sm font-bold tracking-widest uppercase text-white rounded-sm transition-all hover:opacity-85"
            style={{ background: C.crimson }}>
            Send message
          </button>
        </div>
      </div>
    </>
  );
};

export default ContactPage;