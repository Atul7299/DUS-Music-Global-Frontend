import SEO from '../components/SEO';
import MusicVideosSection from '../components/MusicVideosSection';

export default function VideosPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#07070b]">
      <SEO
        title="Music Video Gallery | DUS Global Music"
        description="Watch official music videos, studio sessions, and visualizers from DUS Global Music."
      />
      <MusicVideosSection showViewAll={false} />
    </div>
  );
}
