import css from "./LoginPage.css?raw";

export const metadata = { title: "Login | Rapha Healthcare Facility", bodyClass: "antialiased min-h-screen flex", bodyId: "", css };

export default function LoginPage({ ui }) {
  return (
    <>
      <div className={"hidden lg:flex lg:w-1/2 relative overflow-hidden"}>
    <img src={"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1200&q=85"} alt={"Doctor at Rapha Healthcare"} className={"side-img w-full h-full scale-105"} />
    <div className={"absolute inset-0 bg-gradient-to-t from-sky-950/95 via-sky-900/70 to-transparent flex flex-col justify-end p-12 text-white fade-in-up"}>
      <div className={"flex items-center gap-3 mb-6"}>
        <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-11 w-11 drop-shadow-lg"} />
        <span className={"text-2xl font-bold tracking-tight"}>Rapha Healthcare</span>
      </div>
      <h2 className={"text-4xl font-bold leading-tight mb-2"}>"Healthcare that feels human — every single visit."</h2>
      <p className={"text-lg text-sky-200 font-medium"}>Westlands, Nairobi · Trusted since 2012</p>
      <div className={"mt-10 grid grid-cols-3 gap-4 text-center"}>
        <div className={"stat-card bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20"}>
          <p className={"text-3xl font-black text-white"}>12+</p>
          <p className={"text-sky-200 text-xs mt-2 font-medium"}>Expert Doctors</p>
        </div>
        <div className={"stat-card bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20"}>
          <p className={"text-3xl font-black text-white"}>8,500+</p>
          <p className={"text-sky-200 text-xs mt-2 font-medium"}>Happy Patients</p>
        </div>
        <div className={"stat-card bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20"}>
          <p className={"text-3xl font-black text-white"}>98%</p>
          <p className={"text-sky-200 text-xs mt-2 font-medium"}>Satisfaction</p>
        </div>
      </div>
    </div>
  </div>


  <div className={"flex-1 flex items-center justify-center px-4 py-10 bg-gradient-to-br from-sky-50 via-blue-50 to-sky-100"}>
    <div className={"w-full max-w-md fade-in-up"}>

      <a href={"/"} className={"lg:hidden flex items-center gap-2 font-bold text-xl text-sky-700 mb-8"}>
        <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-8 w-8"} />Rapha Healthcare
      </a>

      <div className={"bg-white rounded-2xl shadow-2xl p-8 border border-slate-200"}>
        <h1 className={"text-3xl font-bold text-slate-900"}>Welcome back</h1>
        <p className={"mt-2 text-slate-600"}>Sign in to your patient, doctor, or admin dashboard.</p>

        <form id={"login-form"} {...ui.props("form:login-form", "mt-7 space-y-5")}>
          <div id={"auth-message"} {...ui.props("notice", "hidden")}>{ui.content["auth-message"]}</div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"} htmlFor={"email"}>Email address</label>
            <input id={"email"} name={"email"} type={"email"} required placeholder={"you@example.com"} className={"input-focus w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-sm focus:outline-none transition-all"} />
          </div>
          <div>
            <div className={"flex justify-between items-center mb-2"}>
              <label className={"text-sm font-semibold text-slate-700"} htmlFor={"password"}>Password</label>
              <a href={"#"} className={"text-xs text-sky-600 hover:text-sky-700 hover:underline font-medium"}>Forgot password?</a>
            </div>
            <input id={"password"} name={"password"} type={"password"} required placeholder={"••••••••"} className={"input-focus w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-sm focus:outline-none transition-all"} />
          </div>
          <button type={"submit"} className={"w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 py-3.5 font-bold text-white hover:from-sky-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-base"}>
            Sign In →
          </button>
        </form>

        <p className={"mt-6 text-sm text-center text-slate-600"}>
          New to Rapha? <a href={"/register.html"} className={"font-bold text-sky-700 hover:text-sky-800 hover:underline"}>Create a free account</a>
        </p>


        <div className={"mt-6 rounded-xl bg-gradient-to-br from-sky-50 to-blue-50 border-2 border-sky-200 p-4 text-xs text-slate-700"}>
          <p className={"font-bold text-slate-800 mb-2.5 text-sm"}>🔑 Demo Credentials</p>
          <div className={"space-y-2"}>
            <p className={"font-mono bg-white px-3 py-2 rounded-lg border border-sky-200"}><span className={"font-semibold text-sky-700"}>Patient:</span> patient@rapha.local / Demo@123</p>
            <p className={"font-mono bg-white px-3 py-2 rounded-lg border border-teal-200"}><span className={"font-semibold text-teal-700"}>Doctor:</span> doctor@rapha.local / Demo@123</p>
            <p className={"font-mono bg-white px-3 py-2 rounded-lg border border-slate-300"}><span className={"font-semibold text-slate-700"}>Admin:</span> admin@rapha.local / Demo@123</p>
          </div>
        </div>


        <div className={"mt-6 flex flex-wrap justify-center gap-3 text-xs text-slate-500 font-medium"}>
          <span className={"flex items-center gap-1"}>🔒 SSL Encrypted</span>
          <span className={"flex items-center gap-1"}>✅ NHIF Accepted</span>
          <span className={"flex items-center gap-1"}>🏥 MOH Licensed</span>
        </div>
      </div>
    </div>
  </div>
    </>
  );
}
