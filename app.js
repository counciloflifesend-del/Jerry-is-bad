// https://upload.wikimedia.org/wikipedia/en/2/2f/Jerry_Mouse.png
const jerry="data:image/png;base64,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";

// https://upload.wikimedia.org/wikipedia/en/f/f6/Tom_Tom_and_Jerry.png
const tom="data:image/png;base64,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";
const stage = document.querySelector("main");
const title = document.querySelector("h1");
const button = document.querySelector("#full");
const counter = document.querySelector("output");

// Hand-lettered poster. Each glyph uses its own offset ink shadow.
const letters = {
 J:"M14 0H126V125Q126 198 59 198Q-8 198 -7 116L44 112Q43 150 58 150Q71 150 71 126V49H14Z",
 E:"M0 0H120V47H54V75H108V118H54V148H123V195H0Z",
 R:"M0 0H70Q137 0 137 63Q137 103 104 117L147 195H84L55 130V195H0ZM55 43V87Q84 88 84 64Q84 41 55 43Z",
 Y:"M-4 0H55L78 69L101 0H158L105 122V195H49V123Z",
 I:"M0 0H92V45H73V150H92V195H0V150H19V45H0Z",
 S:"M127 50L82 63Q71 28 52 46Q42 60 80 74Q139 95 129 150Q121 201 60 199Q4 197 -5 143L41 129Q53 166 74 151Q89 137 48 121Q-9 101 0 49Q7 -2 65 -3Q116 -4 127 50Z",
 B:"M0 0H76Q137 0 137 51Q137 82 112 93Q146 105 146 141Q146 195 78 195H0ZM55 41V76Q82 78 82 58Q82 40 55 41ZM55 116V155Q88 157 88 135Q88 115 55 116Z",
 A:"M-3 195L42 0H119L163 195H104L99 163H59L53 195ZM69 119H90L79 54Z",
 D:"M0 0H58Q151 0 151 96Q151 195 63 195H0ZM56 49V146Q95 147 95 96Q95 49 56 49Z"
};
function sticker(){
 const glyphs = [
  ['J',110,91,-5],['E',252,73,2],['R',389,69,-2],['R',540,74,3],['Y',681,92,7],
  ['I',107,315,-6],['S',214,309,3],['B',381,296,-4],['A',531,285,2],['D',699,277,5]
 ];
 const paths = glyphs.map(([letter,x,y,r],i)=>`<path transform="translate(${x} ${y}) rotate(${r} 65 100) scale(1 ${i>6?1.13:1})" fill="${i>6?'#ffda39':'#fffbea'}" d="${letters[letter]}"/>`).join('');
 return `<g stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd">
 <defs><g id="word">${paths}</g></defs>
 <use href="#word" x="6" y="12" stroke-width="14"/>
 <use href="#word" stroke-width="10"/>
 <g stroke-width="7">
 <path fill="#ff799b" d="M68 165Q69 92 19 81Q79 84 89 19Q85 84 134 94Q79 95 68 165Z"/>
 <path fill="#ff799b" d="M838 575Q832 528 785 527Q837 515 838 461Q844 513 888 514Q840 525 838 575Z"/>
 <path fill="currentColor" d="M335 574Q483 515 761 547Q529 541 335 574Z M491 588Q585 551 699 565Q596 566 491 588Z"/>
 <path fill="none" stroke-width="10" d="M69 355L25 324M58 382L13 379M61 406L35 417M810 250L859 223M827 269L880 263M839 289L864 295"/>
 </g></g>`;
}

