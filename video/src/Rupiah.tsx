import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const BG = '#07131F';
const INK = '#F2F6FA';
const MUTED = '#8FA3B8';
const GREEN = '#2EE59D';
const RED = '#FF5C6C';
const GOLD = '#F5C451';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.65, 0, 0.35, 1);
const fontFace = `@font-face{font-family:'RKSans';src:url('${staticFile('Montserrat.ttf')}') format('truetype');font-weight:100 900;}`;
const fmt = (n: number) => Math.round(n).toLocaleString('id-ID');

// enter/exit wrapper for each scene
const Scene: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, 12], [0, 1], {...clamp, easing: ease});
  const outP = interpolate(f, [dur - 10, dur], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{opacity: inP * (1 - outP), transform: `translateY(${(1 - inP) * 60 - outP * 60}px)`}}>
      {children}
    </AbsoluteFill>
  );
};

const Pop: React.FC<{delay: number; children: React.ReactNode; style?: React.CSSProperties}> = ({delay, children, style}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {damping: 13, stiffness: 150}});
  return <div style={{opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 40}px) scale(${0.9 + 0.1 * s})`, ...style}}>{children}</div>;
};

const Arrow: React.FC<{up: boolean; color: string; size: number; p: number}> = ({up, color, size, p}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{transform: `rotate(${up ? 0 : 180}deg)`}}>
    <path d="M50 8 L88 52 L64 52 L64 92 L36 92 L36 52 L12 52 Z" fill={color} opacity={p} transform={`translate(0 ${(1 - p) * 30})`} />
  </svg>
);

const Center: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '0 90px', textAlign: 'center', flexDirection: 'column'}}>{children}</AbsoluteFill>
);

// S1 Hook (0-4s)
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame: f - 4, fps, config: {damping: 10, stiffness: 120}});
  return (
    <Center>
      <Pop delay={0}><div style={{fontSize: 40, fontWeight: 600, color: MUTED, letterSpacing: '0.12em'}}>JUMAT, 4 DESEMBER 2026</div></Pop>
      <div style={{marginTop: 40, transform: `translateY(${Math.sin(f / 8) * 6}px)`}}><Arrow up color={GREEN} size={260} p={a} /></div>
      <Pop delay={10}><div style={{fontSize: 170, fontWeight: 900, lineHeight: 0.95, marginTop: 30}}>RUPIAH</div></Pop>
      <Pop delay={16}><div style={{fontSize: 170, fontWeight: 900, lineHeight: 0.95, color: GREEN}}>NAIK!</div></Pop>
      <Pop delay={34}><div style={{fontSize: 46, fontWeight: 500, color: MUTED, marginTop: 50}}>…tapi tunggu dulu 👀</div></Pop>
    </Center>
  );
};

// S2 Counter (4-10s)
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [24, 84], [18433, 18420], {...clamp, easing: Easing.out(Easing.cubic)});
  const done = f > 86;
  return (
    <Center>
      <Pop delay={0}><div style={{fontSize: 48, fontWeight: 600, color: MUTED}}>Harga 1 dolar AS hari ini</div></Pop>
      <Pop delay={6} style={{marginTop: 40}}>
        <div style={{fontSize: 150, fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: done ? GREEN : INK}}>Rp{fmt(v)}</div>
      </Pop>
      <Pop delay={12}><div style={{fontSize: 44, color: MUTED, marginTop: 10}}>sebelumnya <s>Rp18.433</s></div></Pop>
      <Pop delay={88} style={{marginTop: 70}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 20, background: 'rgba(46,229,157,0.14)', border: `3px solid ${GREEN}`, borderRadius: 999, padding: '22px 46px'}}>
          <span style={{fontSize: 60, fontWeight: 800, color: GREEN}}>▲ 13 poin · 0,07%</span>
        </div>
      </Pop>
      <Pop delay={100}><div style={{fontSize: 40, color: MUTED, marginTop: 50, lineHeight: 1.4}}>Dolar makin murah = <b style={{color: INK}}>rupiah menguat</b></div></Pop>
    </Center>
  );
};

// S3 Why (10-15s)
const S3: React.FC = () => (
  <Center>
    <Pop delay={0}><div style={{fontSize: 96, fontWeight: 900}}>Kenapa naik?</div></Pop>
    <Pop delay={14} style={{marginTop: 70, width: '100%'}}>
      <div style={{background: 'rgba(255,255,255,0.06)', border: '2px solid rgba(255,255,255,0.14)', borderRadius: 36, padding: '60px 50px'}}>
        <div style={{fontSize: 120}}>🏦</div>
        <div style={{fontSize: 64, fontWeight: 800, marginTop: 20, lineHeight: 1.2}}>Bank Indonesia <span style={{color: GOLD}}>turun tangan</span></div>
        <div style={{fontSize: 42, color: MUTED, marginTop: 30, lineHeight: 1.4}}>Intervensi di pasar spot & NDF untuk meredam tekanan</div>
      </div>
    </Pop>
  </Center>
);

// S4 Chart (15-23s)
const data: [string, number][] = [
  ['23/11', 18223], ['24/11', 18204], ['25/11', 18303], ['26/11', 18390], ['27/11', 18375],
  ['30/11', 18392], ['1/12', 18392], ['2/12', 18403], ['3/12', 18431], ['4/12', 18417],
];
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const W = 900, H = 640, pad = 40;
  const lo = 18180, hi = 18460;
  const x = (i: number) => pad + (i * (W - 2 * pad)) / (data.length - 1);
  const y = (v: number) => pad + ((hi - v) * (H - 2 * pad)) / (hi - lo);
  const d = data.map(([, v], i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ');
  const draw = interpolate(f, [16, 120], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const shown = draw * (data.length - 1);
  const area = `${d} L${x(data.length - 1)} ${H - pad} L${x(0)} ${H - pad} Z`;
  const peak = 8, last = 9;
  const pk = interpolate(f, [112, 124], [0, 1], clamp);
  const ls = interpolate(f, [128, 140], [0, 1], clamp);
  return (
    <Center>
      <Pop delay={0}><div style={{fontSize: 72, fontWeight: 900, lineHeight: 1.1}}>2 pekan terakhir</div></Pop>
      <Pop delay={4}><div style={{fontSize: 36, color: MUTED, marginTop: 14}}>Kurs JISDOR BI · rupiah per 1 dolar AS</div></Pop>
      <div style={{marginTop: 50, position: 'relative'}}>
        <svg width={W} height={H} style={{overflow: 'visible'}}>
          <defs>
            <linearGradient id="ar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={RED} stopOpacity={0.35} />
              <stop offset="1" stopColor={RED} stopOpacity={0} />
            </linearGradient>
            <clipPath id="reveal"><rect x={0} y={-50} width={pad + draw * (W - 2 * pad) + 2} height={H + 100} /></clipPath>
          </defs>
          {[18200, 18300, 18400].map((g) => (
            <g key={g}>
              <line x1={pad} x2={W - pad} y1={y(g)} y2={y(g)} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
              <text x={pad - 12} y={y(g) + 9} fill={MUTED} fontSize={26} textAnchor="end" fontFamily="RKSans">{fmt(g)}</text>
            </g>
          ))}
          <g clipPath="url(#reveal)">
            <path d={area} fill="url(#ar)" />
            <path d={d} fill="none" stroke={RED} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
          </g>
          {data.map(([lab, v], i) => (
            <g key={i} opacity={shown >= i ? 1 : 0}>
              <circle cx={x(i)} cy={y(v)} r={i === last ? 16 : i === peak ? 14 : 7} fill={i === last ? GREEN : RED} stroke={BG} strokeWidth={4} />
              {(i === 0 || i === 4 || i === last) && (
                <text x={x(i)} y={H - pad + 50} fill={MUTED} fontSize={28} textAnchor="middle" fontFamily="RKSans">{lab}</text>
              )}
            </g>
          ))}
          <g opacity={pk} transform={`translate(${x(peak) - 250} ${y(18431) - 120})`}>
            <rect width={250} height={86} rx={18} fill={RED} />
            <text x={125} y={36} fill="#fff" fontSize={26} fontWeight={700} textAnchor="middle" fontFamily="RKSans">3/12 terlemah</text>
            <text x={125} y={70} fill="#fff" fontSize={30} fontWeight={800} textAnchor="middle" fontFamily="RKSans">Rp18.431</text>
          </g>
          <g opacity={ls} transform={`translate(${x(last) - 220} ${y(18417) + 40})`}>
            <rect width={240} height={86} rx={18} fill={GREEN} />
            <text x={120} y={36} fill={BG} fontSize={26} fontWeight={700} textAnchor="middle" fontFamily="RKSans">4/12 membaik</text>
            <text x={120} y={70} fill={BG} fontSize={30} fontWeight={800} textAnchor="middle" fontFamily="RKSans">Rp18.417</text>
          </g>
        </svg>
      </div>
      <Pop delay={150}><div style={{fontSize: 38, color: MUTED, marginTop: 70}}>Garis naik = rupiah <b style={{color: RED}}>melemah</b></div></Pop>
    </Center>
  );
};

// S5 Reality check (23-28s)
const S5: React.FC = () => (
  <Center>
    <Pop delay={0}><div style={{fontSize: 100, fontWeight: 900}}>Tapi…</div></Pop>
    <Pop delay={10} style={{marginTop: 60, width: '100%'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 34, background: 'rgba(255,92,108,0.12)', border: `3px solid ${RED}`, borderRadius: 32, padding: '40px 44px', textAlign: 'left'}}>
        <div style={{fontSize: 90, color: RED, fontWeight: 900}}>▼</div>
        <div><div style={{fontSize: 58, fontWeight: 800}}>Sepekan masih</div><div style={{fontSize: 58, fontWeight: 800, color: RED}}>melemah 0,49%</div></div>
      </div>
    </Pop>
    <Pop delay={34} style={{marginTop: 40, width: '100%'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 34, background: 'rgba(245,196,81,0.1)', border: `3px solid ${GOLD}`, borderRadius: 32, padding: '40px 44px', textAlign: 'left'}}>
        <div style={{fontSize: 80}}>🇺🇸</div>
        <div><div style={{fontSize: 50, fontWeight: 800}}>Pasar menunggu</div><div style={{fontSize: 50, fontWeight: 800, color: GOLD}}>The Fed, 8–9 Des</div></div>
      </div>
    </Pop>
  </Center>
);

// S6 End (28-30s)
const S6: React.FC = () => (
  <Center>
    <Pop delay={0}><div style={{fontSize: 92, fontWeight: 900, lineHeight: 1.1}}>Naik tipis,<br /><span style={{color: GOLD}}>belum aman.</span></div></Pop>
    <Pop delay={12}><div style={{fontSize: 44, color: MUTED, marginTop: 40}}>Pantau terus kursnya 📊</div></Pop>
  </Center>
);

const SCENES: [React.FC, number][] = [[S1, 120], [S2, 180], [S3, 150], [S4, 240], [S5, 150], [S6, 60]];

export const Rupiah: React.FC = () => {
  const f = useCurrentFrame();
  let start = 0;
  const starts = SCENES.map(([, d]) => { const s = start; start += d; return s; });
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, #12304A 0%, ${BG} 60%)`, color: INK, fontFamily: 'RKSans'}}>
      <style>{fontFace}</style>
      {/* subtle moving grid */}
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.035) 2px, transparent 2px)', backgroundSize: '90px 90px', backgroundPosition: `0 ${f * 0.6}px`}} />
      {SCENES.map(([C, d], i) => (
        <Sequence key={i} from={starts[i]} durationInFrames={d}><Scene dur={i === SCENES.length - 1 ? d + 20 : d}><C /></Scene></Sequence>
      ))}
      {/* source line */}
      <div style={{position: 'absolute', bottom: 70, width: '100%', textAlign: 'center', fontSize: 26, color: 'rgba(143,163,184,0.8)'}}>Sumber: Bloomberg, JISDOR Bank Indonesia · 4 Des 2026</div>
      {/* SFX */}
      <Audio src={staticFile('whoosh.wav')} volume={0.6} />
      <Sequence from={6}><Audio src={staticFile('impact.wav')} volume={0.8} /></Sequence>
      <Sequence from={16}><Audio src={staticFile('pop.wav')} volume={0.6} /></Sequence>
      {starts.slice(1).map((s, i) => <Sequence key={'w' + i} from={s - 6}><Audio src={staticFile('whoosh.wav')} volume={0.45} /></Sequence>)}
      {Array.from({length: 13}).map((_, i) => <Sequence key={'t' + i} from={120 + 24 + Math.round(60 * (1 - Math.pow(1 - (i + 1) / 13, 1 / 3)))}><Audio src={staticFile('tick.wav')} volume={0.5} /></Sequence>)}
      <Sequence from={120 + 88}><Audio src={staticFile('chime.wav')} volume={0.55} /></Sequence>
      <Sequence from={300 + 14}><Audio src={staticFile('pop.wav')} volume={0.6} /></Sequence>
      <Sequence from={450 + 112}><Audio src={staticFile('pop.wav')} volume={0.5} /></Sequence>
      <Sequence from={450 + 128}><Audio src={staticFile('shimmer.wav')} volume={0.5} /></Sequence>
      <Sequence from={690 + 10}><Audio src={staticFile('down.wav')} volume={0.6} /></Sequence>
      <Sequence from={690 + 34}><Audio src={staticFile('pop.wav')} volume={0.5} /></Sequence>
      <Sequence from={840}><Audio src={staticFile('impact.wav')} volume={0.6} /></Sequence>
    </AbsoluteFill>
  );
};
