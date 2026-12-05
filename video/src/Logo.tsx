import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const INK = '#EAFFF6';
const MINT = '#7FF0C4';
const LEAF = '#5EDC8A';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.65, 0, 0.35, 1);
const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});

const fontFace = `@font-face{font-family:'RKSans';src:url('${staticFile('Montserrat.ttf')}') format('truetype');font-weight:100 900;}`;

// Body panes: 4 columns x 2 rows, plus 2 roof panes
const cols = [60, 130, 200, 270, 340];
const rows = [150, 230, 310];
const bodyPanes: {x: number; y: number; w: number; h: number}[] = [];
for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++)
  bodyPanes.push({x: cols[c], y: rows[r], w: cols[c + 1] - cols[c], h: rows[r + 1] - rows[r]});

type State = {
  roof: number; walls: number; mull: number;
  pane: (i: number) => number; // 0..1 opacity
  sprout: number; sweep: number; // sweep 0..1 position, <0 hidden
  letter: (i: number) => number; // 0..1 per letter of RUMAH
  kaca: number; bar: number; glow: number;
  scale: number; opacity: number;
};

const Sprout: React.FC<{x: number; s: number; size: number}> = ({x, s, size}) => (
  <g transform={`translate(${x},310) scale(${size}) scale(1,${s})`} opacity={s > 0 ? 1 : 0}>
    <path d="M0 0 C0 -20 0 -34 0 -46" stroke={LEAF} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M0 -30 C-22 -34 -30 -50 -28 -62 C-12 -58 -2 -46 0 -30Z" fill={LEAF} opacity={0.9} transform={`scale(${s})`} />
    <path d="M0 -40 C18 -46 28 -62 26 -74 C10 -70 0 -58 0 -40Z" fill={LEAF} transform={`scale(${s})`} />
  </g>
);

const Mark: React.FC<{st: State; size: number}> = ({st, size}) => {
  const line = (p: number) => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p, opacity: p > 0 ? 1 : 0});
  const sw = interpolate(st.sweep, [0, 1], [-260, 660]);
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 400 340" style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#BFFBEA" stopOpacity={0.5} />
          <stop offset="0.55" stopColor="#8FD9F0" stopOpacity={0.16} />
          <stop offset="1" stopColor="#7FF0C4" stopOpacity={0.28} />
        </linearGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity={0} />
          <stop offset="0.5" stopColor="#fff" stopOpacity={0.85} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
        <clipPath id="house">
          <polygon points="30,150 200,30 370,150" />
          <rect x={60} y={150} width={280} height={160} />
        </clipPath>
      </defs>
      {/* glass panes */}
      <polygon points="30,150 200,30 200,150" fill="url(#glass)" opacity={st.pane(0)} />
      <polygon points="200,30 370,150 200,150" fill="url(#glass)" opacity={st.pane(1)} />
      {bodyPanes.map((p, i) => (
        <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} fill="url(#glass)" opacity={st.pane(i + 2)} />
      ))}
      <Sprout x={165} s={st.sprout} size={1} />
      <Sprout x={235} s={Math.max(0, st.sprout * 1.15 - 0.15)} size={0.75} />
      {/* light sweep */}
      <g clipPath="url(#house)">
        <rect x={sw} y={-40} width={110} height={420} fill="url(#beam)" transform={`skewX(-22)`} opacity={st.sweep > 0 && st.sweep < 1 ? 1 : 0} />
      </g>
      {/* outline */}
      <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 156 L200 28 L380 156" strokeWidth={9} {...line(st.roof)} />
        <path d="M60 150 L60 310 L340 310 L340 150" strokeWidth={7} {...line(st.walls)} />
        <path d="M200 34 L200 310" strokeWidth={4} {...line(st.mull)} />
        <path d="M60 150 L340 150" strokeWidth={4} {...line(st.mull)} />
        <path d="M130 150 L130 310 M270 150 L270 310" strokeWidth={4} {...line(st.mull)} />
        <path d="M60 230 L340 230" strokeWidth={4} {...line(st.mull)} />
        <path d="M0 310 L400 310" strokeWidth={4} opacity={st.walls * 0.5} strokeDasharray="1" strokeDashoffset={1 - st.walls} pathLength={1} />
      </g>
    </svg>
  );
};

