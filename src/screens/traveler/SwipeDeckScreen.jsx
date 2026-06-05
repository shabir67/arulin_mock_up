import { useState, useRef, useCallback } from 'react';
import { Bell, Coins } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import { destinations } from '../../data/dummyData';

function Confetti({ show }) {
  if (!show) return null;
  const colors = ['#F59E0B', '#0D9488', '#E85D30', '#16A34A', '#3b82f6', '#ec4899'];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {[...Array(40)].map((_, i) => (
        <div key={i} className="confetti-particle" style={{
          left: `${Math.random() * 100}%`,
          top: '-10px',
          background: colors[Math.floor(Math.random() * colors.length)],
          animationDelay: `${Math.random() * 0.8}s`,
          animationDuration: `${1 + Math.random() * 1}s`,
          transform: `rotate(${Math.random() * 360}deg)`,
          borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          width: 6 + Math.random() * 6,
          height: 6 + Math.random() * 6,
        }} />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="rounded-3xl px-6 py-5 text-center" style={{
          background: '#fff',
          boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
          animation: 'scaleIn 0.3s ease-out',
        }}>
          <p style={{ fontSize: 40 }}>🔥</p>
          <p className="text-lg font-bold mt-1" style={{ color: '#1C1917' }}>Streak aman!</p>
          <p className="text-sm" style={{ color: '#78716C' }}>Kamu sudah swipe 5 hari berturut-turut</p>
          <div className="mt-3 px-4 py-2 rounded-full inline-flex items-center gap-1" style={{ background: 'rgba(245,158,11,0.12)' }}>
            <span style={{ fontSize: 20 }}>🪙</span>
            <span className="font-bold text-lg" style={{ color: '#F59E0B' }}>+10 Koin</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FloatingKoin({ show }) {
  if (!show) return null;
  return (
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 pointer-events-none z-40" style={{ animation: 'floatUp 1s ease-out forwards' }}>
      <div className="flex items-center gap-1 px-3 py-1.5 rounded-full font-bold" style={{ background: '#F59E0B', color: '#fff', fontSize: 14, boxShadow: '0 4px 16px rgba(245,158,11,0.4)' }}>
        🪙 +10 Koin
      </div>
    </div>
  );
}

const DECK = destinations.slice(0, 5).map((d, i) => i === 0 ? { ...d, crowd: 'high' } : d);

export default function SwipeDeckScreen({ onNavigate }) {
  const [cards, setCards] = useState(DECK);
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [showConfetti, setShowConfetti] = useState(false);
  const [showKoin, setShowKoin] = useState(false);
  const [swiped, setSwiped] = useState(0);
  const cardRef = useRef(null);

  const getStamp = () => {
    if (Math.abs(offset.x) > Math.abs(offset.y)) {
      if (offset.x > 40) return { icon: '♥', color: 'rgba(22,163,74,0.85)', label: 'Menarik!' };
      if (offset.x < -40) return { icon: '✕', color: 'rgba(232,93,48,0.85)', label: 'Nope' };
    } else {
      if (offset.y < -40) return { icon: '★', color: 'rgba(59,130,246,0.85)', label: 'Wajib!' };
      if (offset.y > 40) return { icon: '✓', color: 'rgba(245,158,11,0.85)', label: 'Pernah' };
    }
    return null;
  };

  const stamp = getStamp();

  const onPointerDown = (e) => {
    setDragging(true);
    setStartPos({ x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = useCallback((e) => {
    if (!dragging) return;
    setOffset({ x: e.clientX - startPos.x, y: e.clientY - startPos.y });
  }, [dragging, startPos]);

  const onPointerUp = useCallback(() => {
    if (!dragging) return;
    setDragging(false);
    const threshold = 100;
    if (Math.abs(offset.x) > threshold || Math.abs(offset.y) > threshold) {
      flyOff();
    } else {
      setOffset({ x: 0, y: 0 });
    }
  }, [dragging, offset]);

  const flyOff = () => {
    const next = cards.slice(1);
    const newSwiped = swiped + 1;
    setSwiped(newSwiped);
    setShowKoin(true);
    setTimeout(() => setShowKoin(false), 1000);
    setTimeout(() => {
      setCards(next.length ? next : DECK);
      setOffset({ x: 0, y: 0 });
      if (newSwiped >= 5) {
        setShowConfetti(true);
        setSwiped(0);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }, 200);
  };

  const rotation = (offset.x / 300) * 15;
  const card = cards[0];

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col" style={{ background: '#FAFAF5' }}>
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xl animate-wiggle">🔥</span>
            <span className="font-bold tabular" style={{ color: '#F59E0B', fontSize: 15 }}>12</span>
          </div>
          <span className="font-bold text-base" style={{ color: '#1C1917' }}>Arulin</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full" style={{ background: 'rgba(245,158,11,0.1)' }}>
              <span style={{ fontSize: 14 }}>🪙</span>
              <span className="font-bold tabular text-sm" style={{ color: '#F59E0B' }}>1.250</span>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ background: 'linear-gradient(135deg,#0D9488,#0891b2)' }}>
              R
            </div>
          </div>
        </div>

        {/* Card area */}
        <div className="relative flex-1 mx-4" style={{ userSelect: 'none' }}>
          {/* Stack cards behind */}
          {cards.slice(1, 3).reverse().map((d, i) => (
            <div key={d.id} className="absolute" style={{
              inset: 0,
              transform: `scale(${0.92 + i * 0.04}) translateY(${(1 - i) * -8}px)`,
              transformOrigin: 'bottom center',
              borderRadius: 24,
              overflow: 'hidden',
              zIndex: i,
              background: d.gradient,
              opacity: 0.5 + i * 0.25,
            }} />
          ))}

          {/* Front card */}
          {card && (
            <div
              ref={cardRef}
              className="swipe-card"
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg)`,
                transition: dragging ? 'none' : 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                background: card.gradient,
                zIndex: 10,
              }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
            >
              {/* Destination image (gradient) */}
              <div className="absolute inset-0" style={{ background: card.gradient }} />

              {/* Stamp overlay */}
              {stamp && (
                <div className="absolute inset-0 flex items-center justify-center" style={{
                  background: stamp.color.replace('0.85', '0.15'),
                  zIndex: 20,
                  borderRadius: 24,
                  border: `4px solid ${stamp.color}`,
                }}>
                  <div style={{
                    fontSize: 52,
                    fontWeight: 900,
                    color: stamp.color,
                    border: `4px solid ${stamp.color}`,
                    padding: '4px 20px',
                    borderRadius: 10,
                    transform: `rotate(${offset.x > 0 ? -15 : 15}deg)`,
                  }}>
                    {stamp.icon}
                  </div>
                </div>
              )}

              {/* Decorative landscape */}
              <div className="absolute" style={{
                bottom: 0, left: 0, right: 0, height: '45%',
                background: 'linear-gradient(0deg, rgba(0,0,0,0.75) 0%, transparent 100%)',
              }} />

              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-2xl font-bold text-white mb-2" style={{ letterSpacing: '-0.3px', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                  {card.name}
                </h3>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', backdropFilter: 'blur(4px)' }}>
                    📍 {card.location}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: '#0D9488', color: '#fff' }}>
                    {card.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', backdropFilter: 'blur(4px)' }}>
                    {card.distance}
                  </span>
                  {card.crowd === 'high' && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{ background: '#E85D30', color: '#fff' }}>
                      ⚠️ Padat hari ini
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Progress */}
          <div className="absolute -bottom-8 left-0 right-0 flex items-center justify-center gap-1.5">
            {DECK.map((_, i) => (
              <div key={i} className="rounded-full" style={{
                width: i === swiped % 5 ? 16 : 6,
                height: 6,
                background: i < swiped % 5 ? '#0D9488' : i === swiped % 5 ? '#0D9488' : '#d6d3d1',
                transition: 'all 0.3s',
              }} />
            ))}
          </div>
        </div>

        {/* Hint bar */}
        <div className="flex items-center justify-around px-4 pt-12 pb-3">
          {[
            { dir: '←', icon: '✕', color: '#E85D30', label: 'Skip' },
            { dir: '♥', icon: '♥', color: '#16A34A', label: 'Suka' },
            { dir: '★', icon: '★', color: '#3b82f6', label: 'Wajib' },
            { dir: '✓', icon: '✓', color: '#F59E0B', label: 'Pernah' },
          ].map(({ icon, color, label }) => (
            <div key={label} className="flex flex-col items-center gap-0.5" onClick={flyOff} style={{ cursor: 'pointer' }}>
              <div className="w-11 h-11 rounded-full flex items-center justify-center text-lg" style={{
                background: `${color}15`, border: `1.5px solid ${color}30`
              }}>
                <span style={{ color, fontSize: 18 }}>{icon}</span>
              </div>
              <span style={{ fontSize: 10, color: '#78716C', fontWeight: 600 }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Float up koin */}
        <FloatingKoin show={showKoin} />
        {/* Confetti */}
        <Confetti show={showConfetti} />
      </div>
    </PhoneFrame>
  );
}
