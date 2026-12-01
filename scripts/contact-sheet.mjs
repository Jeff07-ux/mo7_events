import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const dir=process.argv[2], out=process.argv[3];
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.jpg')).sort();
const W=180,H=320,cols=9;
const rows=Math.ceil(files.length/cols);
const comps=await Promise.all(files.map(async(f,i)=>{
  const img=await sharp(path.join(dir,f)).resize(W,H,{fit:'cover'}).toBuffer();
  const label=Buffer.from(`<svg width="${W}" height="28"><rect width="100%" height="100%" fill="black"/><text x="6" y="20" font-size="18" fill="yellow" font-family="Arial">${f.slice(9,11)}</text></svg>`);
  return [{input:img,left:(i%cols)*W,top:Math.floor(i/cols)*H},{input:label,left:(i%cols)*W,top:Math.floor(i/cols)*H}];
}));
await sharp({create:{width:W*cols,height:H*rows,channels:3,background:'#000'}}).composite(comps.flat()).jpeg({quality:70}).toFile(out);
console.log(files.length);
