'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger,useGSAP);
const experiences=[
 {name:'Rest',title:'Let the days unfold',text:'Wake to the sea, settle into your veranda, and move between the spring-water pool and nourishing meals.',detail:'Private verandas, tropical garden views and the sea just a short walk away.',note:'Ideal for solo travellers, couples and slow holidays.',image:'/images/home-7.webp',link:'/bungalows',action:'Explore the bungalows'},
 {name:'Practise',title:'Return to yourself',text:'Daily yoga, evening meditation and a spacious sea-facing hall create room for a deeper practice.',detail:'Daily group classes, evening meditation and private sessions on request.',note:'Mats, props and meditation cushions are ready in the hall.',image:'/images/yoga-3.webp',link:'/yoga-meditation',action:'Explore yoga & meditation'},
 {name:'Explore',title:'Meet the real Bali',text:'Sunrise dolphins, village walks and temple ceremonies connect you with the island beyond the resort.',detail:'Local guides, traditional boats and genuine encounters with island culture.',note:'Our team can arrange every outing during your stay.',image:'/images/home-5.webp',link:'/activities',action:'Explore activities'}
];
export default function ExperienceFinder(){
 const [active,setActive]=useState(0);const root=useRef(null);
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)',()=>{ScrollTrigger.create({trigger:root.current,start:'top top',end:'bottom bottom',onUpdate:self=>setActive(Math.min(2,Math.floor(self.progress*3)))});});return()=>mm.revert()},{scope:root});
 function choose(i){setActive(i);if(window.innerWidth>800&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const top=root.current.getBoundingClientRect().top+window.scrollY;const range=root.current.offsetHeight-window.innerHeight;window.scrollTo({top:top+(i+.15)*range/3,behavior:'smooth'})}}
 return <section className="experience section-space" ref={root}><div className="experience-stage"><div className="experience-top"><h2>Find your rhythm.</h2><p>No fixed schedule. Choose what you need,<br/>and let the rest wait.</p></div><div className="experience-body">
 <div className="experience-nav"><div className="experience-tabs" role="tablist" aria-label="Choose your Bali experience">{experiences.map((x,i)=><button key={x.name} role="tab" id={`tab-${i}`} aria-controls="experience-panels" aria-selected={active===i} tabIndex={active===i?0:-1} onClick={()=>choose(i)} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const next=(active+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:2))%3;choose(next);document.getElementById(`tab-${next}`).focus()}}}><span>{x.name}</span><i>↗</i><b className={active===i?'active':''}/></button>)}</div><p className="experience-side-note" key={`detail-${active}`}>{experiences[active].detail}</p></div>
 <div className="experience-visual" id="experience-panels" role="tabpanel" aria-labelledby={`tab-${active}`}>{experiences.map((x,i)=><img key={x.name} className={active===i?'active':''} src={x.image} alt={active===i?x.title:''} aria-hidden={active!==i}/>)}</div>
 <div className="experience-copy">{experiences.map((x,i)=><div key={x.name} className={active===i?'active':''} aria-hidden={active!==i}><h3>{x.title}</h3><p>{x.text}</p><Link href={x.link} prefetch={false} className="text-link" tabIndex={active===i?0:-1}>{x.action}<span>↗</span></Link><span className="experience-fact">{x.note}</span></div>)}</div>
 </div><div className="experience-progress" aria-hidden="true"><span style={{transform:`scaleX(${(active+1)/3})`}}/></div></div></section>
}
