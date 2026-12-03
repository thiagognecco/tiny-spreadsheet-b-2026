import { mkdirSync as md, readdirSync as rd, readFileSync as rf, writeFileSync as wf } from 'node:fs';
import { brotliDecompressSync as br } from 'node:zlib';
const fl = Math.floor, E = (c) => ({ e: c }), ie = (v) => !!v && typeof v.e == 'string';
const Z = /\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR = /^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function rn(s){
const[p,q]=s.replaceAll('$','').split(':'),a=[p.charCodeAt(0)-64,+p.slice(1)]
if(!q)return['r',a[0],a[1]]
const b=[q.charCodeAt(0)-64,+q.slice(1)]
return['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]
}
function ps(src){
const T=[]
Z.lastIndex=0
while(Z.lastIndex<src.length){
if(/^\s*$/.test(src.slice(Z.lastIndex)))break
const m=Z.exec(src)
if(!m)break
T.push(m)
}
let i=0
const is=v=>T[i]?.[5]===v
const bin=(nx,ops)=>()=>{
let a=nx()
while(T[i]&&ops.includes(T[i][5]))a=['o',T[i++][5],a,nx()]
return a
}
const prim=()=>{
const t=T[i++]
if(t[1]!=null)return['l',+t[1]]
if(t[2]!=null)return['l',t[2].slice(1,-1).replaceAll('""','"')]
if(t[3]!=null)return rn(t[3])
if(t[4]!=null){
const w=t[4].toUpperCase()
if(!is('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['N']
const a=[]
i++
if(!is(')')){
a.push(cmp())
while(is(',')){
i++
a.push(cmp())
}
}
i++
return['f',w,a]
}
const e=cmp()
i++
return e
}
const un=()=>is('-')||is('+')?['u',T[i++][5],un()]:prim()
const pct=()=>{
let a=un()
while(is('%')){
i++
a=['%',a]
}
return a
}
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>='])
return cmp()
}
const solve = eval(br(Buffer.from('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', 'base64')).toString());
const I = process.env.MAKEFUN_INPUT_DIR ?? '/input', O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const id of rd(I).sort()) {
  let text;
  try {
    text = rf(I + '/' + id + '/workbook.txt', 'utf8');
  } catch {
    continue;
  }
  md(O + '/' + id, { recursive: true });
  wf(O + '/' + id + '/values.txt', solve(text));
}
