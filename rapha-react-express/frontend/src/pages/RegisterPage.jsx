import css from "./RegisterPage.css?raw";

export const metadata = { title: "Register | Rapha Healthcare Facility", bodyClass: "antialiased min-h-screen flex", bodyId: "", css };

export default function RegisterPage({ ui }) {
  return (
    <>
      <div className={"hidden lg:flex lg:w-1/2 relative overflow-hidden"}>
    <img src={"https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1200&q=85"} alt={"Medical team at Rapha Healthcare"} className={"side-img w-full h-full scale-105"} />
    <div className={"absolute inset-0 bg-gradient-to-t from-teal-950/95 via-teal-900/70 to-transparent flex flex-col justify-end p-12 text-white fade-in-up"}>
      <div className={"flex items-center gap-3 mb-6"}>
        <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-11 w-11 drop-shadow-lg"} />
        <span className={"text-2xl font-bold tracking-tight"}>Rapha Healthcare</span>
      </div>
      <h2 className={"text-4xl font-bold leading-tight mb-2"}>Join thousands of Nairobi families getting better care.</h2>
      <p className={"text-lg text-teal-200 font-medium"}>Free account · No hidden fees · Instant access</p>
      <div className={"mt-10 space-y-3"}>
        <div className={"feature-card flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-sm border border-white/20"}>
          <span className={"text-3xl"}>📅</span>
          <span className={"font-medium"}>Book appointments in under 2 minutes</span>
        </div>
        <div className={"feature-card flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-sm border border-white/20"}>
          <span className={"text-3xl"}>🗂</span>
          <span className={"font-medium"}>Access your health records anytime</span>
        </div>
        <div className={"feature-card flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-sm border border-white/20"}>
          <span className={"text-3xl"}>💳</span>
          <span className={"font-medium"}>Pay securely via M-Pesa or card</span>
        </div>
        <div className={"feature-card flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-sm border border-white/20"}>
          <span className={"text-3xl"}>💬</span>
          <span className={"font-medium"}>Message your doctor directly</span>
        </div>
      </div>
    </div>
  </div>


  <div className={"flex-1 flex items-center justify-center px-4 py-10 bg-gradient-to-br from-sky-50 via-teal-50 to-blue-50"}>
    <div className={"w-full max-w-md fade-in-up"}>

      <a href={"/"} className={"lg:hidden flex items-center gap-2 font-bold text-xl text-sky-700 mb-8"}>
        <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-8 w-8"} />Rapha Healthcare
      </a>

      <div className={"bg-white rounded-2xl shadow-2xl p-8 border border-slate-200"}>
        <h1 className={"text-3xl font-bold text-slate-900"}>Create a patient account</h1>
        <p className={"mt-2 text-slate-600 text-sm"}>Free to register. Start booking appointments immediately after sign-up.</p>

        <form id={"register-form"} {...ui.props("form:register-form", "mt-7 space-y-4")}>
          <div id={"auth-message"} {...ui.props("notice", "hidden")}>{ui.content["auth-message"]}</div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"} htmlFor={"full_name"}>Full name *</label>
            <input id={"full_name"} name={"full_name"} required placeholder={"e.g. Sarah Njeri"} className={"input-focus w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-sm focus:outline-none transition-all"} />
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"} htmlFor={"email"}>Email address *</label>
            <input id={"email"} name={"email"} type={"email"} required placeholder={"you@example.com"} className={"input-focus w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-sm focus:outline-none transition-all"} />
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"} htmlFor={"phone"}>Phone number</label>
            <input id={"phone"} name={"phone"} placeholder={"+254 7xx xxx xxx"} className={"input-focus w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-sm focus:outline-none transition-all"} />
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"} htmlFor={"password"}>Password *</label>
            <input id={"password"} name={"password"} type={"password"} minLength={"8"} required placeholder={"At least 8 characters"} {...ui.props("field:register-form:password", "input-focus w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-sm focus:outline-none transition-all")} />
            <div className={"mt-2 bg-slate-100 rounded-full h-1 overflow-hidden"}>
              <div id={"strength-bar"} style={{"width": "0"}} {...ui.props("strength-bar", "strength-bar")}></div>
            </div>
            <p id={"strength-text"} {...ui.props("strength-text", "mt-1.5 text-xs text-slate-500")}>{ui.content["strength-text"]}</p>
          </div>
          <div className={"flex items-start gap-2 pt-1"}>
            <input id={"agree"} type={"checkbox"} required className={"mt-1 rounded border-slate-300 text-sky-600 focus:ring-sky-500"} />
            <label htmlFor={"agree"} className={"text-xs text-slate-600 leading-relaxed"}>I agree to Rapha's <a href={"#"} className={"text-sky-600 underline hover:text-sky-700"}>Privacy Policy</a> and <a href={"#"} className={"text-sky-600 underline hover:text-sky-700"}>Terms of Service</a>. My data is handled per Kenya's Data Protection Act (2019).</label>
          </div>
          <button type={"submit"} className={"w-full rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 py-3.5 font-bold text-white hover:from-sky-700 hover:to-teal-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-base"}>
            Create Account →
          </button>
        </form>

        <p className={"mt-6 text-sm text-center text-slate-600"}>
          Already registered? <a href={"/login.html"} className={"font-bold text-sky-700 hover:text-sky-800 hover:underline"}>Sign in</a>
        </p>


        <div className={"mt-6 flex flex-wrap justify-center gap-3 text-xs text-slate-500 font-medium"}>
          <span className={"flex items-center gap-1"}>🔒 SSL Encrypted</span>
          <span className={"flex items-center gap-1"}>✅ NHIF Accepted</span>
          <span className={"flex items-center gap-1"}>🏥 MOH Licensed</span>
          <span className={"flex items-center gap-1"}>🇰🇪 Data Compliant</span>
        </div>
      </div>
    </div>
  </div>
    </>
  );
}
