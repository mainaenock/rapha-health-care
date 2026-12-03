import css from "./ContactPage.css?raw";

export const metadata = { title: "Contact Us | Rapha Healthcare Facility", bodyClass: "antialiased bg-white", bodyId: "", css };

export default function ContactPage({ ui }) {
  return (
    <>
      <header className={"bg-white shadow-sm sticky top-0 z-50"}>
    <nav className={"mx-auto max-w-7xl px-4 py-3 flex items-center justify-between"}>
      <a href={"/pages/home.html"} className={"flex items-center gap-2 font-bold text-xl text-sky-700"}>
        <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-9 w-9"} />Rapha Healthcare
      </a>
      <button data-menu-button={""} {...ui.props("menu-button", "md:hidden border border-sky-200 rounded px-3 py-2 text-sky-800")}>☰ Menu</button>
      <div data-menu={""} {...ui.props("menu", "hidden md:flex gap-6 items-center absolute md:static left-0 right-0 top-full bg-white p-4 md:p-0 shadow md:shadow-none flex-col md:flex-row")}>
        <a href={"/pages/home.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Home</a>
        <a href={"/pages/about.html"} className={"text-slate-700 hover:text-sky-700 transition"}>About</a>
        <a href={"/pages/services.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Services</a>
        <a href={"/pages/doctors.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Doctors</a>
        <a href={"/pages/contact.html"} className={"font-bold text-orange-600 border-b-2 border-orange-600 pb-0.5"}>Contact</a>
        <a href={"/login.html"} className={"text-sky-700 font-semibold"}>Login</a>
        <a href={"/register.html"} className={"rounded-full bg-sky-600 px-5 py-2 text-white font-semibold hover:bg-sky-700 transition text-sm"}>Register Free</a>
      </div>
    </nav>
  </header>


  <section className={"relative overflow-hidden"}>
    <img src={"https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=1400&q=70"} alt={"Rapha Healthcare reception"} className={"obj-cover w-full h-72 md:h-96"} />
    <div className={"absolute inset-0 bg-sky-900/70 flex items-center"}>
      <div className={"mx-auto max-w-7xl px-4 text-white"}>
        <span className={"inline-block bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-widest"}>Get In Touch</span>
        <h1 className={"text-5xl font-extrabold"}>Contact Rapha Healthcare</h1>
        <p className={"mt-4 text-sky-100 max-w-xl text-lg"}>Have a question? Need to book? Want to reach a specific department? We're here — in person, by phone, and online.</p>
      </div>
    </div>
  </section>


  <div className={"bg-red-600 text-white py-3 text-center font-bold"}>
    🚨 Medical Emergency? Call <a href={"tel:+254700999999"} className={"underline"}>+254 700 999 999</a> — available 24 hours a day, 7 days a week
  </div>

  <main>

    <section className={"mx-auto max-w-7xl px-4 py-14"}>
      <div className={"grid gap-5 sm:grid-cols-2 lg:grid-cols-4"}>
        <div className={"card p-7 text-center border-t-4 border-sky-500"}>
          <div className={"text-5xl mb-4"}>📍</div>
          <h3 className={"font-bold text-slate-800 text-lg"}>Visit Us</h3>
          <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>Rapha House, Ring Road Westlands<br />Westlands, Nairobi, Kenya<br /><span className={"text-xs text-slate-400 mt-1 block"}>Near Westlands Stage, opp. Sarit Centre</span></p>
        </div>
        <div className={"card p-7 text-center border-t-4 border-green-500"}>
          <div className={"text-5xl mb-4"}>📞</div>
          <h3 className={"font-bold text-slate-800 text-lg"}>Call Us</h3>
          <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}><strong>Main line:</strong> +254 700 123 456<br /><strong>WhatsApp:</strong> +254 700 123 456<br /><span className={"text-red-600 font-bold"}>🚨 Emergency: +254 700 999 999</span></p>
        </div>
        <div className={"card p-7 text-center border-t-4 border-orange-500"}>
          <div className={"text-5xl mb-4"}>✉️</div>
          <h3 className={"font-bold text-slate-800 text-lg"}>Email Us</h3>
          <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>care@raphahealth.local<br />admin@raphahealth.local<br /><span className={"text-xs text-slate-400 mt-1 block"}>We reply within 1 business day</span></p>
        </div>
        <div className={"card p-7 text-center border-t-4 border-purple-500"}>
          <div className={"text-5xl mb-4"}>🕐</div>
          <h3 className={"font-bold text-slate-800 text-lg"}>Opening Hours</h3>
          <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>Mon–Fri: <strong>8:00 AM – 5:00 PM</strong><br />Saturday: <strong>9:00 AM – 2:00 PM</strong><br />Sunday: <strong>Emergency only</strong></p>
        </div>
      </div>
    </section>


    <section className={"mx-auto max-w-7xl px-4 pb-16 grid gap-12 lg:grid-cols-2"}>


      <div>
        <span className={"text-sky-600 font-bold uppercase tracking-widest text-xs"}>Send a message</span>
        <h2 className={"mt-2 text-3xl font-extrabold text-slate-900"}>We'd love to hear from you</h2>
        <p className={"mt-2 text-slate-500 text-sm mb-7"}>Fill in the form and our team will respond within one business day. For urgent medical matters, please call directly.</p>

        <form id={"contact-form"} {...ui.props("form:contact-form", "card p-8 space-y-5")}>
          <div id={"contact-message"} {...ui.props("notice", "hidden")}>{ui.content["contact-message"]}</div>
          <div className={"grid gap-5 sm:grid-cols-2"}>
            <div>
              <label className={"block text-sm font-semibold text-slate-700 mb-1"} htmlFor={"name"}>Full name *</label>
              <input id={"name"} name={"name"} required placeholder={"e.g. Sarah Njeri"} className={"w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-slate-50 focus:bg-white transition"} />
            </div>
            <div>
              <label className={"block text-sm font-semibold text-slate-700 mb-1"} htmlFor={"phone"}>Phone number</label>
              <input id={"phone"} name={"phone"} placeholder={"+254 7xx xxx xxx"} className={"w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-slate-50 focus:bg-white transition"} />
            </div>
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-1"} htmlFor={"email"}>Email address *</label>
            <input id={"email"} name={"email"} type={"email"} required placeholder={"you@example.com"} className={"w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-slate-50 focus:bg-white transition"} />
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-1"} htmlFor={"subject"}>Subject *</label>
            <select id={"subject"} name={"subject"} required className={"w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-slate-50 focus:bg-white transition"}>
              <option value={""}>Select a subject…</option>
              <option>General enquiry</option>
              <option>Appointment booking help</option>
              <option>Test results query</option>
              <option>Billing &amp; payment issue</option>
              <option>Feedback or complaint</option>
              <option>Partnership / referral enquiry</option>
              <option>Media / press enquiry</option>
            </select>
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-1"} htmlFor={"message"}>Your message *</label>
            <textarea id={"message"} name={"message"} required minLength={"10"} rows={"5"} placeholder={"Tell us how we can help you…"} className={"w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-slate-50 focus:bg-white transition resize-none"}></textarea>
          </div>
          <button type={"submit"} className={"w-full rounded-full bg-sky-600 py-4 font-bold text-white hover:bg-sky-700 transition text-base shadow-md"}>
            Send Message →
          </button>
          <p className={"text-xs text-center text-slate-400"}>We will never share your information. See our <a href={"#"} className={"underline"}>Privacy Policy</a>.</p>
        </form>
      </div>


      <div className={"space-y-7"}>

        <div>
          <span className={"text-sky-600 font-bold uppercase tracking-widest text-xs"}>Find us on the map</span>
          <h3 className={"mt-2 text-2xl font-bold text-slate-900 mb-4"}>Westlands, Nairobi</h3>
          <div className={"rounded-2xl overflow-hidden shadow-lg border border-slate-100"} style={{"height": "280px"}}>
            <iframe src={"https://www.openstreetmap.org/export/embed.html?bbox=36.7700%2C-1.2700%2C36.8100%2C-1.2500&layer=mapnik"} className={"w-full h-full border-0"} title={"Map – Westlands, Nairobi"} loading={"lazy"}></iframe>
          </div>
          <p className={"text-xs text-slate-400 mt-2"}>Map shows Westlands, Nairobi. We are on Ring Road, Westlands.</p>
        </div>


        <div className={"card p-6"}>
          <h3 className={"font-bold text-slate-800 text-lg mb-5"}>📋 Direct department lines</h3>
          <div className={"space-y-3 text-sm"}>
            <div className={"flex items-center justify-between py-2 border-b border-slate-100"}><span className={"font-semibold text-slate-700"}>🏥 Reception / Appointments</span><span className={"text-sky-700 font-mono"}>+254 700 123 456 ext 1</span></div>
            <div className={"flex items-center justify-between py-2 border-b border-slate-100"}><span className={"font-semibold text-slate-700"}>🧪 Laboratory Results</span><span className={"text-sky-700 font-mono"}>+254 700 123 456 ext 2</span></div>
            <div className={"flex items-center justify-between py-2 border-b border-slate-100"}><span className={"font-semibold text-slate-700"}>🤰 Maternal Health Wing</span><span className={"text-sky-700 font-mono"}>+254 700 123 456 ext 3</span></div>
            <div className={"flex items-center justify-between py-2 border-b border-slate-100"}><span className={"font-semibold text-slate-700"}>👶 Paediatrics</span><span className={"text-sky-700 font-mono"}>+254 700 123 456 ext 4</span></div>
            <div className={"flex items-center justify-between py-2 border-b border-slate-100"}><span className={"font-semibold text-slate-700"}>📡 Radiology / Imaging</span><span className={"text-sky-700 font-mono"}>+254 700 123 456 ext 5</span></div>
            <div className={"flex items-center justify-between py-2 border-b border-slate-100"}><span className={"font-semibold text-slate-700"}>💳 Billing &amp; Payments</span><span className={"text-sky-700 font-mono"}>+254 700 123 456 ext 6</span></div>
            <div className={"flex items-center justify-between py-2"}><span className={"font-bold text-red-600"}>🚨 Emergency (24/7)</span><span className={"text-red-600 font-bold font-mono"}>+254 700 999 999</span></div>
          </div>
        </div>


        <div className={"card p-6"}>
          <h3 className={"font-bold text-slate-800 text-lg mb-4"}>🗺 Getting to Rapha</h3>
          <ul className={"space-y-3 text-sm text-slate-600"}>
            <li className={"flex gap-3"}><span className={"text-2xl"}>🚌</span><div><strong className={"text-slate-800"}>Matatu:</strong> Routes 23, 46 and 58 stop at Westlands Stage — 3-minute walk to Rapha House on Ring Road.</div></li>
            <li className={"flex gap-3"}><span className={"text-2xl"}>🚗</span><div><strong className={"text-slate-800"}>By car:</strong> Off Ring Road Westlands. Free basement parking available for all patients — entry from the main gate.</div></li>
            <li className={"flex gap-3"}><span className={"text-2xl"}>🛺</span><div><strong className={"text-slate-800"}>Boda / Uber:</strong> Drop-off point: "Rapha House, Ring Road Westlands, Nairobi". Share this address with your rider.</div></li>
            <li className={"flex gap-3"}><span className={"text-2xl"}>♿</span><div><strong className={"text-slate-800"}>Accessibility:</strong> Fully wheelchair accessible with ramp access, wide doorways, and an accessible ground-floor consultation room.</div></li>
          </ul>
        </div>
      </div>
    </section>


    <section className={"bg-gradient-to-r from-orange-500 to-sky-700 text-white py-14 text-center"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <h2 className={"text-4xl font-extrabold"}>Prefer to book online?</h2>
        <p className={"mt-3 text-orange-100 max-w-lg mx-auto"}>Create a free patient account and book your appointment in under 2 minutes — no phone call needed.</p>
        <div className={"mt-8 flex flex-wrap justify-center gap-4"}>
          <a href={"/register.html"} className={"rounded-full bg-white text-sky-700 font-bold px-10 py-4 hover:bg-sky-50 transition shadow-xl"}>Create Account &amp; Book</a>
          <a href={"/login.html"} className={"rounded-full border-2 border-white/70 px-10 py-4 font-bold hover:bg-white/10 transition"}>Log In</a>
        </div>
      </div>
    </section>
  </main>

  <footer className={"bg-sky-950 px-4 py-14 text-sky-200"}>
    <div className={"mx-auto max-w-7xl grid gap-10 md:grid-cols-4"}>
      <div><div className={"flex items-center gap-2 mb-3"}><img src={"/assets/images/logo.svg"} alt={""} className={"h-8 w-8"} /><span className={"font-bold text-white text-lg"}>Rapha Healthcare</span></div><p className={"text-sm"}>Compassionate care for every Kenyan family.</p></div>
      <div><h3 className={"font-bold text-white mb-4"}>Pages</h3><ul className={"space-y-2 text-sm"}><li><a href={"/pages/home.html"} className={"hover:text-white"}>Home</a></li><li><a href={"/pages/about.html"} className={"hover:text-white"}>About</a></li><li><a href={"/pages/services.html"} className={"hover:text-white"}>Services</a></li><li><a href={"/pages/doctors.html"} className={"hover:text-white"}>Doctors</a></li><li><a href={"/pages/contact.html"} className={"hover:text-white"}>Contact</a></li></ul></div>
      <div><h3 className={"font-bold text-white mb-4"}>Contact</h3><ul className={"space-y-2 text-sm"}><li>📍 Westlands, Nairobi</li><li>📞 +254 700 123 456</li><li>✉️ care@raphahealth.local</li><li className={"text-red-400"}>🚨 +254 700 999 999</li></ul></div>
      <div><h3 className={"font-bold text-white mb-4"}>Hours</h3><ul className={"space-y-2 text-sm"}><li>Mon–Fri: 8 AM – 5 PM</li><li>Sat: 9 AM – 2 PM</li><li>Sun: Emergency only</li></ul></div>
    </div>
    <div className={"mt-10 border-t border-sky-800 pt-6 text-center text-xs text-sky-500"}>© 2026 Rapha Healthcare Facility | MOH Licensed</div>
  </footer>
    </>
  );
}
