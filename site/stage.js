import * as T from './three.min.js';

const palette = { rose:0xe982ac, lilac:0xb99cdd, cream:0xffe0b8, white:0xfff2e8, plum:0x452e49, pink:0xf8b9d0, mint:0xaddbd5 };
const {rose,lilac,cream,white,plum,pink,mint} = palette;
const sphere = new T.SphereGeometry(1,24,16);
const box = new T.BoxGeometry();
const materials = new Map();
function mesh(parent, geo, color, x,y,z, sx=1,sy=1,sz=1) {
  if (!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,roughness:.66}));
  const object = new T.Mesh(geo,materials.get(color));
  object.position.set(x,y,z);
  object.scale.set(sx,sy,sz);
  parent.add(object);
  return object;
}
const blob = (p,c,x,y,z,a,b,d) => mesh(p,sphere,c,x,y,z,a,b,d);
const block = (p,c,x,y,z,a,b,d) => mesh(p,box,c,x,y,z,a,b,d);
function group(parent,x=0,y=0,z=0) {
  const g = new T.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}
function ring(p,c,x,y,z,r,t=.045) {
  return mesh(p,new T.TorusGeometry(r,t,12,44),c,x,y,z);
}
function disc(p,c,x,y,z,r,depth) {
  return mesh(p,new T.CylinderGeometry(r,r,depth,56),c,x,y,z);
}

const cast = [
  {hair:0xab754d, skin:0xffc5a9, top:white, cap:true, tie:true, stud:true},
  {hair:0x35293d, skin:0xeeb18b, top:0x7376bd, glasses:true},
  {hair:0x332932, skin:0xf8c0aa, top:0x332a36, long:true},
  {hair:0x412833, skin:0xffc6b4, top:0x80503e, long:true, stud:true, waves:true},
  {hair:0x634237, skin:0xf0b389, top:0x5d678e, tie:true, pins:true}
];

