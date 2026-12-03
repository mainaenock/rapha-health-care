import css from "./AdminPage.css?raw";

export const metadata = { title: "Admin Dashboard | Rapha Healthcare", bodyClass: "antialiased bg-slate-50 min-h-screen", bodyId: "admin-dashboard", css };

export default function AdminPage({ ui }) {
  return (
    <>
      <header className={"md:hidden bg-white border-b border-slate-200 px-4 py-4 flex items-center justify-between sticky top-0 z-30"}>
    <button id={"mobile-menu-btn"} {...ui.props("mobile-menu-btn", "text-slate-700")}>
      <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M4 6h16M4 12h16M4 18h16"}></path></svg>
    </button>
    <div className={"flex items-center gap-2"}>
      <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-7 w-7"} />
      <span className={"font-bold text-indigo-700"}>Rapha</span>
    </div>
    <div className={"w-6"}></div>
  </header>

  <div className={"flex"}>

    <aside id={"sidebar"} {...ui.props("sidebar", "sidebar fixed md:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-40 transition-transform duration-300")}>

      <div className={"p-6 border-b border-slate-200"}>
        <div className={"flex items-center gap-3"}>
          <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-10 w-10"} />
          <div>
            <p className={"font-bold text-lg text-slate-900"}>Rapha Healthcare</p>
            <p className={"text-xs text-indigo-600 font-medium"}>Admin Portal</p>
          </div>
        </div>
      </div>


      <div className={"p-6 border-b border-slate-200"}>
        <div className={"flex items-center gap-3"}>
          <div className={"h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg"}>
            <span data-user-initials={""}>{ui.content["user-initials"]}</span>
          </div>
          <div className={"flex-1 min-w-0"}>
            <p data-user-name={""} className={"font-semibold text-slate-900 truncate"}>{ui.content["user-name"]}</p>
            <p className={"text-xs text-slate-500"}>System Admin</p>
          </div>
        </div>
      </div>


      <nav className={"flex-1 p-4 space-y-1 overflow-y-auto"}>
        <a href={"#overview"} {...ui.props("nav:overview", "nav-item active flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 12a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z"}></path></svg>
          Overview
        </a>
        <a href={"#users"} {...ui.props("nav:users", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"}></path></svg>
          Users
          <span data-users-count={""} className={"ml-auto bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full"}>{ui.content["users-count"]}</span>
        </a>
        <a href={"#appointments"} {...ui.props("nav:appointments", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"}></path></svg>
          Appointments
        </a>
        <a href={"#services"} {...ui.props("nav:services", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"}></path></svg>
          Services
        </a>
        <a href={"#payments"} {...ui.props("nav:payments", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"}></path></svg>
          Payments
        </a>
        <a href={"#messages"} {...ui.props("nav:messages", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"}></path></svg>
          Messages
          <span data-unread-count={""} className={"ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full hidden"}>{ui.content["unread-count"]}</span>
        </a>
        <a href={"#reports"} {...ui.props("nav:reports", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"}></path></svg>
          Reports
        </a>
        <a href={"#settings"} {...ui.props("nav:settings", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"}></path><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M15 12a3 3 0 11-6 0 3 3 0 016 0z"}></path></svg>
          Settings
        </a>
      </nav>


      <div className={"p-4 border-t border-slate-200"}>
        <a href={"/api/logout"} {...ui.props("logout", "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"}></path></svg>
          Logout
        </a>
      </div>
    </aside>


    <div id={"sidebar-overlay"} {...ui.props("sidebar-overlay", "fixed inset-0 bg-black/50 z-30 md:hidden hidden")}></div>


    <main className={"flex-1 p-4 md:p-8 overflow-x-hidden"}>
      <div id={"admin-message"} {...ui.props("notice", "hidden mb-6")}>{ui.content["admin-message"]}</div>


      <section id={"overview-section"} {...ui.props("section:overview", "fade-in")}>

        <div className={"mb-8"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>System Overview 🏥</h1>
          <p className={"text-slate-600 mt-1"}>Monitor and manage Rapha Healthcare operations</p>
        </div>


        <div className={"grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8"}>
          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Total Users</p>
                <p data-summary={"users"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:users"]}</p>
                <p className={"text-xs text-indigo-600 mt-2"}>All roles</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-indigo-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"}></path></svg>
              </div>
            </div>
          </div>

          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Appointments</p>
                <p data-summary={"appointments"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:appointments"]}</p>
                <p className={"text-xs text-sky-600 mt-2"}>Total bookings</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-sky-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-sky-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"}></path></svg>
              </div>
            </div>
          </div>

          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Payments</p>
                <p data-summary={"payments"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:payments"]}</p>
                <p className={"text-xs text-green-600 mt-2"}>Transactions</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-green-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"}></path></svg>
              </div>
            </div>
          </div>

          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Revenue</p>
                <p className={"text-2xl font-bold text-slate-900 mt-2"}>KES <span data-summary={"paid_total"}>{ui.content["summary:paid_total"]}</span></p>
                <p className={"text-xs text-emerald-600 mt-2"}>Total collected</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-emerald-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"}></path></svg>
              </div>
            </div>
          </div>
        </div>


        <div className={"grid gap-6 lg:grid-cols-3 mb-8"}>
          <div className={"lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6"}>
            <div className={"flex items-center justify-between mb-6"}>
              <h2 className={"text-xl font-bold text-slate-900"}>Recent Appointments</h2>
              <button className={"text-sm text-indigo-600 hover:text-indigo-700 font-medium"} onClick={ui.click("nav:appointments")}>View all →</button>
            </div>
            <div data-recent-appointments={""} className={"space-y-3"}>{ui.content["recent-appointments"]}</div>
          </div>

          <div className={"space-y-4"}>
            <button className={"w-full bg-gradient-to-br from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-2xl p-6 text-left transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"} onClick={ui.click("showCreateUserModal")}>
              <div className={"h-12 w-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4"}>
                <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"}></path></svg>
              </div>
              <p className={"font-bold text-lg"}>Add User</p>
              <p className={"text-indigo-100 text-sm mt-1"}>Create doctor or admin account</p>
            </button>

            <button className={"w-full bg-white hover:bg-slate-50 border-2 border-slate-200 rounded-2xl p-6 text-left transition-all transform hover:-translate-y-1"} onClick={ui.click("showServiceModal")}>
              <div className={"h-12 w-12 rounded-xl bg-teal-100 flex items-center justify-center mb-4"}>
                <svg className={"w-6 h-6 text-teal-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4v16m8-8H4"}></path></svg>
              </div>
              <p className={"font-bold text-lg text-slate-900"}>Add Service</p>
              <p className={"text-slate-600 text-sm mt-1"}>Create new medical service</p>
            </button>

            <div className={"bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200 p-6"}>
              <h3 className={"font-bold text-slate-900 mb-4 flex items-center gap-2"}>
                <svg className={"w-5 h-5 text-amber-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"}></path></svg>
                Notifications
              </h3>
              <div data-notifications={""} className={"space-y-2"}>{ui.content["notifications"]}</div>
            </div>
          </div>
        </div>
      </section>


      <section id={"users-section"} {...ui.props("section:users", "hidden")}>
        <div className={"mb-6 flex items-center justify-between"}>
          <div>
            <h1 className={"text-3xl font-bold text-slate-900"}>User Management</h1>
            <p className={"text-slate-600 mt-1"}>Manage patients, doctors, and administrators</p>
          </div>
          <button className={"bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition shadow-lg"} onClick={ui.click("showCreateUserModal")}>
            <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4v16m8-8H4"}></path></svg>
            Add User
          </button>
        </div>


        <div className={"mb-6 flex gap-2 flex-wrap"}>
          <button {...ui.props("filter-users:all", "filter-btn active px-4 py-2 rounded-lg text-sm font-medium bg-indigo-100 text-indigo-700")}>All Users</button>
          <button {...ui.props("filter-users:patient", "filter-btn px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200")}>Patients</button>
          <button {...ui.props("filter-users:doctor", "filter-btn px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200")}>Doctors</button>
          <button {...ui.props("filter-users:admin", "filter-btn px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200")}>Admins</button>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"}>
          <div className={"overflow-x-auto"}>
            <table className={"w-full"}>
              <thead className={"bg-slate-50 border-b border-slate-200"}>
                <tr>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Name</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Email</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Role</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Status</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Actions</th>
                </tr>
              </thead>
              <tbody data-admin-users={""} className={"divide-y divide-slate-200"}>{ui.content["admin-users"]}</tbody>
            </table>
          </div>
        </div>
      </section>


      <section id={"appointments-section"} {...ui.props("section:appointments", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Appointment Management</h1>
          <p className={"text-slate-600 mt-1"}>Review and manage all appointments</p>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"}>
          <div className={"overflow-x-auto"}>
            <table className={"w-full"}>
              <thead className={"bg-slate-50 border-b border-slate-200"}>
                <tr>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Date &amp; Time</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Patient</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Doctor</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Service</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Status</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Actions</th>
                </tr>
              </thead>
              <tbody data-admin-appointments={""} className={"divide-y divide-slate-200"}>{ui.content["admin-appointments"]}</tbody>
            </table>
          </div>
        </div>
      </section>


      <section id={"services-section"} {...ui.props("section:services", "hidden")}>
        <div className={"mb-6 flex items-center justify-between"}>
          <div>
            <h1 className={"text-3xl font-bold text-slate-900"}>Service Management</h1>
            <p className={"text-slate-600 mt-1"}>Manage medical services and pricing</p>
          </div>
          <button className={"bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition shadow-lg"} onClick={ui.click("showServiceModal")}>
            <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4v16m8-8H4"}></path></svg>
            Add Service
          </button>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"}>
          <div className={"overflow-x-auto"}>
            <table className={"w-full"}>
              <thead className={"bg-slate-50 border-b border-slate-200"}>
                <tr>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Service Name</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Description</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Fee (KES)</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Status</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Actions</th>
                </tr>
              </thead>
              <tbody data-admin-services={""} className={"divide-y divide-slate-200"}>{ui.content["admin-services"]}</tbody>
            </table>
          </div>
        </div>
      </section>


      <section id={"payments-section"} {...ui.props("section:payments", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Payment Management</h1>
          <p className={"text-slate-600 mt-1"}>Monitor and verify payment transactions</p>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"}>
          <div className={"overflow-x-auto"}>
            <table className={"w-full"}>
              <thead className={"bg-slate-50 border-b border-slate-200"}>
                <tr>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Date</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Patient</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Method</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Amount (KES)</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Reference</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Status</th>
                </tr>
              </thead>
              <tbody data-admin-payments={""} className={"divide-y divide-slate-200"}>{ui.content["admin-payments"]}</tbody>
            </table>
          </div>
        </div>
      </section>


      <section id={"messages-section"} {...ui.props("section:messages", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Messages</h1>
          <p className={"text-slate-600 mt-1"}>Communicate with patients and doctors</p>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"} style={{"height": "calc(100vh - 240px)"}}>
          <div className={"grid md:grid-cols-3 h-full"}>

            <div className={"border-r border-slate-200 overflow-y-auto"}>
              <div className={"p-4 border-b border-slate-200"}>
                <input type={"text"} placeholder={"Search messages..."} {...ui.props("search:messages", "w-full px-4 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500")} />
              </div>
              <div data-message-contacts={""} className={"divide-y divide-slate-200"}>{ui.content["message-contacts"]}</div>
            </div>


            <div className={"md:col-span-2 flex flex-col"}>
              <div data-message-thread={""} className={"flex-1 overflow-y-auto p-6 bg-slate-50 space-y-4"}>{ui.content["message-thread"]}</div>
              <form id={"message-form"} {...ui.props("form:message-form", "p-4 border-t border-slate-200 bg-white")}>
                <input name={"recipient_id"} type={"hidden"} {...ui.props("field:message-form:recipient_id")} />
                <div className={"flex gap-3"}>
                  <textarea name={"message"} rows={"1"} required maxLength={"4000"} placeholder={"Type your message..."} className={"flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"}></textarea>
                  <button type={"submit"} className={"bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-xl font-semibold transition flex items-center gap-2"}>
                    <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 19l9 2-9-18-9 18 9-2zm0 0v-8"}></path></svg>
                    Send
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>


      <section id={"reports-section"} {...ui.props("section:reports", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Reports &amp; Analytics</h1>
          <p className={"text-slate-600 mt-1"}>View system performance and statistics</p>
        </div>

        <div className={"grid gap-6 md:grid-cols-2 mb-6"}>
          <div className={"bg-white rounded-2xl border border-slate-200 p-6"}>
            <h3 className={"font-bold text-slate-900 mb-4"}>Monthly Revenue</h3>
            <div className={"h-64 flex items-center justify-center text-slate-500"}>
              Chart placeholder - integrate Chart.js or similar
            </div>
          </div>
          <div className={"bg-white rounded-2xl border border-slate-200 p-6"}>
            <h3 className={"font-bold text-slate-900 mb-4"}>Appointment Trends</h3>
            <div className={"h-64 flex items-center justify-center text-slate-500"}>
              Chart placeholder - integrate Chart.js or similar
            </div>
          </div>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 p-6"}>
          <h3 className={"font-bold text-slate-900 mb-4"}>Export Reports</h3>
          <div className={"grid gap-4 md:grid-cols-3"}>
            <button className={"border-2 border-slate-200 rounded-xl p-4 hover:border-indigo-500 hover:bg-indigo-50 transition text-left"}>
              <p className={"font-semibold text-slate-900"}>User Report</p>
              <p className={"text-sm text-slate-600 mt-1"}>Export all users data</p>
            </button>
            <button className={"border-2 border-slate-200 rounded-xl p-4 hover:border-indigo-500 hover:bg-indigo-50 transition text-left"}>
              <p className={"font-semibold text-slate-900"}>Appointment Report</p>
              <p className={"text-sm text-slate-600 mt-1"}>Export appointments data</p>
            </button>
            <button className={"border-2 border-slate-200 rounded-xl p-4 hover:border-indigo-500 hover:bg-indigo-50 transition text-left"}>
              <p className={"font-semibold text-slate-900"}>Financial Report</p>
              <p className={"text-sm text-slate-600 mt-1"}>Export payment records</p>
            </button>
          </div>
        </div>
      </section>


      <section id={"settings-section"} {...ui.props("section:settings", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>System Settings</h1>
          <p className={"text-slate-600 mt-1"}>Configure facility information and preferences</p>
        </div>

        <div className={"grid gap-6 lg:grid-cols-2"}>
          <div className={"bg-white rounded-2xl border border-slate-200 p-6"}>
            <h3 className={"font-bold text-slate-900 mb-4"}>Facility Information</h3>
            <form {...ui.props("form:facility-settings", "space-y-4")}>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Facility Name</label>
                <input defaultValue={"Rapha Healthcare Facility"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Address</label>
                <input defaultValue={"Westlands, Nairobi, Kenya"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Contact Phone</label>
                <input defaultValue={"+254 712 345 678"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Email</label>
                <input defaultValue={"info@raphahealthcare.co.ke"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
              </div>
              <button type={"submit"} className={"bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition"}>
                Save Changes
              </button>
            </form>
          </div>

          <div className={"bg-white rounded-2xl border border-slate-200 p-6"}>
            <h3 className={"font-bold text-slate-900 mb-4"}>Payment Settings</h3>
            <div className={"space-y-4"}>
              <div className={"p-4 border-2 border-slate-200 rounded-xl"}>
                <div className={"flex items-center justify-between mb-2"}>
                  <p className={"font-semibold text-slate-900"}>M-Pesa Integration</p>
                  <label className={"relative inline-flex items-center cursor-pointer"}>
                    <input type={"checkbox"} defaultChecked className={"sr-only peer"} />
                    <div className={"w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"}></div>
                  </label>
                </div>
                <p className={"text-sm text-slate-600"}>Enable M-Pesa Daraja API payments</p>
              </div>
              <div className={"p-4 border-2 border-slate-200 rounded-xl"}>
                <div className={"flex items-center justify-between mb-2"}>
                  <p className={"font-semibold text-slate-900"}>Paystack Integration</p>
                  <label className={"relative inline-flex items-center cursor-pointer"}>
                    <input type={"checkbox"} defaultChecked className={"sr-only peer"} />
                    <div className={"w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"}></div>
                  </label>
                </div>
                <p className={"text-sm text-slate-600"}>Enable Paystack card payments</p>
              </div>
              <div className={"p-4 border-2 border-slate-200 rounded-xl"}>
                <div className={"flex items-center justify-between mb-2"}>
                  <p className={"font-semibold text-slate-900"}>Email Notifications</p>
                  <label className={"relative inline-flex items-center cursor-pointer"}>
                    <input type={"checkbox"} defaultChecked className={"sr-only peer"} />
                    <div className={"w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"}></div>
                  </label>
                </div>
                <p className={"text-sm text-slate-600"}>Send automated email notifications</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>


  <div id={"user-modal"} {...ui.props("modal:user-modal", "fixed inset-0 bg-black/50 z-50 hidden flex items-center justify-center p-4")}>
    <div className={"bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"}>
      <div className={"p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white"}>
        <h2 className={"text-2xl font-bold text-slate-900"}>Create New User</h2>
        <button className={"text-slate-400 hover:text-slate-600"} onClick={ui.click("closeUserModal")}>
          <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M6 18L18 6M6 6l12 12"}></path></svg>
        </button>
      </div>
      <div className={"p-6"}>
        <form id={"create-doctor-form"} {...ui.props("form:create-doctor-form", "space-y-5")}>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Role *</label>
            <select name={"role"} required {...ui.props("field:create-doctor-form:role", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition")}>
              <option value={"doctor"}>Doctor</option>
              <option value={"admin"}>Administrator</option>
            </select>
          </div>
          <div className={"grid md:grid-cols-2 gap-4"}>
            <div>
              <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Full Name *</label>
              <input name={"full_name"} required placeholder={"Dr. John Doe"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
            </div>
            <div>
              <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Email *</label>
              <input name={"email"} type={"email"} required placeholder={"doctor@example.com"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
            </div>
          </div>
          <div className={"grid md:grid-cols-2 gap-4"}>
            <div>
              <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Phone</label>
              <input name={"phone"} placeholder={"+254 7xx xxx xxx"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
            </div>
            <div>
              <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Password</label>
              <input name={"password"} type={"password"} placeholder={"At least 8 characters"} {...ui.props("field:create-doctor-form:password", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition")} />
            </div>
          </div>
          <div id={"doctor-fields"} {...ui.props("doctor-fields", "space-y-4")}>
            <div className={"grid md:grid-cols-2 gap-4"}>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Specialization</label>
                <input name={"specialization"} placeholder={"e.g. General Practitioner"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>License Number *</label>
                <input name={"license_number"} placeholder={"Medical license #"} {...ui.props("field:create-doctor-form:license_number", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition")} />
              </div>
            </div>
            <div className={"grid md:grid-cols-2 gap-4"}>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Consultation Fee (KES)</label>
                <input name={"consultation_fee"} type={"number"} min={"0"} step={"0.01"} placeholder={"e.g. 2000"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Availability</label>
                <input name={"availability"} placeholder={"Mon-Fri 9AM-5PM"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition"} />
              </div>
            </div>
          </div>
          <div className={"flex gap-3 pt-2"}>
            <button type={"button"} className={"flex-1 px-6 py-3 rounded-xl border-2 border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 transition"} onClick={ui.click("closeUserModal")}>
              Cancel
            </button>
            <button type={"submit"} className={"flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-bold transition shadow-lg"}>
              Create User
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>


  <div id={"service-modal"} {...ui.props("modal:service-modal", "fixed inset-0 bg-black/50 z-50 hidden flex items-center justify-center p-4")}>
    <div className={"bg-white rounded-2xl max-w-xl w-full"}>
      <div className={"p-6 border-b border-slate-200 flex items-center justify-between"}>
        <h2 className={"text-2xl font-bold text-slate-900"}>Add Service</h2>
        <button className={"text-slate-400 hover:text-slate-600"} onClick={ui.click("closeServiceModal")}>
          <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M6 18L18 6M6 6l12 12"}></path></svg>
        </button>
      </div>
      <div className={"p-6"}>
        <form id={"service-form"} {...ui.props("form:service-form", "space-y-5")}>
          <input name={"id"} type={"hidden"} {...ui.props("field:service-form:id")} />
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Service Name *</label>
            <input name={"name"} required placeholder={"e.g. General Consultation"} {...ui.props("field:service-form:name", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition")} />
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Description</label>
            <textarea name={"description"} rows={"3"} placeholder={"Brief description of the service..."} {...ui.props("field:service-form:description", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition")}></textarea>
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Fee (KES) *</label>
            <input name={"fee"} type={"number"} min={"0"} step={"0.01"} required placeholder={"e.g. 2000"} {...ui.props("field:service-form:fee", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none transition")} />
          </div>
          <div className={"flex items-center gap-2"}>
            <input name={"is_enabled"} type={"checkbox"} {...ui.props("field:service-form:is_enabled", "rounded border-slate-300 text-indigo-600 focus:ring-indigo-500")} />
            <label className={"text-sm font-medium text-slate-700"}>Service is active</label>
          </div>
          <div className={"flex gap-3 pt-2"}>
            <button type={"button"} className={"flex-1 px-6 py-3 rounded-xl border-2 border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 transition"} onClick={ui.click("closeServiceModal")}>
              Cancel
            </button>
            <button type={"submit"} className={"flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-bold transition shadow-lg"}>
              Save Service
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
    </>
  );
}
