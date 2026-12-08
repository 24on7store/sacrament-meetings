import { ImageResponse } from 'next/og';

//export const runtime = 'edge';
export const alt = 'Oakridge Ward Sacrament Meeting Planner';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          padding: '60px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 32, letterSpacing: 4, textTransform: 'uppercase', opacity: 0.85 }}>
          Oakridge Ward
        </div>
        <div style={{ fontSize: 68, fontWeight: 700, marginTop: 16 }}>
          Sacrament Meeting Planner
        </div>
        <div style={{ fontSize: 30, marginTop: 24, opacity: 0.9, maxWidth: 850 }}>
          Sunday Agendas, Hymns, Ward Business & Speaker Assignments
        </div>
      </div>
    ),
    { ...size }
  );
}
