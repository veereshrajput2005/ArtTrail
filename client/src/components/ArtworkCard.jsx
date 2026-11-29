import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { useState } from 'react';

export default function ArtworkCard({ artwork, index = 0 }) {
  const { user } = useAuth();
  const [liked, setLiked] = useState(artwork.likes?.some((item) => String(item) === String(user?.id)) || false);
  const [saved, setSaved] = useState(false);
  const [likes, setLikes] = useState(artwork.likes?.length || 0);
  const [notice, setNotice] = useState('');
  const act = async (type, event) => {
    event.preventDefault(); event.stopPropagation();
    if (!user) { setNotice('Sign in to save or appreciate artwork.'); return; }
    try {
      const response = await api.post(`/artworks/${artwork._id}/${type}`);
      if (type === 'like') { setLiked(response.data.liked); setLikes(response.data.likes); if (response.data.liked) window.dispatchEvent(new Event('arttrail:liked')); }
      else setSaved(response.data.saved);
      setNotice(type === 'like' ? (response.data.liked ? 'Added to your appreciation list.' : 'Appreciation removed.') : (response.data.saved ? 'Saved to your studio.' : 'Removed from saved works.'));
    } catch (error) { setNotice(error.response?.data?.message || 'Could not update this artwork.'); }
  };
  return (
    <article className="art-card" style={{ '--delay': `${index * 70}ms` }}>
      <Link to={`/artwork/${artwork._id}`} className="art-image-wrap" aria-label={`View ${artwork.title}`}>
        <img src={artwork.image} alt={artwork.title} loading="lazy" />
        <span className="art-index">{String(index + 1).padStart(2, '0')}</span>
        <span className="view-art">View artwork <ArrowUpRight size={15} /></span>
      </Link>
      <div className="art-meta"><div className="art-meta-copy"><span className="eyebrow">{artwork.category || 'STUDY'} <i /> {artwork.medium || 'MIXED MEDIA'}</span><Link to={`/artwork/${artwork._id}`}><h3>{artwork.title}</h3></Link><p>by {artwork.artist?.name || 'ArtTrail artist'}</p></div>
        <div className="art-actions"><button className={liked ? 'action active' : 'action'} onClick={(e) => act('like', e)} aria-label={liked ? 'Remove appreciation' : 'Appreciate artwork'} title="Appreciate artwork"><Heart size={16} fill={liked ? 'currentColor' : 'none'} /><span>{likes}</span></button><button className={saved ? 'action active' : 'action'} onClick={(e) => act('save', e)} aria-label={saved ? 'Unsave artwork' : 'Save artwork'} title="Save artwork"><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /></button></div>
      </div>
      {notice && <p className="card-notice" role="status">{notice}</p>}
    </article>
  );
}
