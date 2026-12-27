import React from "react";
import {AbsoluteFill, Audio, Sequence, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {FONTS,C} from "./theme";
import captions from "./captions.json";
type Child={children:React.ReactNode};
type Style=React.CSSProperties;
const easing=Easing.bezier(.16,1,.3,1);
const clamp={extrapolateLeft:"clamp",extrapolateRight:"clamp"} as const;
const Ar:React.FC<Child&{size?:number;color?:string;style?:Style}>=({children,size=116,color=C.text,style})=>(
  <div dir="rtl" lang="ar" style={{fontFamily:FONTS.arabic,fontSize:size,fontWeight:700,lineHeight:1.52,letterSpacing:"normal",textAlign:"center",color,...style}}>{children}</div>
);
const H:React.FC<Child&{size?:number;color?:string}>=({children,size=76,color=C.text})=>(
  <div style={{fontSize:size,fontWeight:800,lineHeight:1.10,textAlign:"center",color,letterSpacing:-1}}>{children}</div>
);
const Sub:React.FC<Child&{size?:number;color?:string;weight?:number}>=({children,size=39,color=C.muted,weight=500})=>(
  <div style={{fontSize:size,fontWeight:weight,lineHeight:1.40,textAlign:"center",color}}>{children}</div>
);
const Kicker:React.FC<Child>=({children})=><div style={{fontSize:30,fontWeight:700,letterSpacing:1.8,color:C.gold,textAlign:"center"}}>{children}</div>;
const Panel:React.FC<Child&{color?:string;style?:Style}>=({children,color=C.border,style})=>(
  <div style={{width:"100%",background:"linear-gradient(155deg,rgba(18,54,62,.96),rgba(8,30,35,.98))",border:"2px solid "+color,borderRadius:35,padding:"28px 32px",boxSizing:"border-box",...style}}>{children}</div>
);
const Scene:React.FC<Child&{gap?:number}>=({children,gap=31})=>{
  const frame=useCurrentFrame(),{fps}=useVideoConfig();
  return <div style={{position:"absolute",left:88,right:88,top:183,bottom:430,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap,fontFamily:FONTS.sans,
  opacity:interpolate(frame,[0,.27*fps],[.55,1],{...clamp,easing}),translate:interpolate(frame,[0,.45*fps],["0px 25px","0px 0px"],{...clamp,easing})}}>{children}</div>
};
const Reveal:React.FC<Child&{delay?:number;style?:Style}>=({children,delay=0,style})=>{
  const frame=useCurrentFrame(),{fps}=useVideoConfig();
  return <div style={{width:"100%",opacity:interpolate(frame,[delay*fps,(delay+.34)*fps],[0,1],{...clamp,easing}),translate:interpolate(frame,[delay*fps,(delay+.45)*fps],["0px 36px","0px 0px"],{...clamp,easing}),...style}}>{children}</div>
};
const Pill:React.FC<Child&{color?:string;size?:number}>=({children,color=C.gold,size=31})=>
  <div style={{borderRadius:999,background:color,color:C.ink,padding:"12px 20px",fontSize:size,fontWeight:800,lineHeight:1.15,textAlign:"center"}}>{children}</div>;
const Background:React.FC=()=>{
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  return <AbsoluteFill style={{fontFamily:FONTS.sans,background:"linear-gradient(152deg,#06171D 0%,#10383C 54%,#061319 100%)",overflow:"hidden"}}>
    <div style={{position:"absolute",width:1120,height:1120,top:-490,right:-355,borderRadius:"50%",background:"radial-gradient(circle,rgba(80,216,176,.21),transparent 69%)",translate:`0px ${28*Math.sin(f/fps/5)}px`}}/>
    <div style={{position:"absolute",width:1100,height:1100,left:-695,bottom:-125,borderRadius:"50%",background:"radial-gradient(circle,rgba(229,185,92,.19),transparent 70%)"}}/>
    <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(135deg,rgba(229,185,92,.065) 1px,transparent 1px),linear-gradient(45deg,rgba(229,185,92,.065) 1px,transparent 1px)",backgroundSize:"124px 124px",opacity:.75}}/>
    <div style={{position:"absolute",inset:34,border:"1.5px solid rgba(229,185,92,.20)",borderRadius:38}}/>
  </AbsoluteFill>
};
const Sentence:React.FC<{m:string;k:string;translation:string;size?:number;active?:"m"|"k"|"both"}>=({m,k,translation,size=108,active="both"})=>(
  <Panel color={C.gold+"88"} style={{padding:"32px 22px 29px",textAlign:"center"}}>
    <div dir="rtl" lang="ar" style={{display:"flex",justifyContent:"center",alignItems:"center",gap:14,flexWrap:"wrap",fontFamily:FONTS.arabic,fontSize:size,fontWeight:700,lineHeight:1.55,letterSpacing:"normal"}}>
      <span style={{color:active==="k"?C.text:C.mint,background:active==="k"?"transparent":C.mint+"16",padding:"0 12px",borderRadius:22}}>{m}</span>
      <span style={{color:active==="m"?C.text:C.gold,background:active==="m"?"transparent":C.gold+"16",padding:"0 12px",borderRadius:22}}>{k}</span>
    </div>
    <Sub size={36}>{translation}</Sub>
  </Panel>
);
const Role:React.FC<{word:string;role:"MUBTADA"|"KHABAR";sign:string;detail?:string;active?:boolean;size?:number}>=({word,role,sign,detail,active=true,size=98})=>{
  const color=role==="MUBTADA"?C.mint:C.gold;
  return <Panel color={active?color+"BB":C.border+"77"} style={{flex:1,padding:"22px 17px",display:"flex",flexDirection:"column",alignItems:"center",gap:7,background:active?color+"12":C.panel}}>
    <div style={{fontSize:31,fontWeight:800,color}}>{role}</div><Ar size={size} color={active?color:C.text}>{word}</Ar><div style={{width:"100%"}}><Pill color={color} size={29}>{sign}</Pill></div>{detail&&<Sub size={27}>{detail}</Sub>}
  </Panel>
};
const Pair:React.FC<{m:string;k:string;ms:string;ks:string;md?:string;kd?:string;active?:"m"|"k"|"both";size?:number}>=({m,k,ms,ks,md,kd,active="both",size=94})=>
  <div style={{width:"100%",display:"flex",gap:18,alignItems:"stretch"}}>
    <Role word={k} role="KHABAR" sign={ks} detail={kd} active={active!=="m"} size={size}/>
    <Role word={m} role="MUBTADA" sign={ms} detail={md} active={active!=="k"} size={size}/>
  </div>;
const Note:React.FC<Child&{color?:string}>=({children,color=C.gold})=><div style={{width:"100%",borderLeft:"6px solid "+color,borderRadius:23,padding:"18px 24px",background:color+"12",color,fontFamily:FONTS.sans,fontSize:36,fontWeight:600,lineHeight:1.35,textAlign:"center",boxSizing:"border-box"}}>{children}</div>;

const Intro:React.FC=()=> <Scene gap={27}><Kicker>LANJUTAN ILMU I‘RAB</Kicker><H size={80}>Dari teori ke kalimat</H>
  <Reveal delay={.2}><Panel style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 28px"}}><Sub size={35} weight={700}>Tanda asli</Sub><Ar size={103} color={C.gold}>ـُ  ـَ  ـِ</Ar></Panel></Reveal>
  <Reveal delay={1.0}><Panel style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 28px"}}><Sub size={35} weight={700}>Tanda pengganti</Sub><Ar size={103} color={C.mint}>ا  ي  و</Ar></Panel></Reveal>
  <Reveal delay={3.0}><Sentence m="الطَّالِبُ" k="مُجْتَهِدٌ" translation="Sekarang kita praktikkan." size={100}/></Reveal></Scene>;
const Question:React.FC=()=> <Scene gap={31}><Kicker>PERTANYAAN HARI INI</Kicker><H size={77}>Kenapa sama-sama rafa‘?</H>
  <Reveal><Sentence m="الطَّالِبُ" k="مُجْتَهِدٌ" translation="Siswa itu rajin." size={115}/></Reveal>
  <Reveal delay={1.6}><div style={{display:"flex",gap:22}}><Panel color={C.gold+"88"} style={{flex:1,padding:23}}><Ar size={94} color={C.gold}>مُجْتَهِدٌ</Ar><Pill>RAFA‘</Pill></Panel><Panel color={C.mint+"88"} style={{flex:1,padding:23}}><Ar size={94} color={C.mint}>الطَّالِبُ</Ar><Pill color={C.mint}>RAFA‘</Pill></Panel></div></Reveal>
  <Reveal delay={3.5}><Note>Fungsinya berbeda, tetapi i‘rabnya sama.</Note></Reveal></Scene>;
const Nominal:React.FC=()=> <Scene><Kicker>JAWABANNYA</Kicker><H>Jumlah Ismiyah</H><Reveal delay={.35}><Panel color={C.gold+"88"}><Ar size={129} color={C.gold}>الْجُمْلَةُ الِاسْمِيَّةُ</Ar><Sub size={42}>Kalimat nominal</Sub></Panel></Reveal>
  <Reveal delay={2.2}><Panel color={C.mint+"88"}><Ar size={120} color={C.mint}>اِسْمٌ</Ar><Sub size={40}>Diawali dengan isim</Sub></Panel></Reveal></Scene>;
const Pillars:React.FC=()=> <Scene gap={33}><Kicker>DUA PILAR UTAMA</Kicker><H size={81}>Mubtada &amp; Khabar</H>
  <Reveal><Pair m="مُبْتَدَأٌ" k="خَبَرٌ" ms="RAFA‘" ks="RAFA‘" md="Yang dibicarakan" kd="Informasi" size={111}/></Reveal>
  <Reveal delay={3.4}><Panel color={C.gold+"AA"} style={{textAlign:"center",padding:"30px 24px"}}><H size={56} color={C.gold}>Sama-sama rafa‘</H><Sub size={34}>Pada susunan dasar, sebelum amil nasikh.</Sub></Panel></Reveal></Scene>;
const Mubtada:React.FC=()=> <Scene><Kicker>PILAR PERTAMA</Kicker><H color={C.mint}>Mubtada</H><Panel color={C.mint+"99"}><Ar size={158} color={C.mint}>مُبْتَدَأٌ</Ar><Sub size={48} color={C.text} weight={700}>Subjek yang dibicarakan</Sub></Panel>
  <Reveal delay={2.8}><Note color={C.mint}>Biasanya berupa isim ma‘rifah, di awal kalimat.</Note></Reveal></Scene>;
const Khabar:React.FC=()=> <Scene><Kicker>PILAR KEDUA</Kicker><H color={C.gold}>Khabar</H><Panel color={C.gold+"99"}><Ar size={158} color={C.gold}>خَبَرٌ</Ar><Sub size={48} color={C.text} weight={700}>Informasi tentang mubtada</Sub></Panel>
  <Reveal delay={2.1}><Note>Makna menjadi kalimat yang utuh.</Note></Reveal></Scene>;
const Classic:React.FC=()=> <Scene gap={40}><Kicker>CONTOH KLASIK</Kicker><H size={70}>Ad-dīnu<br/>al-mu‘āmalah</H><Reveal delay={.3}><Sentence m="الدِّينُ" k="الْمُعَامَلَةُ" translation="Agama adalah muamalah." size={114}/></Reveal><Sub size={43}>Mubtada + Khabar</Sub></Scene>;
const Breakdown:React.FC=()=>{
  const f=useCurrentFrame(),{fps}=useVideoConfig();const active=f<3.288*fps?"m":"k";
  return <Scene><Kicker>BEDAH I‘RAB</Kicker><H size={70}>Dhammah dan dhammah</H><Sentence m="الدِّينُ" k="الْمُعَامَلَةُ" translation="Kedua kata marfū‘." active={active} size={112}/>
  <Reveal delay={.25}><Pair m="الدِّينُ" k="الْمُعَامَلَةُ" ms="DHAMMAH" ks="DHAMMAH" active={active} size={95}/></Reveal><Note color={active==="m"?C.mint:C.gold}>{active==="m"?"Ad-dīnu: mubtada marfū‘.":"Al-mu‘āmalah: khabar marfū‘."}</Note></Scene>
};
const Forms:React.FC=()=> <Scene gap={25}><Kicker>KAITAN EPISODE SEBELUMNYA</Kicker><H>Bentuk berubah</H><Sub size={40}>Tanda rafa‘ ikut menyesuaikan</Sub>
  <Reveal delay={.4}><Panel style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 28px"}}><div><div style={{fontSize:40,fontWeight:800,color:C.text}}>Mufrad</div><Sub size={29}>Dhammah</Sub></div><Ar size={105} color={C.gold}>ـُ</Ar></Panel></Reveal>
  <Reveal delay={2.0}><Panel style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 28px"}}><div><div style={{fontSize:40,fontWeight:800,color:C.text}}>Mutsanna</div><Sub size={29}>Alif</Sub></div><Ar size={105} color={C.gold}>ا</Ar></Panel></Reveal>
  <Reveal delay={3.7}><Panel style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 28px"}}><div><div style={{fontSize:36,fontWeight:800,color:C.text}}>Jamak mudzakkar salim</div><Sub size={29}>Wawu</Sub></div><Ar size={105} color={C.gold}>و</Ar></Panel></Reveal>
</Scene>;
const Single:React.FC=()=> <Scene gap={28}><Kicker>BENTUK MUFRAD</Kicker><H>Dhammah</H><Sentence m="الطَّالِبُ" k="مُجْتَهِدٌ" translation="Seorang siswa rajin." size={112}/>
  <Reveal delay={.65}><Pair m="الطَّالِبُ" k="مُجْتَهِدٌ" ms="DHAMMAH" ks="DHAMMAH" size={93}/></Reveal><Sub size={34}>Kedua kata berbentuk mufrad.</Sub></Scene>;
const Dual:React.FC=()=> <Scene gap={29}><Kicker>BENTUK MUTSANNA</Kicker><H>Alif</H><Sentence m="الطَّالِبَانِ" k="مُجْتَهِدَانِ" translation="Dua siswa itu rajin." size={105}/>
  <Reveal delay={.85}><Pair m="الطَّالِبَانِ" k="مُجْتَهِدَانِ" ms="ALIF" ks="ALIF" size={91}/></Reveal><Note>Rafa‘ dengan alif, karena keduanya mutsanna.</Note></Scene>;
const Plural:React.FC=()=> <Scene gap={26}><Kicker>BENTUK JAMAK</Kicker><H size={76}>Tanda rafa‘ berbeda</H><Sentence m="الطُّلَّابُ" k="مُجْتَهِدُونَ" translation="Para siswa itu rajin." size={106}/>
  <Reveal delay={.65}><Pair m="الطُّلَّابُ" k="مُجْتَهِدُونَ" ms="DHAMMAH" ks="WAWU" md="Jamak taksir" kd="Jamak mudzakkar salim" size={88}/></Reveal>
  <Reveal delay={3.6}><Note>Sama-sama rafa‘, tetapi tandanya berbeda.</Note></Reveal></Scene>;
const NonHuman:React.FC=()=> <Scene gap={26}><Kicker>CATATAN PENTING</Kicker><H>Jamak taksir</H><Sub size={40}>Untuk benda tak berakal</Sub>
  <Reveal delay={.4}><Panel color={C.mint+"99"} style={{padding:"19px 22px"}}><Ar size={133} color={C.mint}>الْأَشْجَارُ</Ar><Sub>Pohon-pohon</Sub></Panel></Reveal>
  <Reveal delay={2.2}><Panel style={{padding:"19px 22px"}}><Ar size={133} color={C.mint}>الشَّوَارِعُ</Ar><Sub>Jalan-jalan</Sub></Panel></Reveal></Scene>;
const Feminine:React.FC=()=> <Scene gap={39}><Kicker>KESESUAIAN MUANNATS</Kicker><H size={81}>Khabar tunggal</H><Panel color={C.gold+"99"}><Ar size={125} color={C.gold}>مُفْرَدٌ مُؤَنَّثٌ</Ar><Sub size={44} color={C.text}>Mufrad muannats</Sub></Panel><Note>Khabar sering berbentuk tunggal perempuan meski mubtadanya jamak.</Note></Scene>;
const Trees:React.FC=()=> <Scene gap={28}><Kicker>CONTOH PRAKTIS</Kicker><H size={74}>Al-asyjāru katsīratun</H><Sentence m="الْأَشْجَارُ" k="كَثِيرَةٌ" translation="Pohon-pohon itu banyak." size={112}/>
  <Reveal delay={.6}><Pair m="الْأَشْجَارُ" k="كَثِيرَةٌ" ms="JAMAK TAKSIR" ks="MUFRAD MUANNATS" size={95}/></Reveal></Scene>;
const Recap:React.FC=()=> <Scene gap={28}><Kicker>MURAJAAH</Kicker><H size={76}>Makin kebayang?</H><Panel color={C.gold+"88"} style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"30px 20px",gap:14}}><div style={{width:140,height:210,background:C.gold,clipPath:"polygon(0 0,100% 0,100% 100%,50% 77%,0 100%)"}}/><H size={57} color={C.gold}>Simpan</H><Sub size={38}>Bahan murajaah ketika membaca kitab.</Sub></Panel></Scene>;
const Exercise:React.FC=()=> <Scene gap={32}><Kicker>LATIHAN SINGKAT</Kicker><H size={82}>Coba sendiri!</H><Panel color={C.gold+"99"}><div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:25}}><Ar size={112} color={C.gold}>خَبَرٌ</Ar><div style={{fontSize:77,fontWeight:700,color:C.text}}>+</div><Ar size={112} color={C.mint}>مُبْتَدَأٌ</Ar></div><Sub size={42}>Buat satu contoh versimu.</Sub></Panel><Reveal delay={2}><Note>Tulis di komentar dan tag teman ngajimu.</Note></Reveal></Scene>;
const Next:React.FC=()=> <Scene gap={39}><Kicker>EPISODE BERIKUTNYA</Kicker><H size={80}>Saat ‘amil masuk</H><Panel color={C.gold+"99"}><Ar size={170} color={C.gold}>عَامِلٌ</Ar><Sub size={50} color={C.text}>‘Amil</Sub></Panel><Reveal delay={1.15}><Note>Apa yang berubah dari susunan ini?</Note></Reveal></Scene>;