const palettes = [
 "#bbabfa #15131b #ffda39",
 "#eef4f6 #11191c #21615b",
 "#f7e1b5 #2b2118 #8d5524",
 "#e9f5db #0b3954 #ff595e",
 "#174c77 #f8fbff #ffd166",
 "#081c15 #d8f3dc #52b788",
 "#fff1cf #4a2618 #d4a017",
 "#f2e9e4 #22223b #c9ada7",
 "#1d3557 #f1faee #e63946",
 "#94d2bd #001219 #ee9b00",
 "#540b0e #fff #e09f3e",
 "#03071e #caffbf #80ffdb",
 "#f4d35e #1b1b1e #ee964b",
 "#ffc300 #001d3d #003566",
 "#faf3dd #191919 #c1121f",
 "#006d77 #edf6f9 #ffddd2",
 "#ba181b #ffffff #fdf0d5",
 "#240046 #00f5d4 #ff006e",
 "#e0f2fe #0f172a #0284c7",
 "#90e0ef #03045e #00b4d8",
 "#f8f7ff #5a189a #ffafcc",
 "#283618 #fefae0 #dda15e",
 "#274c77 #eff7f6 #a3cef1",
 "#ffcbf2 #3c096c #ff9f1c",
 "#e9d8a6 #2f2519 #ae2012",
 "#7209b7 #ffffff #4cc9f0",
 "#c9ada7 #22223b #f2e9e4",
 "#ffd500 #111 #000000",
 "#212529 #f8f9fa #f77f00",
 "#293241 #e0fbfc #ee6c4d",
 "#ffcad4 #141414 #9d4edd",
 "#ffe5ec #5f0f40 #fb6f92",
 "#caf0f8 #073b4c #ef476f",
 "#1f0322 #fbff12 #ff206e",
 "#c2dfe3 #253237 #5c6b73",
 "#fff3b0 #2d00f7 #ff6d00",
 "#f7fff7 #392f5a #ff66b3",
 "#2f3e46 #fffffc #cad2c5",
 "#250902 #fff #f6aa1c",
 "#edf2f4 #2b2d42 #ef233c",
 "#f4acb7 #3a2e39 #9d8189",
 "#6b2d5c #ffe8d6 #f4a261",
 "#fdf0d5 #780000 #c1121f",
 "#118ab2 #fff #06d6a0",
 "#e9d8a6 #2f2519 #ae2012",
 "#001219 #e0fbfc #0a9396",
 "#6d597a #f8edeb #ffb4a2",
 "#10002b #f8f9fa #e0aaff",
 "#023047 #fefae0 #fb8500",
 "#111111 #ffffff #ff3b30",
];
const layouts = [
 [["Jerry",450,258,580,260],["is",239,518,190,250],["bad",578,518,408,250]],
 [["Jerry",449,320,792,335],["is bad",452,525,740,170]],
 [["Jerry is",440,187,690,150],["bad",450,530,790,388]],
 [["Jerry",327,200,520,165],["is",450,389,151,168],["bad",616,560,410,177]],
 [["Jerry is bad",450,390,797,252]],
 [["Jerry",450,240,678,210],["is bad",450,510,678,210]],
 [["Jerry",450,187,690,161],["is",450,366,210,161],["bad",450,547,681,161]]
];
const fonts = ["Arial, sans-serif","Georgia,serif","monospace","Impact,Arial,sans-serif","Times New Roman,serif","Verdana,sans-serif","Courier New,monospace"];
function poster(n,ink,accent,bg){
 const layout = n%7;
 const effect = (Math.floor(n/7)+layout*3)%7;
 const font = fonts[(effect+layout*2)%7];
 const angle = [0,-6,0,0,5,0,-3][effect];
 let art = "";
 if(effect===3) art = '<path d="M50 38H850M50 584H850M50 596H850" stroke="currentColor" stroke-width="6"/>';
 if(effect===5) art = `<circle cx="450" cy="310" r="292" fill="${accent}" opacity=".29"/>`;
 for(const [word,x,y,w,h] of layouts[layout]){
   let color = ink;
   const caps = [0,1,4,6].includes(effect);
   const value = caps ? word.toUpperCase() : word;
   const weight = effect===0?400:900;
   const draw = (attrs="")=>`<text x="${x}" y="${y}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs" font-family="${font}" font-size="${h}" font-weight="${weight}" ${attrs}>${value}</text>`;
   const box = `x="${x-w/2-22}" y="${y-h*.85}" width="${w+44}" height="${h}"`;
   if(effect===0){
     if(!n && word==="bad") color=accent;
     art+=`<rect ${box} rx="24" stroke="${color}" fill="none" stroke-width="11"/>`;
   }
   if(effect===1) for(let i=18;i>0;i-=2) art+=draw(`fill="${accent}" transform="translate(${i} ${i})"`);
   if(effect===2){
     art+=`<rect ${box} fill="${ink}"/>`;
     color=bg;
   }
   if(effect===4) art+=draw(`stroke="${accent}" stroke-width="4" fill="none" transform="translate(9 11)"`);
   if(effect===6) art+=draw(`fill="${accent}" style="filter:blur(12px)"`);
   art+=draw(`fill="${effect===4?bg:color}" stroke="${color}" stroke-width="${effect===4?5:0}" font-style="${effect===3?'italic':'normal'}"`);
 }
 return `<g transform="rotate(${angle} 450 310)">${art}</g>`;
}

