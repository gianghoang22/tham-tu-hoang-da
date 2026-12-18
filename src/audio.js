// Original music and foley. All buffers are built in memory after the first gesture.
const sound = (() => {
  'use strict';
  const rand = (a,b) => a + Math.random()*(b-a);
  const pick = arr => arr[Math.floor(Math.random()*arr.length)];
  const tau = 2*Math.PI;
  const chords = [
    [45,52,57,60,64,69], [43,52,55,60,64,67], [41,48,57,60,64,69],
    [40,50,56,59,64,68], [50,57,62,65,69,72], [48,52,55,59,64,67],
    [43,50,55,59,62,67], [40,47,55,59,64,67], [45,52,59,60,64,71]
  ];
  // Beat length, chord sequence, and levels for low wind, room tone and air.
  const scores = {
    road:    [.59,[0,1,2,3,0,4,2,3],[.17,.042,.013]],
    cafe:    [.50,[5,0,4,6,5,2,4,3],[.065,.135,.014]],
    city:    [.53,[0,6,2,7,4,0,2,3],[.17,.097,.023]],
    archive: [.74,[8,7,2,5,4,8,7,7],[.045,.035,.008]],
    desert:  [.70,[4,0,2,7,4,2,0,3],[.14,.052,.037]],
    end:     [.72,[5,1,2,5,4,6,5,5],[.08,.036,.014]]
  };
  const phrases = [
    [[0,0],[1,2],[1.13,3],[2.94,5],[4.12,4]],
    [[0,0],[.95,1],[2.10,4],[3.65,3]],
    [[0,0],[.12,2],[.21,4],[3.10,3],[4,2],[5.01,1]],
    [[0,0],[1.5,2],[2.1,4],[2.93,5]],
    [[0,0],[.15,3],[.23,4]],
    [[0,0],[.97,1],[2,2],[3.04,3],[3.19,4],[4.60,2]]
  ];
  let ctx, master, bus, noise, timer, sleepTimer, next, lastPhrase;
  let sceneName='road', measure=0, enabled=false, epoch=0;
  const strings=new Map(), live=new Set(), bands=[];

  function gain(level, dest) {
    const node=ctx.createGain();
    node.gain.value=level;
    node.connect(dest);
    return node;
  }
  function band(freq, q, dest) {
    const node=ctx.createBiquadFilter();
    node.type='bandpass';
    node.frequency.value=freq;
    node.Q.value=q;
    node.connect(dest);
    return node;
  }
  function start(node,time,duration) {
    live.add(node);
    node.onended=()=>live.delete(node);
    node.start(time);
    if(duration) node.stop(time+duration);
  }
  function init() {
    const Audio=globalThis.AudioContext || globalThis.webkitAudioContext;
    ctx=new Audio();
    master=gain(0,ctx.destination);
    const soft=ctx.createDynamicsCompressor();
    soft.threshold.value=-13;
    soft.knee.value=9;
    soft.ratio.value=4;
    soft.connect(master);
    bus=gain(1,soft);

    // Stereo reflections. Later echoes lose high frequencies and spread out.
    const ir=ctx.createBuffer(2,Math.round(ctx.sampleRate*1.9),ctx.sampleRate);
    for(let ch=0;ch<2;ch++) {
      const d=ir.getChannelData(ch);
      let color=0;
      for(let i=Math.round(.022*ctx.sampleRate);i<d.length;i++) {
        color=.62*color+.38*rand(-1,1);
        d[i]=color*Math.exp(-4*i/ctx.sampleRate);
      }
    }
    const room=ctx.createConvolver();
    room.buffer=ir;
    bus.connect(room);
    room.connect(gain(.25,soft));
    noise=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate);
    const samples=noise.getChannelData(0);
    for(let i=0;i<samples.length;i++) samples[i]=rand(-1,1);
    [120,450,1840].forEach((hz,i)=>{
      const level=gain(0,soft), breath=gain(.72,level);
      const src=ctx.createBufferSource();
      src.buffer=noise;
      src.loop=true;
      src.playbackRate.value=[.87,1.02,1.13][i];
      const filter=band(hz,[.67,1.3,1.1][i],breath);
      src.connect(filter);
      src.start(0,i*1.77);
      const lfo=ctx.createOscillator();
      lfo.frequency.value=[.087,.139,.061][i];
      lfo.connect(gain(.25,breath.gain));
      lfo.connect(gain(hz*.21,filter.frequency));
      lfo.start();
      bands.push(level.gain);
    });
    setAir();
    document.addEventListener('visibilitychange',()=>{
      if(!enabled) return;
      if(document.hidden) quiet();
      else wake();
    });
  }
  function setAir() {
    bands.forEach((g,i)=>g.setTargetAtTime(scores[sceneName][2][i],ctx.currentTime,.8));
  }
  // A pluck excites differently damped string modes. Cache each pitch once.
  function string(note) {
    if(strings.has(note)) return strings.get(note);
    const hz=440*2**((note-69)/12), rate=22050, decay=5.7-1.24*Math.log2(hz/82);
    const buf=ctx.createBuffer(1,Math.round(rate*decay),rate), data=buf.getChannelData(0);
    function mode(freq,amp,duration) {
      const a=tau*freq/rate;
      const r=Math.exp(-6.91/(duration*rate)), c=2*Math.cos(a)*r, rr=r*r;
      let v=0, prev=-amp*Math.sin(a);
      const count=Math.min(data.length,Math.round(rate*duration*1.2));
      for(let i=0;i<count;i++) {
        data[i]+=v;
        const n=c*v-rr*prev;
        prev=v; v=n;
      }
    }
    for(let n=1;n<=15 && n*hz<4800;n++) {
      const amp=Math.sin(.195*Math.PI*n)*Math.sin(.29*Math.PI*n)/n**1.41;
      mode(hz*n*(1+.000014*n*n),amp,decay/(1+.205*(n-1)**1.32));
    }
    mode(hz+.69,.076,decay*.64);
    mode(107,.075,.16);
    mode(203,.049,.24);
    let thumb=0;
    for(let i=0;i<data.length;i++) {
      if(i<960) {
        thumb=.7*thumb+rand(-.06,.06);
        data[i]+=thumb*(1-i/960)**2;
      }
      data[i]*=Math.min(1,i/94,(data.length-i)/900);
    }
    strings.set(note,buf);
    return buf;
  }
  function pluck(note,t,vol,pan=0) {
    const src=ctx.createBufferSource();
    src.buffer=string(note);
    src.detune.value=rand(-3,3);
    let dest=bus;
    if(ctx.createStereoPanner) {
      dest=ctx.createStereoPanner();
      dest.pan.value=pan;
      dest.connect(bus);
    }
    src.connect(gain(vol,dest));
    start(src,t);
  }
  function rustle(t,hz,peak,length,q=.92,attack=.16) {
    const g=gain(0,bus), src=ctx.createBufferSource();
    src.buffer=noise;
    src.playbackRate.value=rand(.78,1.1);
    const filter=band(hz,q,g);
    filter.frequency.exponentialRampToValueAtTime(hz*.59,t+length);
    src.connect(filter);
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(peak,t+length*attack);
    g.gain.exponentialRampToValueAtTime(.0001,t+length);
    start(src,t,length);
  }
  function chime(t,hz,amp,len) {
    const src=ctx.createOscillator(), g=gain(0,bus);
    src.frequency.value=hz;
    src.connect(g);
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(amp,t+.006);
    g.gain.exponentialRampToValueAtTime(.00001,t+len);
    start(src,t,len);
  }
  function schedule() {
    if(!enabled || document.hidden || next>ctx.currentTime+.44) return;
    const [pulse,sequence]=scores[sceneName], t=Math.max(next,ctx.currentTime+.07);
    const chord=chords[sequence[measure%sequence.length]];
    const beat=pulse*rand(.97,1.04);
    let phrase=pick(phrases);
    if(phrase===lastPhrase) phrase=phrases[(phrases.indexOf(phrase)+1)%phrases.length];
    lastPhrase=phrase;
    if(measure%4===3) phrase=phrases[4];
    const volume=sceneName==='archive'?.27:.35;
    for(const [when,degree] of phrase) {
      pluck(chord[degree],t+beat*when+rand(0,.032),volume*rand(.82,1.08),degree*.07-.17);
    }
    if(sceneName==='cafe' && Math.random()<.37) {
      const at=t+rand(.44,2.41), f=rand(920,1190);
      chime(at,f,.017,.42); chime(at+.027,f*1.49,.009,.31);
      rustle(at,1540,.09,.12);
    } else if((sceneName==='road'||sceneName==='city') && Math.random()<.38) {
      rustle(t,229,.18,4.85,.86,.47);
    } else if(sceneName==='desert' && Math.random()<.41) {
      rustle(t,710,.079,4.1,1.6,.3);
    }
    measure++;
    next=t+beat*(measure%4===0 ? 8 : 6);
  }
  function quiet() {
    ++epoch;
    clearInterval(timer);
    clearTimeout(sleepTimer);
    const t=ctx.currentTime;
    master.gain.setTargetAtTime(0,t,.032);
    for(const node of live) node.stop(t+.22);
    live.clear();
    sleepTimer=setTimeout(()=>{ctx.suspend().catch(()=>{});},290);
  }
  async function wake() {
    const id=++epoch;
    clearTimeout(sleepTimer);
    try {
      await ctx.resume();
      if(epoch!==id || !enabled || document.hidden) return;
      master.gain.setTargetAtTime(.51,ctx.currentTime,.18);
      next=ctx.currentTime+.1;
      schedule();
      timer=setInterval(schedule,220);
    } catch {
      if(id===epoch) { enabled=false; quiet(); }
    }
  }
  async function toggle() {
    if(enabled) { enabled=false; quiet(); return false; }
    if(typeof document==='undefined' || document.hidden) return false;
    try {
      if(!ctx) init();
      enabled=true;
      await wake();
      return enabled;
    } catch {
      enabled=false;
      return false;
    }
  }
  function scene(key) {
    if(!Object.prototype.hasOwnProperty.call(scores,key) || key===sceneName) return;
    sceneName=key;
    measure=0;
    if(ctx) setAir();
  }
  function fx(key) {
    if(!enabled || document.hidden || ctx.state!=='running') return;
    const t=ctx.currentTime+.012;
    switch(key) {
      case 'tap':
        rustle(t,811,.29,.082); chime(t,204,.079,.096); break;
      case 'page':
        rustle(t,1860,.18,.17); rustle(t+.069,1160,.29,.35,1,.29);
        rustle(t+.223,480,.31,.17); break;
      case 'pencil':
        for(let i=0;i<4;i++) rustle(t+i*.078,rand(1710,2950),rand(.09,.16),.104,1.2,.32);
        break;
      case 'clue':
        pluck(64,t,.39,-.1); pluck(69,t+.153,.33,.1); chime(t+.16,880,.031,1.45); break;
      case 'ok':
        [60,64,67,72].forEach((n,i)=>pluck(n,t+i*.114,.34-i*.017,i*.1-.15)); break;
      case 'wrong':
        chime(t,154,.17,.48); chime(t+.145,117,.165,.63); rustle(t,360,.17,.31); break;
    }
  }
  return {toggle,get enabled(){return enabled;},scene,fx};
})();
