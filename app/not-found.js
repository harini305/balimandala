import Link from 'next/link';
export default function NotFound(){return <section className="not-found"><span>ᨒ</span><h1>A little off the path.</h1><p>This page could not be found.</p><Link className="button button-dark" href="/" prefetch={false}>Return home ↗</Link></section>}
