import SEO from '../components/SEO';
import MusicVideosSection from '../components/MusicVideosSection';

export default function VideosPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#07070b]">
      <SEO
        pageKey="videos"
        title="Music Video Gallery | DUS STUDIOS LTD"
        description="Watch official music videos, studio sessions, and visualizers from DUS STUDIOS LTD."
      />
      <MusicVideosSection showViewAll={false} />
    </div>
  );
}
