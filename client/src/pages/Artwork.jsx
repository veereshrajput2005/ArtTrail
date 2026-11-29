import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, ArrowUpRight, Bookmark, Heart, Star, Sparkles } from 'lucide-react';

export default function Artwork() {
  const { id } = useParams(); const { user } = useAuth(); const [art, setArt] = useState(null); const [rating, setRating] = useState(0); const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { let active = true; api.get(`/artworks/${id}`).then((r) => { if (active) setArt(r.data); }).catch(() => { if (active) setArt(false); }); return () => { active = false; }; }, [id]);
  const act = async (type) => { if (!user) { setMessage('Sign in to interact with artwork.'); return; } setBusy(true); try { if (type === 'rate') { const r = await api.post(`/artworks/${id}/rate`, { value: rating }); setMessage(`Your rating is saved. Community average: ${r.data.average.toFixed(1)} / 5`); } else { const r = await api.post(`/artworks/${id}/${type}`); setMessage(type === 'like' ? (r.data.liked ? 'Added to your appreciation list.' : 'Appreciation removed.') : (r.data.saved ? 'Saved to your collection.' : 'Removed from saved works.')); } } catch (e) { setMessage(e.response?.data?.message || 'That action could not be completed.'); } finally { setBusy(false); } };
  if (art === null) return <div className="page-wrap route-loading">Loading this piece…</div>;
  if (!art) return <div className="page-wrap empty-state"><h2>Artwork not found.</h2><Link to="/gallery" className="text-link">Back to the collection <ArrowUpRight size={15} /></Link></div>;
  const average = art.ratings?.length ? (art.ratings.reduce((sum, item) => sum + item.value, 0) / art.ratings.length).toFixed(1) : '—';
  return (
    <div className="page-wrap detail-page page-shell"><Link to="/gallery" className="back-link"><ArrowLeft size={15} /> Back to the collection</Link>
      <div className="detail-layout"><div className="detail-image"><img src={art.image} alt={art.title} /><span>ARTTRAIL / COLLECTION PIECE <i /> {art.category}</span></div>
        <div className="detail-copy"><span className="eyebrow"><Sparkles size={13} /> {art.category} · {art.medium}</span><h1>{art.title}</h1><p className="artist-line">A work by <strong>{art.artist?.name || 'ArtTrail artist'}</strong></p><p className="detail-description">{art.description}</p>
          <div className="detail-stats"><div><strong>{art.likes?.length || 0}</strong><span>APPRECIATIONS</span></div><div><strong>{average}</strong><span>COMMUNITY RATING</span></div><div><strong>{art.year || '—'}</strong><span>YEAR</span></div></div>
          <div className="detail-actions"><button className="button button-primary" disabled={busy} onClick={() => act('like')}><Heart size={16} /> Appreciate this work</button><button className="button button-secondary" disabled={busy} onClick={() => act('save')}><Bookmark size={16} /> Save piece</button></div>
          <div className="rate-box"><span className="eyebrow">LEAVE YOUR IMPRESSION</span><div className="stars">{[1, 2, 3, 4, 5].map((n) => <button key={n} onClick={() => setRating(n)} aria-label={`Rate ${n} stars`} aria-pressed={rating >= n}><Star fill={rating >= n ? 'currentColor' : 'none'} /></button>)}<button className="rate-submit" disabled={!rating || busy} onClick={() => act('rate')}>Send rating <ArrowUpRight size={14} /></button></div></div>
          {message && <p className="inline-message" role="status">{message}</p>}
          <div className="artist-card"><div className="artist-avatar">{art.artist?.name?.[0] || 'A'}</div><div><span className="eyebrow">THE ARTIST</span><strong>{art.artist?.name || 'ArtTrail artist'}</strong><span>Part of the ArtTrail creative community</span></div><ArrowUpRight size={17} /></div>
        </div>
      </div>
    </div>
  );
}