const Scene: React.FC<{st: State}> = ({st}) => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const size = vertical ? 620 : 460;
  const fs = vertical ? 118 : 104;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #134A40 0%, #0A2621 45%, #04110E 100%)'}}>
      <style>{fontFace}</style>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% ${vertical ? 40 : 38}%, rgba(127,240,196,${0.18 * st.glow}) 0%, rgba(0,0,0,0) 38%)`}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: st.opacity, transform: `scale(${st.scale})`}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: vertical ? 70 : 46}}>
          <div style={{filter: `drop-shadow(0 0 ${24 * st.glow}px rgba(127,240,196,0.45))`}}>
            <Mark st={st} size={size} />
          </div>
          <div style={{fontFamily: 'RKSans', color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{display: 'flex', fontSize: fs, fontWeight: 800, letterSpacing: '0.06em', paddingLeft: '0.06em', lineHeight: 1}}>
              {'RUMAH'.split('').map((ch, i) => (
                <span key={i} style={{display: 'inline-block', opacity: st.letter(i), transform: `translateY(${(1 - st.letter(i)) * 50}px)`}}>{ch}</span>
              ))}
            </div>
            <div style={{fontSize: fs * 0.46, fontWeight: 300, color: MINT, letterSpacing: `${interpolate(st.kaca, [0, 1], [1.4, 0.9])}em`, paddingLeft: `${interpolate(st.kaca, [0, 1], [1.4, 0.9])}em`, marginTop: fs * 0.18, opacity: st.kaca}}>KACA</div>
            <div style={{height: 3, width: fs * 3.2 * st.bar, background: `linear-gradient(90deg, rgba(127,240,196,0), ${MINT}, rgba(127,240,196,0))`, marginTop: fs * 0.3}} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const st: State = {
    roof: ramp(f, 0, 30), walls: ramp(f, 8, 38), mull: ramp(f, 20, 46),
    pane: (i) => interpolate(f, [30 + i * 3, 42 + i * 3], [0, 1], clamp),
    sprout: spring({frame: f - 52, fps, config: {damping: 12, stiffness: 90}}),
    sweep: interpolate(f, [62, 94], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)}) || (f < 62 ? -1 : 1),
    letter: (i) => spring({frame: f - 72 - i * 3, fps, config: {damping: 14, stiffness: 140}}),
    kaca: ramp(f, 86, 112), bar: ramp(f, 96, 120),
    glow: ramp(f, 60, 100) * (0.85 + 0.15 * Math.sin(f / 9)),
    scale: interpolate(f, [0, 150], [0.94, 1.02], clamp),
    opacity: interpolate(f, [0, 6], [0, 1], clamp),
  };
  if (f < 62) st.sweep = -1;
  return (
    <>
      <Scene st={st} />
      <Audio src={staticFile('whoosh.wav')} volume={0.7} />
      <Sequence from={32}><Audio src={staticFile('shimmer.wav')} volume={0.6} /></Sequence>
      <Sequence from={64}><Audio src={staticFile('chime.wav')} volume={0.7} /></Sequence>
      <Sequence from={72}><Audio src={staticFile('impact.wav')} volume={0.8} /></Sequence>
    </>
  );
};

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const out = ramp(f, 62, 96); // 0 -> 1 disassemble
  const st: State = {
    roof: 1 - ramp(f, 72, 100), walls: 1 - ramp(f, 68, 96), mull: 1 - ramp(f, 62, 88),
    pane: (i) => 1 - interpolate(f, [56 + i * 2, 66 + i * 2], [0, 1], clamp),
    sprout: 1 - ramp(f, 56, 70),
    sweep: f < 10 ? -1 : f > 42 ? 1 : interpolate(f, [10, 42], [0, 1], {easing: Easing.inOut(Easing.quad)}),
    letter: (i) => 1 - ramp(f, 58 + i * 2, 70 + i * 2),
    kaca: 1 - ramp(f, 58, 72), bar: 1 - ramp(f, 54, 70),
    glow: (0.85 + 0.15 * Math.sin(f / 9)) * (1 - out),
    scale: interpolate(f, [0, 60, 110], [1.02, 1.0, 0.9], clamp),
    opacity: interpolate(f, [0, 8, 100, 114], [0, 1, 1, 0], clamp),
  };
  return (
    <>
      <Scene st={st} />
      <Sequence from={12}><Audio src={staticFile('chime.wav')} volume={0.6} /></Sequence>
      <Sequence from={56}><Audio src={staticFile('whoosh.wav')} volume={0.6} /></Sequence>
    </>
  );
};
