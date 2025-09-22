import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Features from "../components/home/Features";
import Testimonials from "../components/home/Testimonials";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReportIssue from "../components/home/ReportIssues";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Testimonials />
      <ReportIssue />
      <Footer />
    </div>
  );
}
