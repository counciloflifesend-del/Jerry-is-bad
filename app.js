const stage = document.querySelector("main");
const title = document.querySelector("h1");
const button = document.querySelector("button");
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

let index=0;
function show(next){
 index=(next+palettes.length)%palettes.length;
 const [bg,ink,accent]=palettes[index].split(" ");
 stage.style.setProperty("--bg",bg);
 stage.style.setProperty("--ink",ink);
 counter.innerHTML=String(index+1).padStart(2,"0")+" <i>/</i> 50";
 title.innerHTML=`<svg aria-hidden="true" viewBox="0 0 900 620">${index?poster(index-1,ink,accent,bg):sticker()}</svg>`;
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches)
   title.animate([{transform:"scale(.94)",opacity:.6},{transform:"scale(1)",opacity:1}],{duration:190,easing:"ease-out"});
}
stage.onclick=e=>{if(!button.contains(e.target)) show(index+1)};
document.onkeydown=e=>{
 if(e.target===button && ["Enter"," "].includes(e.key)) return;
 if(["Enter"," ","ArrowRight","ArrowLeft"].includes(e.key)){
   e.preventDefault();
   show(index+(e.key==="ArrowLeft"?-1:1));
 }
};
function syncButton(){
 const active=document.fullscreenElement||document.webkitFullscreenElement;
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
show(0);
