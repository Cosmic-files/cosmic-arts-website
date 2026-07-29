import HeroSection from "@/components/HeroSection";
import CoursesSection from "@/components/CoursesSection";
import GallerySection from "@/components/GallerySection";
import MentorSection from "@/components/MentorSection";
import HiringSection from "@/components/HiringSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CoursesSection />
      <GallerySection />
      <MentorSection />
      <HiringSection />
      <ContactSection />
    </main>
  );
}