const Chrome:React.FC=()=>{
  const frame=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig();const ms=frame/fps*1000;
  const current=captions.find(c=>ms>=c.startMs&&ms<c.endMs);
  const section=ms<11876?"PENGANTAR":ms<38032?"JUMLAH ISMIYAH":ms<50342?"BEDAH I‘RAB":ms<74327?"TANDA RAFA‘":ms<89425?"CATATAN PENTING":"LATIHAN";
  return <AbsoluteFill style={{fontFamily:FONTS.sans,pointerEvents:"none"}}>
    <div style={{position:"absolute",top:72,left:88,right:88,display:"flex",alignItems:"center",justifyContent:"space-between",gap:18}}><div style={{fontSize:30,fontWeight:800,color:C.gold,letterSpacing:1.2}}>ILMU NAHWU</div><div style={{fontSize:25,fontWeight:700,color:C.muted}}>{section}</div></div>
    <div style={{position:"absolute",top:132,left:88,right:88,height:2,background:C.border+"88"}}/>
    <div style={{position:"absolute",left:86,right:86,bottom:134,minHeight:174,padding:"26px 34px",borderRadius:29,boxSizing:"border-box",background:"rgba(4,15,19,.95)",border:"1.5px solid "+C.gold+"55",display:"flex",alignItems:"center",justifyContent:"center"}}>
      {current&&<div style={{fontSize:current.text.length>85?37:41,lineHeight:1.35,whiteSpace:"pre-line",fontWeight:600,color:C.text,textAlign:"center"}}>{current.text}</div>}
    </div>
    <div style={{position:"absolute",left:88,right:88,bottom:83,height:8,borderRadius:8,background:"#FFFFFF25",overflow:"hidden"}}><div style={{width:`${Math.min(100,frame/(durationInFrames-1)*100)}%`,height:"100%",background:"linear-gradient(90deg,#50D8B0,#E5B95C)",borderRadius:8}}/></div>
  </AbsoluteFill>
};
export const MubtadaVideo:React.FC=()=>{
  const {fps,durationInFrames}=useVideoConfig();
  return <AbsoluteFill>
    <Background/><Audio src={staticFile("narration.mp3")}/>
    <Sequence name="Dari teori ke kalimat" from={0} durationInFrames={Math.round(6.416*fps)}><Intro/></Sequence>
    <Sequence name="Kenapa sama-sama rafa" from={Math.round(6.416*fps)} durationInFrames={Math.round(11.876*fps)-Math.round(6.416*fps)}><Question/></Sequence>
    <Sequence name="Jumlah ismiyah" from={Math.round(11.876*fps)} durationInFrames={Math.round(19.412*fps)-Math.round(11.876*fps)}><Nominal/></Sequence>
    <Sequence name="Dua pilar" from={Math.round(19.412*fps)} durationInFrames={Math.round(26.062*fps)-Math.round(19.412*fps)}><Pillars/></Sequence>
    <Sequence name="Mubtada" from={Math.round(26.062*fps)} durationInFrames={Math.round(32.889*fps)-Math.round(26.062*fps)}><Mubtada/></Sequence>
    <Sequence name="Khabar" from={Math.round(32.889*fps)} durationInFrames={Math.round(38.032*fps)-Math.round(32.889*fps)}><Khabar/></Sequence>
    <Sequence name="Contoh ad-dinu" from={Math.round(38.032*fps)} durationInFrames={Math.round(42.838*fps)-Math.round(38.032*fps)}><Classic/></Sequence>
    <Sequence name="Bedah i‘rab" from={Math.round(42.838*fps)} durationInFrames={Math.round(50.342*fps)-Math.round(42.838*fps)}><Breakdown/></Sequence>
    <Sequence name="Bentuk kata" from={Math.round(50.342*fps)} durationInFrames={Math.round(57.809*fps)-Math.round(50.342*fps)}><Forms/></Sequence>
    <Sequence name="Mufrad" from={Math.round(57.809*fps)} durationInFrames={Math.round(61.619*fps)-Math.round(57.809*fps)}><Single/></Sequence>
    <Sequence name="Mutsanna" from={Math.round(61.619*fps)} durationInFrames={Math.round(66.872*fps)-Math.round(61.619*fps)}><Dual/></Sequence>
    <Sequence name="Jamak" from={Math.round(66.872*fps)} durationInFrames={Math.round(74.327*fps)-Math.round(66.872*fps)}><Plural/></Sequence>
    <Sequence name="Jamak taksir tidak berakal" from={Math.round(74.327*fps)} durationInFrames={Math.round(81.86*fps)-Math.round(74.327*fps)}><NonHuman/></Sequence>
    <Sequence name="Mufrad muannats" from={Math.round(81.86*fps)} durationInFrames={Math.round(85.432*fps)-Math.round(81.86*fps)}><Feminine/></Sequence>
    <Sequence name="Contoh pohon" from={Math.round(85.432*fps)} durationInFrames={Math.round(89.425*fps)-Math.round(85.432*fps)}><Trees/></Sequence>
    <Sequence name="Simpan" from={Math.round(89.425*fps)} durationInFrames={Math.round(94.098*fps)-Math.round(89.425*fps)}><Recap/></Sequence>
    <Sequence name="Latihan" from={Math.round(94.098*fps)} durationInFrames={Math.round(99.422*fps)-Math.round(94.098*fps)}><Exercise/></Sequence>
    <Sequence name="Amil berikutnya" from={Math.round(99.422*fps)} durationInFrames={durationInFrames-Math.round(99.422*fps)}><Next/></Sequence>
    <Chrome/>
  </AbsoluteFill>
};