// Static cartoon portrait, centered at (0,0).
function portrait(n){
 const ears=[-1,1].map(s=>`<g transform="scale(${s} 1)">
 <ellipse cx="101" cy="-42" rx="68" ry="79" fill="#b76a35"/>
 <ellipse cx="105" cy="-42" rx="52" ry="64" fill="#ffb1a6"/>
 </g>`).join("");
 const gaze=[-6,6,0,5,-5][n%5];
 return `<g stroke="#271711" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
 ${ears}
 <path fill="#b76a35" d="M-84 12Q-98-74-27-89L-41-102L-8-94L-17-112Q10-105 17-90Q89-83 84 12C139 66 59 113 0 113S-139 66-84 12Z"/>
 <path fill="#ffe0ae" stroke="none" d="M0 21C-79-25-133 75-34 89Q0 132 34 89C133 75 79-25 0 21"/>
 ${[-1,1].map(s=>`<g transform="scale(${s} 1)">
 <path fill="none" d="M13-57Q33-80 51-60M49 31L121 16M51 41L127 47M50 51L108 75"/>
 ${n===1&&s===1?'<path d="M12 0Q30-24 48 0" fill="none" stroke-width="7"/>':`<ellipse cx="27" cy="-11" rx="20" ry="39" fill="#fffbe5" stroke-width="2"/>
 <ellipse cx="${26+s*gaze}" cy="-3" rx="11" ry="25" fill="#201713"/>
 <ellipse cx="${23+s*gaze}" cy="-14" rx="4" ry="8" fill="white" stroke="none"/>`}
 </g>`).join("")}
 <path fill="#211411" d="M-18 15C-19 3 19 3 18 15Q0 41-18 15Z"/>
 <ellipse cx="-7" cy="12" rx="5" ry="2" fill="white" stroke="none"/>
 <path fill="#431512" d="M-50 47Q0 68 50 44Q4 141-50 47Z"/>
 <path fill="#ff7064" stroke="none" d="M-24 76Q-15 64 0 71Q14 64 22 76Q0 99-24 76"/>
 <path fill="none" d="M-57 53Q-56 43-45 42M43 40Q54 38 57 48"/>
 ${n===5?'<path fill="#1b1727" d="M-68-33H68Q62 25 11 8L0-16L-11 8Q-62 25-68-33Z"/>':''}
 ${n===8?'<path fill="#ffcf27" d="M-53-80L-71-149L-26-118L0-168L26-118L71-149L53-80Z"/>':''}
 </g>`;
}

