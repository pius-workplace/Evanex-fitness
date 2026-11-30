import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import {
  AboutPage,
  ContactPage,
  FAQPage,
  FacilitiesPage,
  GalleryPage,
  HomePage,
  MembershipPage,
  NotFoundPage,
  OffersPage,
  ServicesPage,
  TeamPage,
  TestimonialsPage,
  TimetablePage,
} from "./pages/Pages";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/membership" element={<MembershipPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/timetable" element={<TimetablePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
