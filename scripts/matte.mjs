// Map studio backdrop pixels to the reserved GIF transparent index.
// Retain small enclosed highlights (sneakers, jewelry, eyes).
const chunks=[];
for await(const chunk of process.stdin) chunks.push(chunk);
const rgb=Buffer.concat(chunks);
const w=Number(process.argv[2]), h=rgb.length/3/w;
const mask=Buffer.alloc(w*h);
for(let p=0;p<mask.length;p++){
  const r=rgb[p*3],g=rgb[p*3+1],b=rgb[p*3+2];
  if(g>133 && r-g>=0 && r-g<20 && Math.abs(g-b)<13)mask[p]=1;
}
for(let p=0;p<mask.length;p++){
  if(mask[p]!==1) continue;
  const pixels=[p];
  mask[p]=2;
  for(const n of pixels){
    for(const q of [n-w,n+w,n-1,n+1]){
      if(mask[q]===1){ mask[q]=2; pixels.push(q); }
    }
  }
  if(pixels.length>3000)for(const n of pixels)mask[n]=255;
}
for(let i=0;i<mask.length;i++)if(mask[i]!==255)mask[i]=0;
process.stdout.write(mask);