function figure(p,id,x,z,size=1,turn=0,y=0,pose=0) {
  const {hair,skin,top,cap,tie,stud,glasses,long,waves,pins}=cast[id];
  const body=group(p,x,y,z);
  const arms=[];
  body.scale.setScalar(size);
  body.rotation.y=turn;
  blob(body,top,0,.79,0,.38,.45,.25);
  for (const side of [-1,1]) {
    blob(body,plum,side*.16,.32,0,.145,.27,.15);
    blob(body,plum,side*.17,.12,.10,.17,.12,.24);
    const arm=group(body,side*.30,1.02,0);
    arm.rotation.z=side*(pose ? .94 :.35);
    arms.push({joint:arm, angle:arm.rotation.z});
    blob(arm,top,0,-.29,0,.118,.087,.125);
    blob(arm,top,0,-.16,0,.13,.24,.135);
    blob(arm,skin,0,-.36,.02,.105,.115,.105);
    if (pins) blob(body,cream,side*.28,1.00,.15,.068,.028,.04);
  }
  const collar = id===3 ? 0xffebf5 : white;
  for (const side of [-1,1]) {
    const point = block(body,collar,side*.105,1.05,.225,.16,.13,.05);
    point.rotation.z=side*.43;
    if(id===1 || id===2 || id===4) {
      const lapel=blob(body,id===2?0x342938:0x4b527d,side*.169,.89,.207,.074,.238,.052);
      lapel.rotation.z=-side*.27;
    }
    if(id===4) {
      blob(body,0xe6af56,side*.27,1.044,.12,.074,.019,.046);

    }
  }
  if (id===1 || id===2 || id===4) blob(body,white,0,.88,.2,.106,.25,.07);
  if (tie) {
    const tieBlade=block(body,plum,0,.82,.268,.076,.25,.033);
    tieBlade.rotation.z=.045;
    blob(body,plum,0,1.01,.272,.065,.058,.034);
  }
  if(id===2 || id===3) for(let i=0;i<3;i++) blob(body,id===2?0xd3a9bb:0x97587f,.015,.91-i*.105,.258,.018,.018,.012);
  if(id===4) block(body,0xc88664,-.249,.85,.232,.094,.065,.025).rotation.z=.13;
  const head=group(body,0,1.51,0);
  blob(head,hair,0,.08,-.13,.53,long?.60:.51,.45);
  if (long) for(const side of [-1,1]) {
    for(let strand=0;strand<4;strand++) {
      const x=side*(.38+strand*.035);
      const z=-.16+strand*.098;
      const lock=blob(head,hair,x,.05-strand*.043,z,.148,.53,.144);
      lock.rotation.z=side*(.16-strand*.06);
      const tip=blob(head,waves?0x583442:0xd8ad70,x+side*.045,-.41+strand*.025,z+.037,.113,.28,.126);
      tip.rotation.z=side*(waves?.44:-.15);
      if(waves) blob(head,0x4d2c39,x+side*.09,-.34+strand*.03,z+.045,.11,.17,.12).rotation.z=side*.76;
    }
  }
  blob(head,skin,0,0,.047,.465,.449,.40);
  for(const side of [-1,1]) {
    blob(head,skin,side*.454,-.04,.013,.093,.121,.10);
    if(id===4) blob(head,white,side*.466,-.046,.11,.027,.073,.029);
    if(id===2 && side===1) ring(head,0xe5c1ac,side*.463,-.13,.09,.047,.011);
    blob(head,0x412c40,side*.167,-.008,.416,.047,.062,.027);
    blob(head,white,side*.167-.012,.012,.441,.013,.016,.008);
    blob(head,0xea8e9b,side*.263,-.118,.361,.083,.035,.023);
    if(glasses) {
      const lens=ring(head,plum,side*.176,.005,.447,.142,.020);
      lens.scale.y=.84;
    }
  }
  if(glasses) blob(head,plum,0,.018,.45,.048,.018,.018);
  blob(head,skin,0,-.074,.437,.057,.045,.055);
  const mouth=blob(head,0x954e61,0,-.164,.425,.064,.018,.012);
  if(stud) ring(head,white,0,-.104,.479,.032,.009);
  // Each tuft has its own silhouette, sweep and highlight.
  const fringes = [
    [[-.29,.31,.13,.20,.64],[-.14,.34,.15,.22,.53],[.025,.28,.10,.22,.38],[.17,.23,.105,.21,.35],[.32,.27,.14,.17,.46]],
    [[-.27,.32,.19,.11,-.40],[-.14,.40,.24,.12,-.20],[.14,.38,.27,.125,.66],[.28,.31,.20,.107,.67]],
    [[-.24,.37,.25,.115,-.64],[.22,.37,.24,.116,.70],[-.41,.19,.104,.26,-.24],[.40,.19,.106,.26,.27]],
    [[-.21,.35,.30,.121,-.55],[.24,.37,.28,.133,.58],[-.45,.05,.115,.23,-.25],[.42,.15,.105,.24,.37],[.45,-.22,.13,.22,-.34]],
    [[-.31,.27,.18,.12,.73],[-.13,.32,.23,.123,.56],[.09,.32,.25,.128,.44],[.26,.24,.205,.119,.72]]
  ];
  const shine=new T.Color(hair).lerp(new T.Color(0xcf917b),.25).getHex();
  fringes[id].forEach(([x,y,w,h,angle],i)=>{
    blob(head,i%2?shine:hair,x,y,.33,w,h,.15).rotation.z=angle;
  });
  if (long) {
    for (const side of [-1,1]) {
      blob(head,hair,side*.29,.31,.37,.12,.30,.145).rotation.z=-side*.62;
      const curtain=blob(head,waves?0x56313d:0xb78e60,side*.404,-.26,.272,.093,.35,.122);
      curtain.rotation.z=side*(waves?.34:.04);
    }
    if (waves) {
      blob(head,0x5a3440,.044,.163,.472,.066,.285,.045).rotation.z=.58;
      blob(head,0x4c2c38,-.066,.015,.461,.035,.245,.033).rotation.z=.37;
    }
  }
  if(cap) {
    blob(head,plum,0,.47,-.056,.471,.32,.42);
    blob(head,0x423041,0,.367,.005,.49,.085,.42);
    for(let i=-5;i<=5;i++) {
      const x=i*.077;
      const z=.398*Math.sqrt(1-(x/.50)**2);
      blob(head,0x5a4257,x,.374,z,.021,.067,.018);
    }
  }
  return {body,head,arms,mouth,y,turn,x};
}

