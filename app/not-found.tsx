import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="lost">
      <pre>$ open this-page{'\n'}error: no such page</pre>
      <h1>This page is not here</h1>
      <p>The link may be old or mistyped. The projects are all on the home page.</p>
      <Link className="btn fill" href="/#work">See my work</Link>
    </main>
  );
}
