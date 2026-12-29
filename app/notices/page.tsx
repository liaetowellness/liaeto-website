import type { Metadata } from 'next';
import { WellnessShell } from '@/components/wellness-interactive';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: '공지게시판 | 리애토 웰니스 센터', description: '리애토 웰니스 센터의 첫 방문, 프로그램, 기관 출강 안내를 확인하세요.', alternates: { canonical: 'https://liaeto-website.vercel.app/notices' } };
type Notice = { slug: string; title: string; body: string };
async function readNotices(): Promise<Notice[] | null> {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  try {
    const r = await fetch(new URL('/rest/v1/liaeto_notices?select=slug,title,body&is_published=eq.true&order=created_at.desc,slug.asc', url), { headers: { apikey: key }, cache: 'no-store' });
    if (!r.ok) return null;
    const rows: Notice[] = await r.json(); return rows;
  } catch { return null; }
}
export default async function NoticeBoard() {
  const notices = await readNotices();
  return <WellnessShell path="/notices"><section className="w-section w-container" style={{maxWidth:880,paddingTop:48,paddingBottom:64}}>
    <div className="w-section-heading"><span className="w-eyebrow">LIAETO WELLNESS CENTER</span><h1 style={{fontSize:'clamp(2rem, 5vw, 3.25rem)',margin:'8px 0'}}>공지게시판</h1><p>첫 방문과 수업, 기관·단체 출강에 필요한 안내를 모았습니다.</p></div>
    {notices === null ? <p>공지를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.</p> : notices.length === 0 ? <p>아직 공개된 공지가 없습니다.</p> : notices.map(n => <article key={n.slug} id={n.slug} style={{borderTop:'1px solid #d9d6c9',padding:'18px 0'}}><h2 style={{fontSize:'1.25rem',margin:'0 0 8px'}}>{n.title}</h2><p style={{whiteSpace:'pre-line',lineHeight:1.75,margin:0}}>{n.body}</p></article>)}
    <a className="w-link" href="/programs">프로그램 안내 보기</a>
  </section></WellnessShell>;
}