function star(p,c,x,y,z,r,points=5) {
  const shape=new T.Shape();
  for(let i=0;i<points*2;i++){
    const a=Math.PI/2+i*Math.PI/points;
    const d=i%2 ? r*.48:r;
    shape[i?'lineTo':'moveTo'](Math.cos(a)*d,Math.sin(a)*d);
  }
  shape.closePath();
  return mesh(p,new T.ExtrudeGeometry(shape,{depth:.08,bevelThickness:.052,bevelSize:.044,bevelSegments:3}),c,x,y,z);
}
function heart(p,x,y,z,s) {
  const h=new T.Shape();
  h.moveTo(0,-.51); h.bezierCurveTo(-.18,-.31,-.65,-.05,-.61,.27);
  h.bezierCurveTo(-.58,.57,-.21,.65,0,.34);
  h.bezierCurveTo(.21,.65,.58,.57,.61,.27);
  h.bezierCurveTo(.65,-.05,.18,-.31,0,-.51);
  return mesh(p,new T.ExtrudeGeometry(h,{depth:.10,bevelThickness:.10,bevelSize:.09,bevelSegments:5}),rose,x,y,z,s,s,s);
}
function guitar(p,x,y,z,c) {
  const g=group(p,x,y,z);
  g.rotation.z=-.98;
  blob(g,c,0,0,0,.30,.37,.10);
  blob(g,c,0,.26,0,.24,.27,.10);
  block(g,plum,0,.65,0,.12,.85,.10);
  blob(g,cream,0,1.08,0,.12,.16,.07);
  blob(g,plum,0,.14,.099,.09,.10,.018);
  for(let i=-1;i<=1;i++) block(g,white,i*.027,.49,.122,.007,1.10,.009);
  for(let i=0;i<7;i++) block(g,cream,0,.39+i*.075,.119,.11,.009,.009);
  return g;
}
const scenes = [
  {people:[[1,-2.05,-.16,.88,.16],[4,-1.05,-.46,.97,.12],[0,0,.56,1.08,0],[2,1.09,-.43,1,.0],[3,2.13,-.05,.87,-.22]], props(p){star(p,cream,-1.62,2.76,.03,.26);heart(p,.93,2.95,.06,.42);star(p,lilac,2.28,2.37,.24,.19,4);}},
  {people:[[0,-1.31,.30,.98,.21,0,1],[1,0,.0,1,.03,0,1],[3,1.27,.25,.95,-.2,0,1]],props(p){const sun=disc(p,cream,0,2.03,-.95,.95,.17);sun.rotation.x=Math.PI/2;for(let i=0;i<7;i++){const a=i*Math.PI/6;star(p,rose,1.28*Math.cos(a),2.03+1.17*Math.sin(a),-.8,.10,4);}}},
  {people:[[0,-.75,.38,1.12,.25]],props(p){for(let i=0;i<3;i++){const y=.73+i*.63;blob(p,lilac,1.05,y,-.08,.70,.093,.09);blob(p,i===1?cream:rose,.69+i*.35,y,.00,.15,.16,.12);}}},
  {people:[[4,.46,.45,1.12,-.15]],props(p){for(let i=0;i<3;i++)star(p,[rose,lilac,cream][i],-.90+i*.93,2.20+Math.sin(i)*.6,-.25,.36);}},
  {people:[[2,-.65,.34,1.05,.26],[3,.65,.33,.98,-.31]],props(p){heart(p,0,2.52,-.04,.93);heart(p,1.47,1.81,-.35,.31);heart(p,-1.56,1.89,-.38,.27);}},
  {people:[[1,-.8,.65,.88,.06],[3,.94,.60,.88,-.17]],props(p){block(p,cream,0,.75,-.92,2.08,1.5,.72);for(const s of [-1,1])block(p,rose,s*.59,1.59,-.92,1.45,.20,1.16).rotation.z=-s*.52;block(p,lilac,0,.40,-.54,.53,.78,.10);block(p,white,.68,1.03,-.52,.38,.40,.1);}},
  {people:[[4,-.86,.44,.89,.19,.41,1]],props(p){for(let i=0;i<4;i++)block(p,[pink,rose,lilac,cream][i],-.98+i*.53,(i+1)*.164,-.18-i*.19,.82,(i+1)*.328,1.12);star(p,rose,1.12,2.35,-.35,.47);}},
  {people:[[0,-.72,.27,.99,.13],[1,.55,.22,.94,-.13]],props(p){for(let i=0;i<6;i++)disc(p,cream,-1.65,.045+i*.083,.67,.23,.08);for(let i=0;i<4;i++)disc(p,0xffcf76,1.55,.045+i*.083,.68,.20,.08);heart(p,.10,2.42,-.38,.60);}},
  {people:[[3,-.84,.24,1.03,.17],[4,.92,.27,1.03,-.21]],props(p){for(const s of [-1,1]){block(p,s===1?rose:lilac,s*1.13,1.22,-.72,1.04,2.44,.18);blob(p,s===1?cream:white,s*.84,1.13,-.59,.064,.065,.06);}star(p,cream,0,2.4,.1,.23,4);}},
  {people:[[1,-1.42,.20,.91,.05],[2,-.04,.23,1,.01],[3,1.42,.25,.91,-.15]],props(){}},
  {people:[[0,-1.11,-.32,.89,.19,0,1],[2,1.09,-.36,.89,-.18,0,1]],props(p){for(const s of [-1,1]) {disc(p,s<0?0xc48475:0xfff5ea,s*1.11,.11,.61,.72,.22);ring(p,s<0?rose:lilac,s*1.11,.23,.61,.72,.085).rotation.x=Math.PI/2;ring(p,white,s*1.11,.24,.61,.38,.015).rotation.x=Math.PI/2;blob(p,mint,s*1.11,.31,.74,.14,.12,.17);}}}
];

