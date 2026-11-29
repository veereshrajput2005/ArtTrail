import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, MoveUpRight, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Visuals';
import ArtworkCard from '../components/ArtworkCard';
import { useEffect, useState } from 'react';
import api from '../api';

const samples = [
  { _id: 'sample1', title: 'Quiet Geometry', category: 'Abstract', medium: 'Digital study', artist: { name: 'Mira Sen' }, image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1000&q=85' },
  { _id: 'sample2', title: 'A Study in Stillness', category: 'Painting', medium: 'Oil on canvas', artist: { name: 'Aarav Mehta' }, image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1000&q=85' },
  { _id: 'sample3', title: 'The Shape of Memory', category: 'Sculpture', medium: 'Mixed media', artist: { name: 'Ira Kapoor' }, image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000&q=85' },
];

export default function Home() {
  const [arts, setArts] = useState(samples);
  useEffect(() => { api.get('/artworks').then((r) => { if (r.data?.length) setArts(r.data.slice(0, 3)); }).catch(() => {}); }, []);
  return (
    <div className="home">
      <section className="hero page-shell">
        <div className="hero-topline"><span><i /> AN OPEN CANVAS FOR CAMPUS CREATIVITY</span><span>EST. FOR THE NEXT GENERATION ↗</span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={14} /> ART IS BETTER WHEN IT'S SHARED</span>
            <h1>Your campus.<br /><em>Your kind</em> <span>of art.</span></h1>
            <p className="hero-lead">A place to discover student-made art, meet the minds behind it and give your own ideas a wall of their own.</p>
            <div className="hero-actions">
              <Link to="/gallery" className="button button-primary">Explore the collection <ArrowUpRight size={17} /></Link>
              <Link to="/museum" className="button button-secondary">Take the 3D tour <MoveUpRight size={16} /></Link>
            </div>
            <Link to="/register" className="hero-share-link">Make something? Put it out there <ArrowRight size={15} /></Link>
          </div>
          <div className="hero-art-stage" aria-label="ArtTrail community artboard">
            <div className="hero-stage-tag tag-top"><span>01</span> A WALL FOR EVERY IDEA</div>
            <div className="hero-editorial-composition" aria-hidden="true">
              <div className="hero-print hero-print-back">
                <span className="hero-print-back-kicker">ARTTRAIL / FIELD NOTES</span>
                <span className="hero-print-back-word">MAKE<br />ROOM.</span>
                <span className="hero-print-back-foot">CAMPUS CREATIVITY · VOL. 01</span>
              </div>
              <div className="hero-print hero-print-front">
                <span className="hero-print-kicker">A COMMUNITY CANVAS</span>
                <div className="hero-print-art">
                  <span className="print-shape print-shape-blue" />
                  <span className="print-shape print-shape-orange" />
                  <span className="print-shape print-shape-lime" />
                  <span className="print-shape print-shape-line" />
                  <span className="hero-print-letter">A</span>
                </div>
                <span className="hero-print-caption">IDEAS LOOK BETTER OUT IN THE WORLD.</span>
              </div>
              <div className="hero-print-note">
                <span>PIN IT UP.</span>
                <span>PASS IT ON.</span>
                <b>↗</b>
              </div>
            </div>
            <div className="hero-stage-tag tag-bottom"><span className="tag-dot" /> REAL WORK / REAL STUDENTS</div>
            <div className="hero-sticker">MAKE<br />SPACE<br /><b>FOR ART.</b></div>
          </div>
        </div>
        <a href="#collection" className="scroll-cue"><ArrowDown size={14} /> SCROLL TO FIND SOMETHING</a>
      </section>

      <section className="ticker" aria-label="ArtTrail values"><div>MAKE <b>✳</b> DISCOVER <b>✳</b> APPRECIATE <b>✳</b> REPEAT <b>✳</b> MAKE <b>✳</b> DISCOVER <b>✳</b> APPRECIATE <b>✳</b> REPEAT <b>✳</b></div></section>

      <section className="collection section-pad page-shell" id="collection">
        <Reveal className="section-heading">
          <div><span className="eyebrow">01 / FRESH FROM THE WALLS</span><h2>Recently <em>seen.</em></h2><p>New ideas, different mediums and a few things you didn't know you needed to see.</p></div>
          <Link to="/gallery" className="text-link">View the full collection <ArrowUpRight size={16} /></Link>
        </Reveal>
        <div className="art-grid">{arts.map((a, i) => <ArtworkCard key={a._id} artwork={a} index={i} />)}</div>
      </section>

      <section className="museum-invite page-shell">
        <div className="museum-invite-copy"><span className="eyebrow">02 / NOT YOUR USUAL GALLERY VISIT</span><h2>Walk around.<br /><em>Look closer.</em></h2><p>Step inside the ArtTrail museum. Explore the walls, find your favourite piece and meet the artist behind it.</p><Link to="/museum" className="button button-dark">Enter the 3D museum <ArrowUpRight size={16} /></Link><div className="invite-footnote"><BadgeCheck size={15} /> Only approved student work makes it to the public walls.</div></div>
        <div className="museum-invite-visual"><div className="invite-arch"><div className="invite-frame frame-a"><img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80" alt="Abstract artwork on display" /></div><div className="invite-frame frame-b"><img src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&q=80" alt="Colourful artwork on display" /></div><div className="invite-pedestal" /><div className="invite-orbit" /></div><span className="invite-caption">A DIFFERENT KIND OF WALKTHROUGH / 360°</span></div>
      </section>

      <section className="manifesto section-pad page-shell" id="about"><span className="eyebrow">03 / WHY ARTTRAIL EXISTS</span><Reveal><h2>Not a feed.<br /><em>A place to</em><br />belong.</h2></Reveal><div className="manifesto-bottom"><p>Creativity doesn't always happen in a studio. Sometimes it's in a notebook between lectures, a camera roll after class or an idea that finally gets finished. ArtTrail gives those ideas a place to live.</p><Link to="/register" className="round-link">Find your place <ArrowUpRight size={18} /></Link></div><div className="manifesto-scribble" aria-hidden="true">ART!</div></section>

      <section className="steps section-pad page-shell"><Reveal className="section-heading"><div><span className="eyebrow">04 / THE GOOD PART</span><h2>Three ways to <em>get into it.</em></h2></div></Reveal><div className="steps-grid"><article><span>01</span><div className="step-icon step-blue"><Sparkles /></div><h3>Find your next favourite.</h3><p>Browse student-made work across painting, digital art, photography, illustration and more.</p><Link to="/gallery">Start discovering <ArrowUpRight size={14} /></Link></article><article><span>02</span><div className="step-icon step-orange"><BadgeCheck /></div><h3>Give good art some love.</h3><p>Appreciate, save and rate the work that makes you pause for a second look.</p><Link to="/gallery">Meet the artists <ArrowUpRight size={14} /></Link></article><article><span>03</span><div className="step-icon step-lime"><ArrowUpRight /></div><h3>Put your work out there.</h3><p>Build your own little corner, submit new work and grow your creative portfolio.</p><Link to="/register">Join the community <ArrowUpRight size={14} /></Link></article></div></section>

      <section className="closing page-shell"><div><span className="eyebrow">YOUR WALL IS WAITING</span><h2>Got something<br /><em>to show us?</em></h2><p>Bring the unfinished sketch, the final piece, the weird experiment. It all belongs here.</p><Link to="/register" className="button button-light">Make your artist profile <ArrowUpRight size={16} /></Link></div><div className="closing-orbit"><div className="closing-disc">A<span>T</span></div><i /><b>ART<br />LIVES<br />HERE.</b></div></section>
    </div>
  );
}
