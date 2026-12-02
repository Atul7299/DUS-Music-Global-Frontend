import SEO from '../components/SEO';
import FeaturedArtists from '../components/FeaturedArtists';

export default function ArtistsPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#07070b]">
      <SEO
        title="Featured Artists | DUS Global Music"
        description="Browse featured artist showcase profiles on DUS Global Music."
      />
      <FeaturedArtists limit={100} showViewAll={false} />
    </div>
  );
}
