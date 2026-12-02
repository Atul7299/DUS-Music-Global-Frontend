import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SiteDataProvider } from './context/SiteDataContext';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import ReleasesPage from './pages/ReleasesPage';
import ShortsPage from './pages/ShortsPage';
import ArtistsPage from './pages/ArtistsPage';
import ArtistProfilePage from './pages/ArtistProfilePage';
import BhaktiSagarPage from './pages/BhaktiSagarPage';
import VideosPage from './pages/VideosPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import DistributionPage from './pages/DistributionPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

import AdminLoginPage from './admin/AdminLoginPage';
import AdminDashboardPage from './admin/AdminDashboardPage';
import AdminArtistsPage from './admin/AdminArtistsPage';
import AdminCatalogPage from './admin/AdminCatalogPage';
import AdminShortsVideosPage from './admin/AdminShortsVideosPage';
import AdminServicesPage from './admin/AdminServicesPage';
import AdminSubmissionsPage from './admin/AdminSubmissionsPage';
import AdminMediaPage from './admin/AdminMediaPage';
import AdminSeoPage from './admin/AdminSeoPage';
import AdminBhajansPage from './admin/AdminBhajansPage';

export default function App() {
  return (
    <AuthProvider>
      <SiteDataProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Website */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/releases" element={<ReleasesPage />} />
              <Route path="/shorts" element={<ShortsPage />} />
              <Route path="/artists" element={<ArtistsPage />} />
              <Route path="/artists/:slug" element={<ArtistProfilePage />} />
              <Route path="/bhakti-sagar" element={<BhaktiSagarPage />} />
              <Route path="/videos" element={<VideosPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/distribute" element={<DistributionPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Admin Login */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Admin Dashboard */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={['admin', 'editor']}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboardPage />} />
              <Route path="artists" element={<AdminArtistsPage />} />
              <Route path="catalog" element={<AdminCatalogPage />} />
              <Route path="media-videos" element={<AdminShortsVideosPage />} />
              <Route path="services" element={<AdminServicesPage />} />
              <Route path="submissions" element={<AdminSubmissionsPage />} />
              <Route path="media" element={<AdminMediaPage />} />
              <Route path="bhakti-sagar" element={<AdminBhajansPage />} />
              <Route path="seo" element={<AdminSeoPage />} />
            </Route>

            {/* Custom 404 */}
            <Route element={<MainLayout />}>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SiteDataProvider>
    </AuthProvider>
  );
}
