'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger,SplitText,useGSAP);
export default function HomeMotion({children}){
 const root=useRef(null);
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const split=SplitText.create('.hero h1',{type:'lines',mask:'lines',autoSplit:true});
  gsap.timeline({defaults:{ease:'power3.out'}}).from(split.lines,{yPercent:110,duration:.9,stagger:.12},.1).from('.hero-copy p,.hero-copy .button',{y:24,autoAlpha:0,duration:.7,stagger:.1},.35);
  gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.5}}).to('.hero-slides',{yPercent:16,ease:'none'},0).to('.hero-copy',{y:-45,autoAlpha:0,ease:'none'},0);
  document.fonts.ready.then(()=>{const welcome=SplitText.create('.welcome h2',{type:'lines',mask:'lines',autoSplit:true,onSplit:s=>gsap.from(s.lines,{yPercent:110,duration:.85,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.welcome h2',start:'top 78%',once:true}})});return()=>welcome.revert()});
  gsap.from('.welcome-copy',{x:35,autoAlpha:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.welcome',start:'top 70%',once:true}});
  gsap.from('.experience-tabs button',{x:-30,autoAlpha:0,duration:.65,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.experience',start:'top 68%',once:true}});
  gsap.from('.day-heading',{y:30,autoAlpha:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.day-rhythm',start:'top 72%',once:true}});
  gsap.fromTo('.day-line',{scaleX:0},{scaleX:1,transformOrigin:'left',duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'.day-track',start:'top 78%',once:true}});
  gsap.from('.day-card',{y:45,autoAlpha:0,duration:.75,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:'.day-track',start:'top 76%',once:true}});
  gsap.from('.gathering-copy h2,.gathering-copy>p,.gathering-facts,.gathering-copy .text-link',{y:28,autoAlpha:0,duration:.7,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:'.gathering',start:'top 70%',once:true}});
  gsap.fromTo('.story-photo',{clipPath:'inset(8% 10% 8% 10%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.2,ease:'power3.inOut',scrollTrigger:{trigger:'.story',start:'top 75%',once:true}});
  gsap.from('.story-copy',{y:45,autoAlpha:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.story-copy',start:'top 80%',once:true}});
  gsap.from('.closing-cta-content',{y:35,autoAlpha:0,duration:.85,ease:'power3.out',scrollTrigger:{trigger:'.closing-cta',start:'top 72%',once:true}});
 });
 mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)',()=>{gsap.fromTo('.gathering-image',{clipPath:'inset(7% 6%)',scale:.96},{clipPath:'inset(0%)',scale:1,ease:'none',scrollTrigger:{trigger:'.gathering',start:'top 90%',end:'center 55%',scrub:.7}});gsap.fromTo('.story-photo img',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.story',start:'top bottom',end:'bottom top',scrub:.7}});gsap.fromTo('.story-small',{y:60},{y:-35,ease:'none',scrollTrigger:{trigger:'.story',start:'top bottom',end:'bottom top',scrub:1}});gsap.fromTo('.closing-bg',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.closing-cta',start:'top bottom',end:'bottom top',scrub:.7}})});return()=>mm.revert()},{scope:root});
 return <div ref={root}>{children}</div>
}
