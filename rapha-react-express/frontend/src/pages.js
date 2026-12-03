import AdminPage, { metadata as AdminPageMetadata } from "./pages/AdminPage.jsx";
import DoctorPage, { metadata as DoctorPageMetadata } from "./pages/DoctorPage.jsx";
import PatientPage, { metadata as PatientPageMetadata } from "./pages/PatientPage.jsx";
import LoginPage, { metadata as LoginPageMetadata } from "./pages/LoginPage.jsx";
import AboutPage, { metadata as AboutPageMetadata } from "./pages/AboutPage.jsx";
import ContactPage, { metadata as ContactPageMetadata } from "./pages/ContactPage.jsx";
import DoctorsPage, { metadata as DoctorsPageMetadata } from "./pages/DoctorsPage.jsx";
import HomePage, { metadata as HomePageMetadata } from "./pages/HomePage.jsx";
import ServicesPage, { metadata as ServicesPageMetadata } from "./pages/ServicesPage.jsx";
import RegisterPage, { metadata as RegisterPageMetadata } from "./pages/RegisterPage.jsx";

export const pages = {
  "/dashboards/admin.html": { Component: AdminPage, ...AdminPageMetadata },
  "/dashboards/doctor.html": { Component: DoctorPage, ...DoctorPageMetadata },
  "/dashboards/patient.html": { Component: PatientPage, ...PatientPageMetadata },
  "/login.html": { Component: LoginPage, ...LoginPageMetadata },
  "/pages/about.html": { Component: AboutPage, ...AboutPageMetadata },
  "/pages/contact.html": { Component: ContactPage, ...ContactPageMetadata },
  "/pages/doctors.html": { Component: DoctorsPage, ...DoctorsPageMetadata },
  "/pages/home.html": { Component: HomePage, ...HomePageMetadata },
  "/pages/services.html": { Component: ServicesPage, ...ServicesPageMetadata },
  "/register.html": { Component: RegisterPage, ...RegisterPageMetadata },
};
