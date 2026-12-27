import { getAllShows, getAllCategories, getRecommendations } from '../lib/data';
import { SITE_URL } from '../lib/seo';

export const revalidate = 3600;

export default async function sitemap() {
  const [showsData, categoriesData, recommendationsData] = await Promise.all([
    getAllShows(),
    getAllCategories(),
    getRecommendations(),
  ]);

  const currentDate = new Date().toISOString().split('T')[0];

  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/puppets', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/testimonials', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/accessibility', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: currentDate,
    changeFrequency,
    priority,
  }));

  const showRoutes = Object.values(showsData || {}).map((show) => ({
    url: `${SITE_URL}/show/${encodeURIComponent(show.id)}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: show.priority === 'featured' ? 0.95 : 0.9,
  }));

  const categoryRoutes = Object.values(categoriesData || {}).map((category) => ({
    url: `${SITE_URL}/category/${encodeURIComponent(category.id)}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const recommendationRoutes = Object.values(recommendationsData || {}).map((rec) => ({
    url: `${SITE_URL}/recommendation/${encodeURIComponent(rec.id)}`,
    lastModified: currentDate,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...showRoutes, ...recommendationRoutes];
}
