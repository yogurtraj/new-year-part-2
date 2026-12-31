import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Heart, Sparkles, Moon, Stars, ArrowDown, Coffee, Bike, Camera, Music2, Flower2, Sun, WandSparkles } from 'lucide-react';
import './style.css';

const moments = [
  { no:'01', icon:Coffee, title:'Rooftop conversations', text:'Chai, a little smoke, the open sky, and conversations that never really needed a reason.', tag:'THE ROOFTOP' },
  { no:'02', icon:Bike, title:'No destination needed', text:'Late-night rides and random turns. Somehow, the best part was never where we were going.', tag:'THE RIDES' },
  { no:'03', icon:Camera, title:'A thousand little frames', text:'Roaming around, clicking your pictures, laughing at random things and collecting moments without even trying.', tag:'THE LITTLE THINGS' },
  { no:'04', icon:Music2, title:'Our wonderfully random energy', text:'Dancing, gossiping, doing slightly scary things, and laughing until the moment became a memory.', tag:'THE CHAOS' },
];
const adore = ['That smile of yours','How adorable you are','The excitement in your eyes','Your curious little mind','How strong you are','All the things that make you, you'];
function Reveal({children,side='left',className=''}) { const ref=useRef(null); useEffect(()=>{const node=ref.current;if(!node)return;const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){node.classList.add('in');io.unobserve(node)}},{threshold:.16,rootMargin:'0px 0px -35px 0px'});io.observe(node);return()=>io.disconnect()},[]);return <div ref={ref} className={`reveal from-${side} ${className}`}>{children}</div> }
function App(){
 const [now,setNow]=useState(new Date()); const [note,setNote]=useState(false); const [sparkle,setSparkle]=useState(false);
 useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t)},[]);
 const target=new Date('2027-01-01T00:00:00'); const d=Math.max(0,target-now); const hours=Math.floor(d/3600000), mins=Math.floor(d%3600000/60000), secs=Math.floor(d%60000/1000);
 return <main>
  <div className="noise"/><div className="sky-dots" aria-hidden="true">{Array.from({length:90},(_,i)=><i key={i} style={{'--n':i}}/>)}</div>
  <nav><a href="#home" className="logo"><span className="logo-mark"><Heart size={14} fill="currentColor"/></span> A LITTLE WORLD FOR LILLY</a><a className="nav-link" href="#letter">A note for you <span>↗</span></a></nav>
  <section className="hero" id="home">
   <div className="hero-aurora"/><div className="hero-kicker"><span/> DECEMBER 31 · ONE NIGHT BEFORE YOUR DAY <span/></div>
   <div className="hero-star">✳</div><p className="tiny-script">for someone extraordinary</p>
   <h1>Hey, <em>Lilly.</em></h1>
   <p className="hero-sub">Somewhere between the last sunset of the year<br/>and the first light of a new one… there's you.</p>
   <div className="timer-label">A LITTLE COUNTDOWN TO YOUR DAY</div>
   <div className="timer"><div><b>{String(hours).padStart(2,'0')}</b><small>HOURS</small></div><span>:</span><div><b>{String(mins).padStart(2,'0')}</b><small>MINUTES</small></div><span>:</span><div><b>{String(secs).padStart(2,'0')}</b><small>SECONDS</small></div></div>
   <a href="#letter" className="discover">SCROLL INTO YOUR LITTLE UNIVERSE <ArrowDown size={15}/></a>
   <div className="hero-bottom"><span>01 / A LITTLE BEGINNING</span><span>MADE WITH LOVE ♡</span></div>
  </section>
  <section className="intro section" id="letter"><Reveal side="left"><p className="eyebrow">A NOTE THAT'S BEEN WAITING TO BE WRITTEN</p><h2>Some people feel<br/>like <em>starlight.</em></h2></Reveal><Reveal side="right"><div className="letter-card"><span className="quote">“</span><p>Lilly, you have this way of making ordinary moments feel like something I want to remember. You're cute, beautiful, strong, and endlessly curious — and I love how excited you get about the little things.</p><p>I don't know if words can explain it properly, but you hold a very special place in my heart. I'm grateful for the laughs, the random plans, the conversations, and simply getting to know you.</p><div className="signature"><span>With lots of love,</span><b>someone who adores you ♡</b></div></div></Reveal></section>
  <section className="memory-section section"><Reveal side="left"><p className="eyebrow">THE MOMENTS I KEEP REPLAYING</p><h2>Little memories.<br/><em>Big feelings.</em></h2><p className="section-lead">Not every beautiful thing needs a grand occasion. Sometimes, it's just a random day with the right person.</p></Reveal>
   <div className="moment-grid">{moments.map((m,i)=>{const Icon=m.icon;return <Reveal key={m.no} side={i%2?'right':'left'} className={`moment-card card-${i+1}`}><div className="moment-top"><span>{m.no} — {m.tag}</span><Icon size={19}/></div><h3>{m.title}</h3><p>{m.text}</p><span className="card-star">✧</span></Reveal>})}</div>
  </section>
  <section className="stargaze"><div className="stargaze-image"/><div className="stargaze-shade"/><Reveal side="right" className="stargaze-copy"><p className="eyebrow">IF I COULD PAUSE ONE MOMENT</p><h2>Just us,<br/>and a sky<br/>full of <em>stars.</em></h2><p>Some nights are made for doing absolutely nothing — just looking up, getting lost in the stars, and letting the world be quiet for a while.</p><span className="star-caption">A LITTLE MORE SKY. A LITTLE LESS RUSH.</span></Reveal><div className="image-credit">A NIGHT TO REMEMBER · ✦</div></section>
  <section className="adore-section section"><Reveal side="left"><p className="eyebrow">THE DETAILS MAKE YOU, YOU</p><h2>Things I adore<br/><em>about you.</em></h2><p className="section-lead">A few little things. An endless list, really.</p></Reveal><div className="adore-grid">{adore.map((x,i)=><Reveal side={i%2?'right':'left'} key={x}><div className="adore-item"><span>{['01','02','03','04','05','06'][i]}</span><b>{x}</b><i>♡</i></div></Reveal>)}</div></section>
  <section className="wish-section"><div className="wish-glow"/><Reveal side="right"><div className="wish-icon"><Moon size={28}/></div><p className="eyebrow">A NEW YEAR, A NEW CHAPTER</p><h2>May life be<br/><em>beautiful to you.</em></h2><p className="wish-text">I hope 2027 brings you unexpected happiness, beautiful surprises, adventures worth telling stories about, and a thousand reasons to smile. I hope you keep being curious, keep being brave, and never lose that spark that makes you so wonderfully you.</p><div className="year">2027 <span>✦</span></div></Reveal></section>
  <section className="final-section section"><Reveal side="left"><div className="final-orbit"><Heart size={25} fill="currentColor"/></div><p className="eyebrow">AND BEFORE YOU GO…</p><h2>Happy birthday,<br/><em>my favourite</em><br/>kind of magic.</h2><p className="final-text">Here's to more random rides, rooftop chai, silly dances, endless gossip, spontaneous adventures and nights under the stars. If the universe is kind, let there be many more.</p><button className="open-note" onClick={()=>{setNote(!note);setSparkle(true)}}>{note?'Keep this little note close':'One last little thing'} <Sparkles size={16}/></button>{note&&<div className="hidden-note">You make the world a little brighter just by being in it. I hope today reminds you how special you are. Happy Birthday, Lilly. ♡</div>}</Reveal></section>
  <footer><span>✳</span> MADE FOR LILLY, WITH A FULL HEART <span>♡</span></footer>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
