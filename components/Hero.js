'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
const slides=[['/images/home-1.webp','The sea-facing pool and pavilion'],['/images/home-7.webp','Bungalows in the tropical palm garden'],['/images/yoga-2.webp','A yoga session in the meditation hall']];
export default function Hero(){
 const [active,setActive]=useState(0); const [paused,setPaused]=useState(false); const hero=useRef(null);
 useEffect(()=>{if(paused||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const id=setInterval(()=>setActive(x=>(x+1)%slides.length),6000);return()=>clearInterval(id)},[paused]);
 return <section className="hero" ref={hero} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={()=>setPaused(false)}><div className="hero-slides">{slides.map(([src,alt],i)=><div key={src} className={`hero-slide ${active===i?'is-active':''}`} aria-hidden={active!==i}><img className="hero-image" src={src} alt={active===i?alt:''}/></div>)}</div><div className="hero-shade"/><div className="hero-copy"><h1>A quieter side<br/>of Bali.</h1><p>Yoga, meditation and seaside holidays<br/>in the palm groves of Bondalem.</p><Link href="/booking" prefetch={false} className="button button-light">Plan your stay <span>↗</span></Link></div><div className="hero-foot"><div className="hero-dots" aria-label="Choose resort photograph">{slides.map((_,i)=><button key={i} className={active===i?'active':''} aria-label={`Show photograph ${i+1}`} aria-pressed={active===i} onClick={()=>setActive(i)}><i/></button>)}</div><a href="#welcome">Discover the resort <span>↓</span></a></div></section>
}
