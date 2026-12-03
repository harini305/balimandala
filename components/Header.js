'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
const links = [['Bungalows','/bungalows'],['Yoga & meditation','/yoga-meditation'],['Spa','/spa'],['Retreats','/retreats'],['Activities','/activities']];
export default function Header(){
 const path=usePathname();const menu=useRef(null);const header=useRef(null);
 useEffect(()=>{if(menu.current)menu.current.open=false},[path]);
 useEffect(()=>{let last=window.scrollY;const update=()=>{const y=window.scrollY;header.current?.classList.toggle('is-solid',y>40);header.current?.classList.toggle('is-hidden',y>last&&y>180);last=y};window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update)},[]);
 return <header ref={header} className={`site-header ${path==='/'?'on-hero':''}`}>
  <Link href="/" className="brand" prefetch={false} aria-label="Bali Mandala home"><span className="brand-mark">ᨒ</span><span>BALI MANDALA</span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([name,href])=><Link key={href} href={href} prefetch={false} className={path===href?'active':''}>{name}</Link>)}</nav><Link href="/booking" prefetch={false} className="header-book">Plan your stay <span>↗</span></Link>
  <details className="mobile-nav" ref={menu} onKeyDown={e=>{if(e.key==='Escape')menu.current.open=false}}><summary className="menu-button" role="button" tabIndex={0} aria-label="Open navigation menu"><span>Menu</span><i /></summary><div id="mobile-menu" className="mobile-menu"><nav aria-label="Mobile navigation">{links.map(([name,href])=><Link key={href} href={href} prefetch={false}>{name}<span>↗</span></Link>)}<Link href="/booking" prefetch={false}>Plan your stay<span>↗</span></Link></nav><p>Pantai Bondalem, Northern Bali<br/>A quieter side of the island.</p></div></details>
 </header>
}
