import { useEffect, useState } from 'react';
import { ArrowUpRight, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import api from '../api';
import ArtworkCard from '../components/ArtworkCard';
import ImmersiveScene from '../components/ImmersiveScene';

const categories = ['All', 'Painting', 'Digital', 'Photography', 'Illustration', 'Sculpture', 'Abstract'];
export default function Gallery() {
  const [arts, setArts] = useState([]); const [q, setQ] = useState(''); const [category, setCategory] = useState('All'); const [sort, setSort] = useState('newest'); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { let active = true; setLoading(true); setError(''); api.get('/artworks', { params: { q, category, sort } }).then((r) => { if (active) setArts(r.data || []); }).catch((e) => { if (active) { setArts([]); setError(e.response?.data?.message || 'The collection could not be loaded.'); } }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, [q, category, sort]);
  return (
    <div className="page-wrap gallery-page page-shell">
      <section className="gallery-hero"><div className="gallery-hero-copy"><span className="eyebrow"><Sparkles size={14} /> ARTTRAIL / THE OPEN COLLECTION</span><h1>Find your<br /><em>kind of</em> art.</h1><p>One campus, a thousand points of view. Browse original work by the people around you.</p><div className="gallery-hero-meta"><span><i /> CURATED BY STUDENT ARTISTS</span><span>01 — 07 / CATEGORIES</span></div></div><ImmersiveScene mood="gallery" className="gallery-scene" /></section>
      <div className="gallery-toolbar"><label className="search-box"><Search size={18} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search artwork, artist or idea..." aria-label="Search the gallery" />{q && <button type="button" onClick={() => setQ('')} aria-label="Clear search"><X size={15} /></button>}</label><label className="sort-box"><SlidersHorizontal size={15} /><span>Sort</span><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort artworks"><option value="newest">Newest first</option><option value="popular">Most appreciated</option></select></label></div>
      <div className="filter-row" aria-label="Filter by category">{categories.map((c) => <button key={c} className={category === c ? 'filter active' : 'filter'} onClick={() => setCategory(c)}>{c}</button>)}</div>
      <div className="collection-count"><span>{loading ? 'COLLECTING THE WORKS…' : `${arts.length} ${arts.length === 1 ? 'WORK' : 'WORKS'} IN VIEW`}</span><span>TAKE YOUR TIME / LOOK AROUND</span></div>
      {error && <p className="form-error">{error}</p>}
      {loading ? <div className="loading-grid">{[1, 2, 3].map((x) => <div className="skeleton" key={x} />)}</div> : arts.length ? <div className="art-grid">{arts.map((a, i) => <ArtworkCard key={a._id} artwork={a} index={i} />)}</div> : <div className="empty-state"><span>THE WALL IS STILL OPEN</span><h2>No works found.</h2><p>Try another search or category. The next discovery might be one word away.</p><button className="button button-secondary" onClick={() => { setQ(''); setCategory('All'); }}>Reset the filters <ArrowUpRight size={15} /></button></div>}
    </div>
  );
}