const pulse=(t,phase=0)=>.5-.5*Math.cos(t+phase);
const ramp=(t,start,end)=>T.MathUtils.smoothstep(t,start,end);

function playingRig(person,index) {
  const {body}=person;
  const singer=index===2;
  const prop=singer?group(body,.26,1.06,.42):guitar(body,-.22,.68,.36,index?mint:cream);
  if(singer) {
    prop.rotation.z=.35;
    blob(prop,plum,0,0,0,.063,.23,.055);
    blob(prop,lilac,0,.24,0,.106,.113,.10);
  }
  const hands=person.arms.map(({joint},i)=>{
    joint.visible=false;
    return {
      shoulder:joint.position.clone(),
      sleeve:blob(body,cast[[1,2,3][index]].top,0,0,0,.107,.3,.11),
      hand:blob(body,cast[[1,2,3][index]].skin,0,0,0,.098,.091,.085),
      sign:i?1:-1
    };
  });
  function reach({shoulder,sleeve,hand},x,y,z){
    hand.position.copy(prop.localToWorld(new T.Vector3(x,y,z)));
    body.worldToLocal(hand.position);
    sleeve.position.copy(shoulder).lerp(hand.position,.48);
    const direction=hand.position.clone().sub(shoulder);
    sleeve.scale.y=direction.length()*.61;
    sleeve.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize());
  }
  return t=>{
    if(singer) {
      prop.position.y=1.04+.13*pulse(t*2.2);
      reach(hands[1],0,.015,.025);
      reach(hands[0],-.32,-.31,-.27);
      person.head.rotation.x=.16*pulse(t*4);
      person.head.rotation.z=-.08*pulse(t*2);
      person.mouth.scale.y=.019+.038*pulse(t*7);
      return;
    }
    const beat=t*(index?9:12);
    reach(hands[0],Math.sin(beat)*.092,.14+.043*Math.cos(beat),.15);
    reach(hands[1],0,.51+.30*pulse(t*(index?3:5)),.151);
    person.head.rotation.x=.24*Math.sin(t*4+index);
    person.body.rotation.z=.08*Math.sin(t*3+index);
  };
}

