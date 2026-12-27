import type { Metadata } from 'next';
import Link from 'next/link';
import { nameOf, projects, slugOf } from '@/lib/data';
import { CaseBody, NextInner } from '@/components/Case';
import ThemeToggle from '@/components/ThemeToggle';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(p => ({ slug: slugOf(p) }));
const find = async ({ params }: Props) => { const { slug } = await params; return projects.findIndex(p => slugOf(p) === slug); };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = projects[await find(props)], title = `${nameOf(p)} | Gabriel Pio M. Capistrano (Gab)`, url = `/work/${slugOf(p)}/`;
  const images = [{ url: p.shots[0], width: 1200, height: 750, alt: `${nameOf(p)}. ${p.shotNote}` }];
  return { title, description: p.d, alternates: { canonical: url }, openGraph: { type: 'article', url, siteName: 'Gab portfolio', locale: 'en_PH', title, description: p.d, images }, twitter: { card: 'summary_large_image', title, description: p.d, images } };
}

/** A project's own page, for shared links and search. On the home page the same story opens over the project stack. */
export default async function ProjectPage(props: Props) {
  const i = await find(props), next = projects[(i + 1) % projects.length];
  return (
    <>
      <main className="case-page">
        <div className="case-in">
          <div className="case-bar">
            <Link className="btn" href="/#work" prefetch={false}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg><span>All projects</span></Link>
            <Link className="case-by" href="/" prefetch={false}><b>Gab</b><span>Gabriel Pio M. Capistrano</span></Link>
            <Link className="btn fill" href="/#contact" prefetch={false}>Hire me</Link>
          </div>
          <CaseBody page p={projects[i]} next={<>
            <p className="case-me">Gabriel Pio M. Capistrano (Gab) is a web developer and designer who also fixes computers and networks. <Link href="/" prefetch={false}>See the full portfolio</Link></p>
            <Link className="case-next" href={`/work/${slugOf(next)}/`}><NextInner p={next} /></Link>
          </>} />
        </div>
      </main>
      <ThemeToggle />
    </>
  );
}
