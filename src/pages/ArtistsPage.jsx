import SEO from '../components/SEO';
import FeaturedArtists from '../components/FeaturedArtists';

export default function ArtistsPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#07070b]">
      <SEO
        pageKey="artists"
        title="Featured Artists | DUS STUDIOS LTD"
        description="Browse featured artist showcase profiles on DUS STUDIOS LTD."
      />
      <FeaturedArtists limit={100} showViewAll={false} />
    </div>
  );
}
