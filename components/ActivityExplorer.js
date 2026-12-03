'use client';
import { useState } from 'react';
const items=[
 {name:'Dolphin watching',image:'/images/home-5.webp',text:'Set out at sunrise on a traditional fishing boat and encounter dolphins in the wild.'},
 {name:'Village & temple life',image:'/images/home-6.webp',text:'Walk with local guides and respectfully witness the ceremonies of Northern Bali.'},
 {name:'On the water',image:'/images/home-1.webp',text:'Snorkel coral gardens or explore the coast by kayak and paddleboard.'},
 {name:'Nature & adventure',image:'/images/home-7.webp',text:'Visit waterfalls, rice terraces or climb Mount Batur with our local team.'}
];
export default function ActivityExplorer(){const [active,setActive]=useState(0);return <section className="activity-explorer section-space"><div className="activity-visual">{items.map((x,i)=><img key={x.name} className={i===active?'active':''} src={x.image} alt={i===active?x.name:''} aria-hidden={i!==active}/>)}</div><div className="activity-choices" role="tablist" aria-label="Explore Northern Bali">{items.map((x,i)=><button key={x.name} role="tab" aria-selected={active===i} onClick={()=>setActive(i)}><span>{x.name}</span><i>↗</i></button>)}<div className="activity-description" aria-live="polite"><p>{items[active].text}</p><span>Ask our local team to arrange your outing.</span></div></div></section>}
