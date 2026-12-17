import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { ClientMarquee } from './components/ClientMarquee';
import { PortfolioSection } from './components/PortfolioSection';
import { VideoModal } from './components/VideoModal';
import { ServicesSection } from './components/ServicesSection';
import { WorkflowSection } from './components/WorkflowSection';
import {
  BookingSection,
  type BookingPrefill,
} from './components/BookingSection';
import { Footer } from './components/Footer';
import {
  VIDEO_PROJECTS,
  type ServicePackage,
  type VideoProject,
} from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function aspectToBookingOption(aspect: VideoProject['aspect']) {
  if (aspect === '16:9') return '16:9 Widescreen (YouTube / Event / TVC)';
  if (aspect === '4:5') return '4:5 Social Feed (Facebook / Instagram)';
  return '9:16 Vertical (TikTok / Reels)';
}

function categoryToPackageId(category: VideoProject['category']) {
  if (category === 'cinematic') return 'Cinematic Brand Film & Event';
  if (category === 'commercial') return 'Commercial & Motion Ads';
  return 'Short-form Reels & TikTok';
}

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoProject | null>(null);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(
    null,
  );

  const featuredVideo =
    VIDEO_PROJECTS.find((v) => v.featured) ?? VIDEO_PROJECTS[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      items.forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToBooking = () => {
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookStyle = (video: VideoProject) => {
    setSelectedVideo(null);
    setBookingPrefill({
      servicePackage: categoryToPackageId(video.category),
      aspectRatio: aspectToBookingOption(video.aspect),
      referenceProject: video.title,
    });
    window.setTimeout(scrollToBooking, 100);
  };

  const handleChoosePackage = (pkg: ServicePackage) => {
    setBookingPrefill({
      servicePackage: pkg.id,
    });
    scrollToBooking();
  };

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#070709] text-[#F5F2EB]">
      {/* Subtle cinema film grain */}
      <div aria-hidden="true" className="cinema-grain fixed inset-0 z-30" />

      <CustomCursor />
      <Navbar />

      <main>
        <HeroSection
          featuredVideo={featuredVideo}
          onPlayVideo={setSelectedVideo}
        />

        <ClientMarquee />

        <PortfolioSection
          projects={VIDEO_PROJECTS}
          onSelectVideo={setSelectedVideo}
        />

        <ServicesSection onChoosePackage={handleChoosePackage} />

        <WorkflowSection />

        <BookingSection prefill={bookingPrefill} />
      </main>

      <Footer />

      <VideoModal
        video={selectedVideo}
        allVideos={VIDEO_PROJECTS}
        onClose={() => setSelectedVideo(null)}
        onSelectVideo={setSelectedVideo}
        onBookStyle={handleBookStyle}
      />
    </div>
  );
}

export default App;