function stageActions(index,p,props,people) {
  if(index===9) {
    const performers=people.map(playingRig);
    const notes=Array.from({length:7},(_,i)=>{
      const note=group(p);
      blob(note,i%2?rose:lilac,0,0,0,.095,.068,.05).rotation.z=.31;
      block(note,i%2?rose:lilac,.076,.132,0,.026,.26,.035);
      return note;
    });
    return t=>{
      performers.forEach(play=>play(t));
      notes.forEach((note,i)=>{
        const progress=(t*.72+i*.37)%1;
        note.position.set((i%3-1)*1.28+progress*.41,1.63+1.45*progress,-.30);
        note.rotation.z=.35*Math.sin(progress*7);
        note.scale.setScalar(Math.sin(progress*Math.PI));
      });
    };
  }
  const items=props.children;
  const rest=items.map(o=>o.position.clone());
  const door=index===5?items[3]:null;
  return t=>{
    const phase=t%5;
    people.forEach(({body,head,arms,x,y},i)=>{
      const side=i===0?1:-1;
      const beat=t*3.4+i*.8;
      const lift=pulse(t*2.4);
      switch(index) {
        case 0: arms[1].joint.rotation.z+=.95+.45*Math.sin(beat); break;
        case 1:
          body.position.y=y+.54*Math.max(0,Math.sin(beat))**2;
          body.rotation.z=.26*Math.sin(beat);
          arms.forEach(({joint},a)=>joint.rotation.z+=(a?1:-1)*(1.5+.35*Math.sin(beat)));
          break;
        case 2: {
          const selected=Math.min(2,Math.floor(phase/1.5));
          const push=pulse((phase%1.5)/1.5*Math.PI*2);
          body.position.x=x+.46*push;
          head.rotation.z=.32*(selected-1);
          arms[1].joint.rotation.set(-1.46,0,.53+.74*push);
          items[selected*2+1].position.x=rest[selected*2+1].x+.38*push;
          break;
        }
        case 3:
          body.position.y=y+.34*lift;
          arms.forEach(({joint},a)=>joint.rotation.z+=(a?1:-1)*1.6*lift);
          head.rotation.x=-.45*lift;
          break;
        case 4:
          body.position.x=x+side*.26*lift;
          body.rotation.z=-side*.26*lift;
          arms[side===1?1:0].joint.rotation.z+=side*1.12*lift;
          head.rotation.z=-side*.23*lift;
          break;
        case 5: {
          const walk=ramp(phase,0,1.5)-ramp(phase,3.8,4.9);
          body.position.x=x+side*.65*walk;
          body.position.z=.65-.79*walk;
          body.position.y=y+Math.abs(Math.sin(phase*11))*.12*Math.sin(walk*Math.PI);
          arms[i].joint.rotation.x=-1.3*walk;
          break;
        }
        case 6: {
          const path=ramp(phase,.2,3.25)-ramp(phase,4.05,4.95);
          body.position.x=x+1.56*path;
          body.position.z=.35-.66*path;
          body.position.y=y+.91*path+.19*Math.abs(Math.sin(path*3*Math.PI));
          arms[0].joint.rotation.x=Math.sin(path*6*Math.PI);
          arms[1].joint.rotation.x=-arms[0].joint.rotation.x;
          break;
        }
        case 7:
          body.rotation.z=side*.28*Math.sin(beat*.5);
          arms[side===1?1:0].joint.rotation.z+=side*(1.5+.52*Math.sin(beat));
          break;
        case 8: {
          const choose=ramp(phase,.8,2)-ramp(phase,3.7,4.7);
          body.position.z=.25-.65*choose;
          body.rotation.y+=side*1.75*choose;
          arms[1].joint.rotation.x=-1.6*choose;
          break;
        }
        case 10: {
          const turn=(phase+i*2.5)%5;
          const approach=ramp(turn,.2,1.45);
          const dive=ramp(turn,1.45,2.13);
          const retreat=ramp(turn,3.3,4.8);
          body.position.z=-.35+.97*(approach-retreat);
          body.position.y=y+.53*Math.sin(Math.PI*dive)-.69*(dive-retreat);
          body.rotation.x=-.84*Math.sin(Math.PI*dive);
          arms.forEach(({joint},a)=>joint.rotation.z+=(a?1:-1)*1.6*Math.sin(Math.PI*dive));
          const ripple=items[i*4+2];
          ripple.scale.setScalar(.65+1.1*(ramp(turn,1.7,2.5)-ramp(turn,2.5,3.35)));
          break;
        }
      }
    });
    if(index===2) items.forEach((o,i)=>{if(i%2 && i!==Math.min(2,Math.floor(phase/1.5))*2+1)o.position.copy(rest[i]);});
    if(index===3) items.forEach((o,i)=>{o.position.y=rest[i].y+.36*pulse(t*3,i);o.rotation.y=t*1.4+i;});
    if(index===4) items.forEach((o,i)=>o.scale.setScalar([.93,.31,.27][i]*(.85+.33*pulse(t*3.5,i))));
    if(door) {const open=ramp(phase,.5,1.4)-ramp(phase,3.2,4.4);door.rotation.y=-1.40*open;door.position.x=-.23*(1-Math.cos(door.rotation.y));}
    if(index===6) items[4].rotation.y=t*2;
    if(index===7) items.slice(0,-1).forEach((o,i)=>{o.position.y=rest[i].y+(i===5||i===9?.65*pulse(t*3,i):0);});
  };
}