const specials=[
 ["#ffcf35","#281608","#fff3ad"],
 ["#91e4ff","#12233e"],
 ["#ff6949","#291434"],
 ["#172354","#ffdd85"],
 ["#ffedbd","#52250f"],
 ["#b9f8da","#11242b"]
];
function picture(src,x,y,w,h,flip=false){
 return `<image href="${src}" width="${w}" height="${h}" preserveAspectRatio="none" transform="translate(${flip?x+w:x} ${y}) scale(${flip?-1:1} 1)"/>`;
}
function special(n){
 const label=(str,x,y,size,width,font="Arial")=>
  `<text x="${x}" y="${y}" textLength="${width}" lengthAdjust="spacingAndGlyphs" text-anchor="middle" font-size="${size}" font-family="${font}" font-weight="900" fill="currentColor">${str}</text>`;
 switch(n){
 case 0:return `<path d="M38 99H862M38 515H862" stroke="currentColor" stroke-width="5"/>
 ${label("WANTED",450,77,68,240,"Georgia")}
 <g transform="translate(450 249) rotate(-10) scale(.84)"><path fill="#fff3ad" d="M-203-120H203V120H-203Z"/>${portrait(0)}</g>
 ${label("JERRY IS BAD",450,486,115,807,"Georgia")}${label("LAST SEEN NEAR THE CHEDDAR",450,576,39,624,"monospace")}`;
 case 1:return `<path d="M22 258H530M0 343H325M55 425H555M350 477H742M466 398H850" stroke="white" stroke-width="15"/>
 <path d="M15 562H890" stroke="currentColor" stroke-width="8"/>
 <g transform="rotate(-5 540 120)">${label("JERRY IS BAD",546,155,138,666,"Impact,Arial")}</g>
 <g transform="rotate(24 282 360)">${picture(tom,133,146,275,430,true)}</g>
 <g transform="rotate(15 715 455)">${picture(jerry,631,342,162,202,true)}</g>
 <path d="M530 521h92m-119-32h85m-197-20h130" stroke="currentColor" stroke-width="8"/>`;
 case 2:return `<path d="M34 503L202 437L112 342L331 393L388 251L510 393L695 291L646 418L870 466L667 508L768 590L519 551L375 610L278 543L66 584L177 511Z" fill="#fff16b"/>
 ${label("JERRY",280,158,169,487)}${label("IS BAD",271,285,145,488)}
 ${picture(jerry,229,442,409,102)}
 <defs><pattern id="mesh" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 18V0H18" stroke="#19263e" stroke-width="6" fill="none"/></pattern></defs>
 <g stroke="#19263e" stroke-width="15"><path d="M469 395L826 48" stroke-width="24"/>
 <path d="M724 147L835 39" stroke-width="48" stroke-linecap="round"/>
 <rect x="208" y="367" width="455" height="104" rx="30" fill="url(#mesh)" transform="rotate(-5 430 411)"/></g>`;
 case 3:return `<circle cx="645" cy="282" r="211" fill="#fff2c8"/>
 ${Array.from({length:30},(_,i)=>`<circle cx="${i*197%900}" cy="${i*139%620}" r="${i%4+1}" fill="white"/>`).join("")}
 ${label("Jerry",215,211,160,351,"Georgia")}${label("is bad",219,356,122,374,"Georgia")}
 <g transform="rotate(20 630 290)">${picture(jerry,530,142,222,291)}
 <path d="M433 417Q630 474 811 363Q683 523 433 417" fill="#ff5260"/>
 <path d="M453 425L75 567L482 449" fill="#ffca37"/></g>`;
 case 4:return `<rect x="60" y="20" width="780" height="580" rx="36" fill="#f8b62e"/>
 ${[[140,86],[741,103],[92,440],[719,555],[337,592],[803,308],[260,301]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="44" fill="#da7d18"/>`).join("")}
 <circle cx="325" cy="310" r="194" fill="#442010"/>
 <clipPath id="hole"><circle cx="325" cy="310" r="194"/></clipPath>
 <g clip-path="url(#hole)">${picture(jerry,166,165,310,403,true)}</g>
 ${label("Jerry",665,239,110,275,"Georgia")}${label("is",648,342,101,98,"Georgia")}${label("bad",667,458,124,260,"Georgia")}`;
 case 5:return `<g transform="rotate(-7 435 308)"><rect x="82" y="51" width="723" height="505" stroke="currentColor" fill="white" stroke-width="6"/>
 ${[132,203,274,345,416].map((y,i)=>`<path d="M100 ${y}H787" stroke="#768a92" stroke-width="3"/>${label(6-i+' ft',150,y-9,22,56,"monospace")}`).join("")}
 ${picture(jerry,275,86,326,420)}
 <rect x="197" y="341" width="503" height="175" fill="#142331"/>
 <g color="white">${label("JERRY IS BAD",448,432,88,459,"monospace")}${label("NO. 00051",448,487,32,206,"monospace")}</g></g>`;
 }
}

// Preserve layout indices while skipping similar color and type treatments.
const omitted = new Set([26,29,34,40,44]);
const sequence=palettes.map((colors,i)=>({colors:colors.split(" "),i})).filter(({i})=>!omitted.has(i));
specials.forEach((colors,n)=>sequence.splice(3+n*9,0,{colors,n}));
const deck=sequence.filter(({i})=>i!==11 && i!==39);
let index=0, advances=0;
function show(next){
 index=(next+deck.length)%deck.length;
 const {colors:[bg,ink,accent],i,n}=deck[index];
 stage.style.setProperty("--bg",bg);
 stage.style.setProperty("--ink",ink);
 counter.innerHTML=String(index+1).padStart(2,"0")+" <i>/</i> "+deck.length;
 const art=n!==undefined?special(n):i?poster(i-1,ink,accent,bg):sticker();
 title.innerHTML=`<svg aria-hidden="true" viewBox="0 0 900 620">${art}</svg>`;
 if(n===undefined && !matchMedia("(prefers-reduced-motion: reduce)").matches)
   title.animate([{transform:"scale(.94)",opacity:.6},{transform:"scale(1)",opacity:1}],{duration:190,easing:"ease-out"});
}
const mix=document.querySelector("#mix");
const download=document.querySelector("#download");
let randomMode=false, order=[], position=0;
function newOrder(first){
 const rest=deck.map((_,i)=>i).filter(i=>i!==first);
 for(let i=rest.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [rest[i],rest[j]]=[rest[j],rest[i]];
 }
 return [first,...rest];
}
mix.onclick=()=>{
 randomMode=!randomMode;
 mix.setAttribute("aria-pressed",randomMode);
 mix.title=randomMode?"Turn shuffle off (S)":"Shuffle (S)";
 order=randomMode?newOrder(index):[];
 position=0;
 mix.blur();
};
function advance(step){
 if(++advances===3) document.querySelector("footer").remove();
 if(!randomMode) return show(index+step);
 if(position+step===order.length){
  const first=(index+1+Math.floor(Math.random()*(deck.length-1)))%deck.length;
  order=newOrder(first);
 }
 position=(position+step+order.length)%order.length;
 show(order[position]);
}

download.onclick=async()=>{
 download.blur();
 const number=String(index+1).padStart(2,"0");
 const svg=title.firstElementChild.cloneNode(true);
 const canvas=document.createElement("canvas");
 const scale=3840/Math.max(innerWidth,innerHeight);
 canvas.width=Math.round(innerWidth*scale);
 canvas.height=Math.round(innerHeight*scale);
 const ctx=canvas.getContext("2d");
 ctx.fillStyle=stage.style.getPropertyValue("--bg");
 ctx.fillRect(0,0,canvas.width,canvas.height);
 const w=Math.round(title.clientWidth*scale), h=Math.round(w*620/900);
 svg.setAttribute("width",w);
 svg.setAttribute("height",h);
 svg.setAttribute("color",getComputedStyle(stage).color);
 const img=new Image();
 img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(svg));
 try{
  await img.decode();
  ctx.drawImage(img,(canvas.width-w)/2,(canvas.height-h)/2);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
  const link=document.createElement("a");
  link.href=URL.createObjectURL(blob);
  link.download="jerry-is-bad-"+number+".png";
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
 }catch{
  alert("Wallpaper download failed. Please try again.");
 }
};
stage.onclick=e=>{if(!e.target.closest(".controls")) advance(1)};
document.onkeydown=e=>{
 if(stage.hidden||e.ctrlKey||e.metaKey||e.altKey) return;
 if(e.target.closest("button") && ["Enter"," "].includes(e.key)) return;
 const control=({s:mix,f:button,d:download})[e.key.toLowerCase()];
 if(control){
  e.preventDefault();
  if(!e.repeat)control.click();
  return;
 }
 if(["Enter"," ","ArrowRight","ArrowLeft"].includes(e.key)){
  e.preventDefault();
  advance(e.key==="ArrowLeft"?-1:1);
 }
};
function syncButton(){
 const active=document.fullscreenElement||document.webkitFullscreenElement;
 stage.classList.toggle("immersive",!!active);
 button.querySelector("span").textContent=active?"Exit fullscreen":"Fullscreen";
 button.setAttribute("aria-label",active?"Exit fullscreen":"Enter fullscreen");
 button.querySelector("path").setAttribute("d",active?"M4 9H9V4 M15 4V9H20 M20 15H15V20 M9 20V15H4":"M4 9V4H9 M15 4H20V9 M20 15V20H15 M9 20H4V15");
}
button.onclick=async()=>{
 try{
   if(document.fullscreenElement||document.webkitFullscreenElement)
     await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
   else await (stage.requestFullscreen||stage.webkitRequestFullscreen).call(stage);
   button.blur();
 }catch{
   button.querySelector("span").textContent="Fullscreen unavailable";
   setTimeout(syncButton,2000);
 }
};
document.addEventListener("fullscreenchange",syncButton);
document.addEventListener("webkitfullscreenchange",syncButton);
const gate=document.querySelector("#gate");
const start=document.querySelector("#start");
const check=start.querySelector("input");
const challenge=document.querySelector("#challenge");
const tiles=document.querySelector("#tiles");
const error=challenge.querySelector('[role=alert]');
const reject=()=>{start.querySelector("p").textContent="You’re not human."};
const reminder=setTimeout(reject,4500);
gate.onclick=e=>{if(!check.disabled && !start.hidden && !e.target.closest("label")) reject()};

// Render the pictures at tiny resolution before enlarging them in the grid.
function tileArt(markup){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 100 100">${markup}</svg>`;
 return "data:image/svg+xml,"+encodeURIComponent(svg);
}
function tomFace(sleeping){
 const half=`<path fill="#576882" d="M50 21L31 24 4 2 11 49 2 55 12 57 4 64 20 65Q29 91 50 91"/>
 <path fill="#ffb3a9" d="M12 14L30 31 17 42Z"/>
 <ellipse fill="#fff" cx="37" cy="65" rx="20" ry="13"/>
 ${sleeping?'<path d="M23 44Q35 55 46 42" fill="none" stroke="#171927" stroke-width="5"/>':
 '<ellipse fill="#ffeb79" cx="37" cy="43" rx="10" ry="17"/><ellipse fill="#164438" cx="41" cy="46" rx="5" ry="12"/>'}`;
 return tileArt(half+'<g transform="translate(100) scale(-1 1)">'+half+'</g><path d="M40 57Q50 52 60 57L50 65Z" fill="#161617"/>');
}
const cheeseWheel=tileArt('<ellipse cx="50" cy="60" rx="46" ry="29" fill="#d26e29"/><ellipse cx="50" cy="42" rx="46" ry="30" fill="#ffe379"/><path d="M50 42L85 22 100 54Z" fill="#f99d1a"/>');
const cheeseBlock=tileArt('<path fill="#fcad17" d="M9 32L70 36V88L9 78Z"/><path fill="#ffeb89" d="M9 32L32 10 94 16 70 36Z"/><path fill="#e17e00" d="M70 36L94 16V61L70 88Z"/><g fill="#a55812"><circle cx="26" cy="48" r="9"/><circle cx="52" cy="66" r="11"/></g>');
const choices=[
 ["Tom sleeping",tomFace(true),0,0,16,16,"#ddae86"],
 ["Tom watching",tomFace(false),-2,-1,20,20,"#93c97a"],
 ["Tom waving",tom,-1,0,20,32,"#e6b5d4",true],
 ["Jerry winking",tileArt(`<g transform="translate(50 51) scale(.29)">${portrait(1)}</g>`),0,0,16,16,"#439da9"],
 ["Jerry in sunglasses",tileArt(`<g transform="translate(50 52) scale(.34)">${portrait(5)}</g>`),0,0,16,16,"#fff2bf"],
 ["Jerry wearing a crown",tileArt(`<g transform="translate(50 58) scale(.29)">${portrait(8)}</g>`),0,0,16,16,"#812d42"],
 ["Cheese wheel",cheeseWheel,0,0,16,16,"#326496"],
 ["Cheese block",cheeseBlock,1,1,14,14,"#498e70"],
 ["Cheese stack",tileArt('<path d="M5 73L68 47 99 68 34 98Z" fill="#ff9911"/><path d="M5 48L68 22 99 43 34 73Z" fill="#ffd13a"/><path d="M5 26L68 0 99 21 34 51Z" fill="#fff380"/>'),0,0,16,16,"#64384a"],
 ["Jerry smiling",jerry,0,0,16,21,"#42768f"],
 ["Tom running",tom,2,-1,12,19,"#f3c45a"],
 ["Tom close up",tom,-2,-6,29,45,"#bfa297"],
 ["Jerry looking right",jerry,-2,-1,24,31,"#67834b",true],
 ["Tom looking right",tom,-3,-5,23,36,"#9abbde",true],
 ["Jerry standing",jerry,2,0,12,16,"#c76f61"],
 ["Cheese",null,0,0,0,0,"#82735e"],
 ["Tom jumping",tom,0,-2,16,24,"#aa5961",true],
 ["Jerry close up",jerry,-3,-1,22,29,"#8574a8"]
];
function shuffle(){
 error.textContent="";
 tiles.replaceChildren();
 // Keep all three subjects in every grid while varying the answer count.
 const pool=[];
 for(const subject of ["Jerry","Tom","Cheese"]){
  const group=choices.filter(([name])=>name.startsWith(subject));
  const count=subject==="Cheese"?9-pool.length:2+Math.floor(Math.random()*3);
  for(let i=0;i<Math.min(count,group.length);i++){
   pool.push(group.splice(Math.floor(Math.random()*group.length),1)[0]);
  }
 }
 while(pool.length<9){
  const unused=choices.filter(item=>!pool.includes(item) && !item[0].startsWith("Cheese"));
  pool.push(unused[Math.floor(Math.random()*unused.length)]);
 }
 while(pool.length){
  const [alt,src,x,y,w,h,bg,flip]=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
  const tile=document.createElement("button");
  tile.setAttribute("aria-pressed","false");
  tile.setAttribute("aria-label",alt);
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=16;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle=bg;ctx.fillRect(0,0,16,16);
  ctx.fillStyle="#0003";ctx.fillRect(0,12,16,4);
  if(src){
   const img=new Image();
   img.onload=()=>{
    if(flip){ctx.translate(16,0);ctx.scale(-1,1)}
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(img,x,y,w,h);
   };
   img.src=src;
  }else{
   ctx.fillStyle="#ffca25";ctx.fillRect(2,6,12,7);
   ctx.fillStyle="#fff293";ctx.beginPath();ctx.moveTo(2,6);ctx.lineTo(11,1);ctx.lineTo(14,6);ctx.fill();
   ctx.fillStyle="#bd6510";ctx.fillRect(4,8,3,3);ctx.fillRect(10,7,2,2);
  }
  tile.append(canvas);
  tile.onclick=()=>{
   tile.setAttribute("aria-pressed",tile.getAttribute("aria-pressed")!=="true");
   error.textContent="";
  };
  tiles.append(tile);
 }
 tiles.firstChild.focus();
}
check.checked=false;
check.onchange=()=>{
 if(!check.checked)return;
 check.checked=false;
 clearTimeout(reminder);
 check.disabled=true;
 start.querySelector("p").textContent="";
 start.setAttribute("aria-busy","true");
 setTimeout(()=>{
  start.hidden=true;
  start.removeAttribute("aria-busy");
  challenge.hidden=false;
  shuffle();
 },3000);
};
document.querySelector("#reload").onclick=shuffle;
document.querySelector("#verify").onclick=()=>{
 const valid=[...tiles.children].every(tile=>
   (tile.getAttribute("aria-pressed")==="true")===tile.getAttribute("aria-label").startsWith("Jerry"));
 if(!valid||challenge.hidden){
  error.textContent="You’re not human. Try again.";
  return;
 }
 challenge.hidden=true;
 check.checked=true;
 check.disabled=true;
 start.querySelector("p").textContent="";
 start.hidden=false;
 setTimeout(()=>{
  gate.remove();
  stage.hidden=false;
  show(0);
 },850);
};

