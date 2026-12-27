import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {FONTS, COLORS, VIDEO} from "./theme";
import {CAPTIONS} from "./captions";

const C={...COLORS, turquoise:"#50D8B0", amber:"#F7BB62", azure:"#6DCEF4", lilac:"#BBA7FF", ink:"#071B20"};
const W=900;
type Role={name:string; ar:string; mark:string; markName:string; color:string; context:string; prefix:string; target:string; translation:string; note:string};
const roles:Role[]=[
  {name:"Rafa‘",ar:"رَفْعٌ",mark:"ـُ",markName:"Dhammah",color:C.turquoise,context:"Pelaku (fā‘il)",prefix:"جَاءَ",target:"الطَّالِبُ",translation:"Murid itu datang.",note:"الطَّالِبُ — sebagai fā‘il, marfū‘."},
  {name:"Nashab",ar:"نَصْبٌ",mark:"ـَ",markName:"Fathah",color:C.amber,context:"Objek (maf‘ūl bih)",prefix:"رَأَيْتُ",target:"الطَّالِبَ",translation:"Aku melihat murid itu.",note:"الطَّالِبَ — sebagai maf‘ūl bih, manshūb."},
  {name:"Jar / Khafadh",ar:"جَرٌّ",mark:"ـِ",markName:"Kasrah",color:C.azure,context:"Khusus isim",prefix:"مَرَرْتُ",target:"بِالطَّالِبِ",translation:"Aku melewati murid itu.",note:"Huruf ب menjadikan isim sesudahnya majrūr."},
  {name:"Jazm",ar:"جَزْمٌ",mark:"ـْ",markName:"Sukun",color:C.lilac,context:"Khusus fi‘il mudhāri‘",prefix:"لَمْ",target:"يَذْهَبْ",translation:"Ia tidak pergi.",note:"لَمْ menjazmkan fi‘il mudhāri‘ sesudahnya."},
];
const fade=(frame:number,from:number,to:number)=>interpolate(frame,[from,to],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
const arStyle:React.CSSProperties={fontFamily:FONTS.arabic,fontWeight:700,lineHeight:1.5,letterSpacing:"normal"};
const arabicRun = /([\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff]+(?:\s+[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff]+)*)/u;
const Mixed:React.FC<{text:string}>=({text})=><>{text.split(arabicRun).map((part,i)=>i%2?<bdi key={i} dir="rtl" lang="ar" style={{...arStyle,fontWeight:700}}>{part}</bdi>:part)}</>;
const Ar:React.FC<{children:React.ReactNode;color?:string;size?:number;style?:React.CSSProperties}>=({children,color=C.text,size=96,style})=><div dir="rtl" lang="ar" style={{...arStyle,color,fontSize:size,textAlign:"center",...style}}>{children}</div>;
const H:React.FC<{children:React.ReactNode;size?:number;color?:string}>=({children,size=76,color=C.text})=><div style={{fontSize:size,fontWeight:800,lineHeight:1.15,textAlign:"center",color}}>{children}</div>;
const Sub:React.FC<{children:React.ReactNode;color?:string;size?:number}>=({children,color=C.textMuted,size=37})=><div style={{fontSize:size,color,fontWeight:500,lineHeight:1.42,textAlign:"center"}}>{children}</div>;
const Kicker:React.FC<{children:React.ReactNode;color?:string}>=({children,color=C.gold})=><div style={{fontSize:28,fontWeight:700,color,letterSpacing:2,textAlign:"center"}}>{children}</div>;
const Panel:React.FC<{children:React.ReactNode;color?:string;style?:React.CSSProperties}>=({children,color=C.border,style})=><div style={{width:"100%",background:"rgba(11,32,39,.92)",border:"2px solid "+color,borderRadius:32,padding:"28px 34px",boxSizing:"border-box",...style}}>{children}</div>;
const Scene:React.FC<{children:React.ReactNode;gap?:number}>=({children,gap=30})=>{
  const frame=useCurrentFrame();const {fps}=useVideoConfig();
  const enter=spring({frame,fps,config:{damping:17,stiffness:100,mass:.8}});
  return <div style={{position:"absolute",left:90,right:90,top:200,bottom:330,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap,fontFamily:FONTS.sans,opacity:fade(frame,0,10),transform:"translateY("+((1-enter)*24)+"px)"}}>{children}</div>;
};
const Background:React.FC=()=>{
  const frame=useCurrentFrame();
  const gl=Math.sin(frame/120)*30;
  return <AbsoluteFill style={{background:"linear-gradient(155deg,#07171d 0%,#102f34 62%,#06171b 100%)",overflow:"hidden"}}>
    <div style={{position:"absolute",width:1100,height:1100,top:-480,right:-300,borderRadius:"50%",background:"radial-gradient(circle,rgba(90,196,164,.19),transparent 67%)",transform:"translateY("+gl+"px)"}}/>
    <div style={{position:"absolute",width:1000,height:1000,bottom:-120,left:-600,borderRadius:"50%",background:"radial-gradient(circle,rgba(221,172,88,.18),transparent 68%)"}}/>
    <svg width="1080" height="1920" style={{position:"absolute",opacity:.075}}><defs><pattern id="geometric" width="120" height="120" patternUnits="userSpaceOnUse"><g fill="none" stroke="#edc687" strokeWidth="1.4" transform="translate(60 60)"><rect x="-30" y="-30" width="60" height="60"/><rect x="-30" y="-30" width="60" height="60" transform="rotate(45)"/><circle r="18"/></g></pattern></defs><rect width="1080" height="1920" fill="url(#geometric)"/></svg>
    <div style={{position:"absolute",inset:35,border:"1px solid rgba(238,193,114,.20)",borderRadius:34}}/>
  </AbsoluteFill>;
};
const previous=[{label:"ISIM",ar:"اِسْمٌ",color:C.turquoise},{label:"FI‘IL",ar:"فِعْلٌ",color:C.amber},{label:"HARF",ar:"حَرْفٌ",color:C.azure}];
const Hook:React.FC=()=>{
  const f=useCurrentFrame();const {fps}=useVideoConfig();const active=Math.max(0,Math.min(2,Math.floor((f-135)/58)));
  return <Scene gap={32}>
    <Kicker>NAHWU · LANJUTAN</Kicker>
    {f<145?<><H size={82}>Sudah kenal tiga jenis kata?</H><div style={{display:"flex",gap:16,width:"100%"}}>{previous.map((x,i)=><div key={x.label} style={{flex:1,background:C.bgCard,border:"2px solid "+x.color+"77",borderRadius:27,padding:"23px 9px",opacity:fade(f,i*12,i*12+15),transform:"translateY("+(1-spring({frame:Math.max(0,f-i*12),fps,config:{damping:14}}))*34+"px)"}}><Ar size={76} color={x.color}>{x.ar}</Ar><div style={{fontSize:32,fontWeight:700,textAlign:"center",color:C.text}}>{x.label}</div></div>)}</div><Sub>Sekarang, perhatikan harakat akhirnya.</Sub></>:<>
    <H size={79}>Kenapa harakat akhir bisa berubah?</H>
    <div style={{display:"flex",flexDirection:"column",gap:14,width:"100%"}}>
    {["الطَّالِبُ","الطَّالِبَ","الطَّالِبِ"].map((w,i)=><Panel key={w} color={active===i?roles[i].color:C.border} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 30px",background:active===i?roles[i].color+"22":C.bgCard,transform:"scale("+(active===i?1.025:1)+")"}}>
      <div style={{display:"flex",alignItems:"center",gap:18}}><Ar size={77} color={roles[i].color}>{roles[i].mark}</Ar><div style={{fontSize:32,fontWeight:700,color:C.text}}>{roles[i].markName}</div></div><Ar size={100} color={active===i?roles[i].color:C.text}>{w}</Ar>
    </Panel>)}</div>
    <Sub color={C.gold}>Hurufnya sama. Harakat akhirnya berbeda.</Sub>
    </>}
  </Scene>;
};
const Definition:React.FC=()=>{
  const f=useCurrentFrame();
  const list=f>=194;
  return <Scene gap={24}>
    <Kicker>APA ITU I‘RAB?</Kicker>
    <Ar size={154} color={C.gold}>الإِعْرَابُ</Ar>
    {!list?<><H size={60}>Perubahan akhir kata karena ‘āmil</H><div style={{display:"flex",alignItems:"center",gap:22,width:"100%"}}><Panel color={C.gold+"77"} style={{flex:1,padding:"18px 12px"}}><Ar size={77} color={C.gold}>عَامِلٌ</Ar><Sub size={28}>Pengaruh</Sub></Panel><div style={{fontSize:58,color:C.gold,fontWeight:700}}>→</div><Panel color={C.turquoise+"77"} style={{flex:1,padding:"18px 12px"}}><Ar size={70} color={C.turquoise}>آخِرُ الكَلِمَةِ</Ar><Sub size={28}>Akhir kata</Sub></Panel></div><Sub>Perhatikan pengaruhnya, bukan hanya bentuk tulisan.</Sub></>:<>
      <H size={70}>Empat macam i‘rab</H>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,width:"100%"}}>{roles.map((r,i)=><Panel key={r.name} color={r.color+"66"} style={{padding:"18px 12px",opacity:fade(f,194+i*15,207+i*15),transform:"translateY("+((1-fade(f,194+i*15,207+i*15))*18)+"px)"}}><Ar size={86} color={r.color}>{r.ar}</Ar><div style={{textAlign:"center",fontSize:34,fontWeight:700,color:C.text}}>{r.name}</div></Panel>)}</div>
    </>}
  </Scene>;
};
const RolesIntro:React.FC=()=> <Scene gap={32}><Kicker>EMPAT MACAM I‘RAB</Kicker><H size={74}>Ibarat jabatan dalam kalimat</H><div style={{width:"100%",display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>{roles.map(r=><Panel key={r.name} color={r.color+"77"} style={{padding:"18px 14px"}}><Ar size={78} color={r.color}>{r.ar}</Ar><div style={{fontWeight:800,fontSize:30,textAlign:"center",color:C.text}}>{r.name}</div></Panel>)}</div><Sub>Kenali fungsi dan tanda aslinya.</Sub></Scene>;
const RoleFocus:React.FC<{index:number}>=({index})=>{
  const r=roles[index];const f=useCurrentFrame();const {fps}=useVideoConfig();
  const pop=spring({frame:Math.max(0,f-12),fps,config:{damping:16,stiffness:120}});
  return <Scene gap={24}>
    <div style={{width:"100%",display:"flex",gap:12}}>{roles.map((q,i)=><div key={q.name} style={{height:8,borderRadius:99,flex:1,background:i===index?r.color:i<index?q.color+"77":"#FFFFFF22"}}/>)}</div>
    <Kicker color={r.color}>TANDA ASLI</Kicker>
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:26,width:"100%"}}><Ar size={130} color={r.color}>{r.ar}</Ar><div style={{width:2,height:84,background:r.color+"69"}}/><div style={{fontSize:65,fontWeight:800,color:C.text,textAlign:"left",lineHeight:1.13,maxWidth:450}}>{r.name}</div></div>
    <Panel color={r.color+"99"} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:26,padding:"10px 30px",transform:"scale("+(0.95+pop*.05)+")"}}>
      <Ar size={160} color={r.color}>{r.mark}</Ar><div><div style={{fontSize:44,fontWeight:800,color:C.text}}>{r.markName}</div><div style={{fontSize:30,color:C.textMuted,fontWeight:500}}>Tanda asal</div></div>
    </Panel>
    <Sub size={39} color={r.color}>{r.context}</Sub>
    <Panel color={r.color+"77"} style={{padding:"28px 18px",opacity:fade(f,8,23)}}>
      <div dir="rtl" lang="ar" style={{...arStyle,fontSize:index===2?96:110,textAlign:"center",display:"flex",justifyContent:"center",alignItems:"center",gap:20,flexWrap:"wrap",color:C.text}}>
        <span>{r.prefix}</span><span style={{color:r.color,background:r.color+"14",padding:"0px 16px",borderRadius:22}}>{r.target}</span>
      </div><Sub size={36}>{r.translation}</Sub>
    </Panel>
    <Sub size={32}><Mixed text={r.note}/></Sub>
  </Scene>;
};
const Compare:React.FC=()=>{
  const f=useCurrentFrame();const reveal=f>=85;const check=f>=185;
  return <Scene gap={22}><Kicker color={C.gold}>JANGAN TERKECOH</Kicker><H size={70}>Tidak semua kata berubah</H>
    <Panel color={C.turquoise+"88"} style={{padding:"18px 25px"}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><Ar size={92} color={C.turquoise}>مُعْرَبٌ</Ar><div style={{textAlign:"right"}}><div style={{fontSize:38,color:C.turquoise,fontWeight:800}}>Mu‘rab</div><div style={{fontSize:30,color:C.textMuted}}>Akhirnya berubah</div></div></div><div style={{display:"flex",justifyContent:"space-evenly",gap:7,borderTop:"1px solid "+C.border,paddingTop:5}}>{["الطَّالِبُ","الطَّالِبَ","الطَّالِبِ"].map((s,i)=><Ar key={s} size={72} color={roles[i].color}>{s}</Ar>)}</div></Panel>
    {reveal&&<Panel color={C.amber+"88"} style={{padding:"18px 25px",opacity:fade(f,85,105)}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><Ar size={92} color={C.amber}>مَبْنِيٌّ</Ar><div style={{textAlign:"right"}}><div style={{fontSize:38,color:C.amber,fontWeight:800}}>Mabni</div><div style={{fontSize:30,color:C.textMuted}}>Bentuk akhir tetap</div></div></div><div style={{display:"flex",justifyContent:"space-evenly",gap:7,borderTop:"1px solid "+C.border,paddingTop:5}}>{[0,1,2].map(i=><Ar key={i} size={72} color={C.amber}>هَذَا</Ar>)}</div></Panel>}
    {check&&<div style={{width:"100%",opacity:fade(f,185,199),background:"#E5B95C20",border:"2px solid "+C.gold+"88",borderRadius:26,padding:"20px 26px",textAlign:"center"}}><div style={{fontSize:39,fontWeight:800,color:C.gold}}>Cek dulu jenis katanya.</div><Sub size={32}>Mu‘rab atau mabni?</Sub></div>}
  </Scene>;
};
const Challenge:React.FC=()=>{
  const f=useCurrentFrame();const showCTA=f>=350;
  return <Scene gap={28}><Kicker>GILIRAN KAMU</Kicker><H size={73}>Mana yang paling bikin salah baca?</H>
  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",width:"100%",gap:18}}>{roles.map((r,i)=><Panel key={r.name} color={r.color+"77"} style={{textAlign:"center",padding:"16px 14px",opacity:fade(f,i*10,i*10+15)}}><Ar size={82} color={r.color}>{r.mark}</Ar><div style={{fontSize:35,fontWeight:800,color:r.color}}>{r.name}</div><div style={{fontSize:26,color:C.textMuted,marginTop:4}}>{r.markName}</div></Panel>)}</div>
  <div style={{width:"100%",padding:"24px 18px",background:"linear-gradient(90deg,#E6B968,#D79A43)",color:C.ink,borderRadius:25,textAlign:"center",fontSize:38,fontWeight:800}}>Tulis jawaban di komentar</div>
  {showCTA&&<div style={{opacity:fade(f,350,369),display:"flex",justifyContent:"center",gap:22,width:"100%",fontSize:29,fontWeight:700,color:C.textMuted}}>{["Simpan","Bagikan","Ikuti"].map(s=><div key={s} style={{padding:"9px 23px",border:"1.5px solid "+C.border,borderRadius:18}}>{s}</div>)}</div>}
  </Scene>;
};
const boundaries=[0,357,807,1446,1865,2376] as const;
const Chrome:React.FC=()=>{
  const f=useCurrentFrame();const sec=f/VIDEO.fps;const current=CAPTIONS.find(([a,b])=>sec>=a&&sec<b);
  const chapter=f<boundaries[1]?"PENGANTAR":f<boundaries[2]?"DEFINISI":f<boundaries[3]?"EMPAT MACAM":f<boundaries[4]?"MU‘RAB & MABNI":"LATIHAN";
  return <AbsoluteFill style={{fontFamily:FONTS.sans,pointerEvents:"none"}}>
    <div style={{position:"absolute",top:68,left:90,right:90,display:"flex",justifyContent:"space-between",alignItems:"center",gap:18}}>
      <div style={{fontSize:29,fontWeight:800,color:C.gold,letterSpacing:1.1}}>ILMU NAHWU</div><div style={{fontSize:24,fontWeight:700,color:C.textMuted,textAlign:"right"}}>{chapter}</div>
    </div>
    <div style={{position:"absolute",top:125,left:90,right:90,height:2,background:"#B7D4CB36"}}/>
    {current&&<div style={{position:"absolute",left:88,right:88,bottom:105,padding:"22px 30px",borderRadius:24,background:"rgba(4,15,18,.95)",border:"1px solid rgba(229,185,92,.38)",boxSizing:"border-box",textAlign:"center",fontSize:current[2].length>88?34:38,lineHeight:1.38,fontWeight:600,color:C.text}}>
      <Mixed text={current[2]}/>
    </div>}
    <div style={{position:"absolute",bottom:65,left:90,right:90,height:7,borderRadius:6,background:"#FFFFFF24",overflow:"hidden"}}><div style={{width:(f/(VIDEO.durationInFrames-1)*100)+"%",height:"100%",background:"linear-gradient(90deg,#50D8B0,#E5B95C)",borderRadius:6}}/></div>
  </AbsoluteFill>;
};
export const IrabVideo:React.FC=()=> <AbsoluteFill>
  <Background/>
  <Audio src={staticFile("narration.mp3")}/>
  <Sequence from={0} durationInFrames={357} name="Hook"><Hook/></Sequence>
  <Sequence from={357} durationInFrames={450} name="Definisi i‘rab"><Definition/></Sequence>
  <Sequence from={807} durationInFrames={98} name="Empat peran"><RolesIntro/></Sequence>
  <Sequence from={905} durationInFrames={122} name="Rafa‘"><RoleFocus index={0}/></Sequence>
  <Sequence from={1027} durationInFrames={150} name="Nashab"><RoleFocus index={1}/></Sequence>
  <Sequence from={1177} durationInFrames={109} name="Jar"><RoleFocus index={2}/></Sequence>
  <Sequence from={1286} durationInFrames={160} name="Jazm"><RoleFocus index={3}/></Sequence>
  <Sequence from={1446} durationInFrames={419} name="Mu‘rab dan mabni"><Compare/></Sequence>
  <Sequence from={1865} durationInFrames={511} name="Latihan dan CTA"><Challenge/></Sequence>
  <Chrome/>
</AbsoluteFill>;
