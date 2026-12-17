import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { ClientMarquee } from './components/ClientMarquee';
import { PortfolioSection } from './components/PortfolioSection';
import { VideoModal } from './components/VideoModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VIDEO_PROJECTS, type VideoProject } from './data/portfolio';

export function App() {
  const [selectedVideo, setSelectedVideo] = useState<VideoProject | null>(null);
  const [referenceVideo, setReferenceVideo] = useState<VideoProject | null>(
    null,
  );

  const featuredVideo =
    VIDEO_PROJECTS.find((v) => v.featured) ?? VIDEO_PROJECTS[0];

  const handleDiscussStyle = (video: VideoProject) => {
    setSelectedVideo(null);
    setReferenceVideo(video);
    window.setTimeout(() => {
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <div className="relative min-h-screen bg-[#F7F5F0] text-[#121318]">
      {/* Subtle tactile paper grain */}
      <div aria-hidden="true" className="studio-grain fixed inset-0 z-30" />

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

        <ContactSection
          referenceVideo={referenceVideo}
          onClearReference={() => setReferenceVideo(null)}
        />
      </main>

      <Footer />

      <VideoModal
        video={selectedVideo}
        allVideos={VIDEO_PROJECTS}
        onClose={() => setSelectedVideo(null)}
        onSelectVideo={setSelectedVideo}
        onDiscussStyle={handleDiscussStyle}
      />
    </div>
  );
}

export default App;