export function createStage(element) {
  let renderer;
  try {renderer=new T.WebGLRenderer({alpha:true,antialias:true});}
  catch {
    const symbols=['✦','☀','✧','✦','♡','⌂','☆','♡','◇','♪','≈'];
    element.style.cssText='display:grid;place-items:center;font-size:clamp(7rem,26vw,20rem);color:#bd6790';
    return index => {element.textContent=symbols[index];};
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  element.append(renderer.domElement);
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-3.2,3.2,2.9,-2.9,.1,60);
  camera.position.set(0,4.15,10);
  camera.lookAt(0,1.39,0);
  scene.add(new T.HemisphereLight(0xfff9f3,0xca95bd,2.45));
  const key=new T.DirectionalLight(0xfff3df,3.0);
  key.position.set(-3,6,5);
  scene.add(key);
  const rim=new T.DirectionalLight(0xffa9cf,1.3);
  rim.position.set(4,3,-4);
  scene.add(rim);
  const world=group(scene);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let people=[], start=0, pointer=0, act=()=>{};
  function resize(){
    const {clientWidth:w,clientHeight:h}=element;
    if(!w || !h) return;
    renderer.setSize(w,h,false);
    const width=Math.max(3.15,2.65*w/h);
    camera.left=-width; camera.right=width;
    camera.top=width*h/w; camera.bottom=-camera.top;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(element);
  element.addEventListener('pointermove',e=>{
    const rect=element.getBoundingClientRect();
    pointer=((e.clientX-rect.left)/rect.width-.5)*.31;
  });
  element.addEventListener('pointerleave',()=>{pointer=0;});
  renderer.setAnimationLoop(time=>{
    if (document.hidden) return;
    const t=(time-start)/1000;
    world.rotation.y=reduced.matches?0:world.rotation.y+(pointer-world.rotation.y)*.055;
    people.forEach((person,i)=>{
      const {body,head,arms,x,y,turn}=person;
      body.position.setX(x);
      body.position.setY(y);
      body.rotation.set(0,turn,0);
      head.rotation.set(0,0,0);
      arms.forEach(({joint,angle})=>joint.rotation.set(0,0,angle));

    });
    if (!reduced.matches) act(t);
    renderer.render(scene,camera);
  });
  return index=>{
    const unique=new Set();
    world.traverse(o=>{if (o.isMesh && o.geometry!==sphere && o.geometry!==box) unique.add(o.geometry);});
    unique.forEach(geometry=>geometry.dispose());
    world.clear();
    const platform=disc(world,index===8?0xd4b8ea:pink,0,-.15,0,2.77,.28);
    platform.scale.z=.69;
    const trim=disc(world,index===8?0xe3cdef:0xffd2df,0,-.023,0,2.76,.065);
    trim.scale.z=.69;
    const props=group(world);
    scenes[index].props(props);
    people=scenes[index].people.map(spec=>{
      blob(world,0xd89ab8,spec[1],.017,spec[2],.41,.019,.24);
      return figure(world,...spec);
    });
    act=stageActions(index,world,props,people);
    if(index===9 && reduced.matches) act(0);
    start=performance.now();
    resize();
  };
}
