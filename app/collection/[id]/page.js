// Legacy route /collection/[id] — permanently redirects (308) to /category/[id]
// or /show/[id] so Google transfers link equity cleanly and drops legacy URLs.

import { permanentRedirect, notFound } from 'next/navigation';
import { getAllShows, getAllCategories } from '../../../lib/data';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../../lib/firebase';

export const metadata = {
  robots: { index: false, follow: true },
};

async function legacyLookup(id) {
  try {
    const snap = await getDocs(collection(db, 'collections_v2'));
    for (const d of snap.docs) {
      if (d.id === id) return { id: d.id, ...d.data() };
    }
  } catch {
    // ignore — may not exist or be accessible
  }
  return null;
}

export default async function CollectionRedirect({ params }) {
  const { id } = await params;

  const [categories, shows] = await Promise.all([getAllCategories(), getAllShows()]);

  if (categories[id]) permanentRedirect(`/category/${id}`);
  if (shows[id]) permanentRedirect(`/show/${id}`);

  const legacy = await legacyLookup(id);
  if (legacy) {
    if (legacy.type === 'collection') permanentRedirect(`/category/${id}`);
    if (legacy.type === 'single' && legacy.linkedShowId) {
      permanentRedirect(`/show/${legacy.linkedShowId}`);
    }
  }

  notFound();
}
