(function(){
  'use strict';
  const Core=window.SouqPlateCore, cache=new Map(),assets='car-designer-assets/';
  function load(file){if(!cache.has(file))cache.set(file,new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>{cache.delete(file);reject(Error('IMAGE_LOAD_FAILED'));};im.src=assets+file;}));return cache.get(file);}
  function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  async function makePlate(code,number,config){
    const [base,digits]=await Promise.all([load('jordan-reference.png'),load('jordan-digits.png')]),out=canvas(1200,265),c=out.getContext('2d',{willReadFrequently:true});
    c.drawImage(base,32,159,2110,407,0,0,1200,265);c.imageSmoothingQuality='high';
    function glyph(ch,x){const b=DIGIT_REGIONS[ch],h=265*config.digit_size/100,w=b[2]/b[3]*h*1.06;c.drawImage(digits,...b,x-w/2,(265-h)/2,w,h);}
    function group(value,center,advance,right){if(!value)return;const chars=Array.from(value),h=265*config.digit_size/100,widths=chars.map(ch=>{const b=DIGIT_REGIONS[ch];return b[2]/b[3]*h*1.06;});advance=Math.max(advance,...widths.map(w=>w+8));if(right)center=Math.min(center,right-(chars.length-1)*advance/2-widths.at(-1)/2);chars.forEach((ch,i)=>glyph(ch,center+(i-(chars.length-1)/2)*advance));}
    group(code,344,118);group(number,900,config.digit_spacing,1170);if(code||number){c.fillStyle='#111';c.fillRect(515,125.5,52,14);}return out;
  }
  function warpedPlate(plate,q){
    const scale=2,left=Math.floor(Math.min(...q.map(p=>p[0])))-2,top=Math.floor(Math.min(...q.map(p=>p[1])))-2,w=Math.ceil(Math.max(...q.map(p=>p[0])))-left+2,h=Math.ceil(Math.max(...q.map(p=>p[1])))-top+2;
    const out=canvas(w*scale,h*scale),ctx=out.getContext('2d'),target=ctx.createImageData(out.width,out.height),source=plate.getContext('2d').getImageData(0,0,plate.width,plate.height),m=Core.inverse(Core.homography(q)),sw=plate.width,sh=plate.height;
    for(let y=0;y<out.height;y++)for(let x=0;x<out.width;x++){
      const [u,v]=Core.project(m,left+(x+.5)/scale,top+(y+.5)/scale);if(u<0||u>1||v<0||v>1)continue;
      const sx=u*(sw-1),sy=v*(sh-1),ix=Math.floor(sx),iy=Math.floor(sy),fx=sx-ix,fy=sy-iy,d=(y*out.width+x)*4;
      for(let k=0;k<4;k++){const a=source.data[(iy*sw+ix)*4+k],b=source.data[(iy*sw+Math.min(ix+1,sw-1))*4+k],c=source.data[(Math.min(iy+1,sh-1)*sw+ix)*4+k],e=source.data[(Math.min(iy+1,sh-1)*sw+Math.min(ix+1,sw-1))*4+k];target.data[d+k]=a*(1-fx)*(1-fy)+b*fx*(1-fy)+c*(1-fx)*fy+e*fx*fy;}
    }
    ctx.putImageData(target,0,0);return{image:out,left,top,w,h};
  }
  async function render(target,record,options={}){
    const t=TEMPLATES.find(t=>t.id===record.template_id),config=record.config_snapshot;if(!t||!Core.validConfig(config)||(!Core.code(record.plate_code)&&!(options.preview&&record.plate_code===''))||(!Core.number(record.plate_number)&&!(options.preview&&record.plate_number==='')))throw Error('INVALID_DESIGN');
    const photoFile=config.asset_file||t.file;if(!/^[a-z0-9-]+\.webp$/.test(photoFile))throw Error('INVALID_ASSET');await document.fonts.ready;const [photo,plate]=await Promise.all([load(photoFile),makePlate(record.plate_code,record.plate_number,config)]),c=target.getContext('2d'),size=options.size||(options.admin?1254:1080);
    const tall=!options.admin;
    target.width=size;target.height=tall?Math.round(size*1.25):size;
    c.save();c.scale(size/1254,size/1254);c.fillStyle='#080f1a';c.fillRect(0,0,1254,2000);
    
    c.drawImage(photo,0,0,1254,1254);
    const warped=warpedPlate(plate,config.corners);c.shadowColor='#0006';c.shadowBlur=1;c.shadowOffsetY=.7;c.drawImage(warped.image,warped.left,warped.top,warped.w,warped.h);c.shadowBlur=0;c.shadowOffsetY=0;
    {const q=config.corners,bl=q[3],br=q[2],pw=Math.hypot(br[0]-bl[0],br[1]-bl[1]),fs=Math.max(8,Math.round(pw*.034));c.save();c.translate(bl[0]+pw*.02,bl[1]);c.rotate(Math.atan2(br[1]-bl[1],br[0]-bl[0]));c.textAlign='left';c.textBaseline='top';c.direction='ltr';c.font='700 '+fs+'px Cairo,Arial';c.lineJoin='round';c.lineWidth=Math.max(1.2,fs*.14);c.strokeStyle='rgba(0,0,0,.65)';c.fillStyle='#ffffff';c.strokeText('souqalarqam.com',0,fs*.12);c.fillText('souqalarqam.com',0,fs*.12);c.restore();}
    if(!tall){c.restore();return target}
    
    const accent='#bcd1ff',white='#ffffff',ink='#ffffff';
    function fade(y,h,a,b){let g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,y,1254,h)}
    fade(0,147,'#0b1526','#172840');fade(146,265,'#172840','rgba(20,32,50,0)');fade(1114,140,'rgba(8,15,26,0)','#080f1a');
    function label(s,y,size,color,max=1080,rtl=true,x=627){
      c.direction=rtl?'rtl':'ltr';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=color;
      do{c.font='700 '+size--+'px Cairo,Arial,sans-serif'}while(c.measureText(s).width>max&&size>16);
      const m=c.measureText(s);c.fillText(s,x,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,max)
    }
    const logo=await load('brand.png'),lc=canvas(310,141),l=lc.getContext('2d');l.drawImage(logo,0,0,310,141);l.globalCompositeOperation='source-in';l.fillStyle=white;l.fillRect(0,0,310,141);c.drawImage(lc,500,10,254,115);
    for(const x of [165,828]){c.fillStyle=accent;c.fillRect(x,67,261,2)}
    c.save();c.shadowBlur=30;c.shadowColor='#0009';c.shadowOffsetY=10;c.drawImage(plate,236,136,782,173);c.restore();
    let seed=81;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
    c.save();c.translate(627,1270);c.scale(1.13,.62);c.rotate(-.025);
    c.fillStyle='#3B5BDB';
    for(let i=-92;i<92;i++){let x=-390+rand()*54-i*.25;c.globalAlpha=Math.abs(i)>85?rand()*.65:1;c.fillRect(x,i,720+rand()*68,2.5);c.fillRect(x-rand()*60,i,rand()*54,1.5)}
    c.restore();
    const priced=record.price!=null&&record.price!=='';
    if(priced){const amount=new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(record.price);c.font='700 89px Cairo,Arial,sans-serif';const w=Math.min(456,c.measureText(amount).width);label(amount,1270,89,white,456,false,763);label('دينار أردني',1270,46,white,240,true,611-w/2)}
    else label('تواصل للسعر',1270,60,ink,600);
    c.fillStyle='#09182f';c.strokeStyle='#abc6ff';c.lineWidth=4;c.beginPath();c.roundRect(165,1355,924,122,61);c.fill();c.stroke();
    c.fillStyle='#8fa9e8';c.fillRect(323,1377,3,78);
    c.save();c.translate(248,1416);c.scale(4,4);c.translate(-12,-12);
    c.strokeStyle=white;c.lineWidth=1.65;c.lineJoin='round';c.beginPath();c.arc(12,11.7,9.8,2.61,2.12+Math.PI*2);c.lineTo(2,22);c.closePath();c.stroke();
    c.fillStyle=white;c.beginPath();c.moveTo(8,6.5);c.bezierCurveTo(4,9,9,16,14.7,17.2);c.bezierCurveTo(16.4,17.6,18.1,16.2,17.9,14.5);c.lineTo(14.6,12.9);c.lineTo(13.1,14.5);c.quadraticCurveTo(10.4,13.2,9.5,10.9);c.lineTo(10.7,9.6);c.lineTo(9.4,6.5);c.fill();c.restore();
    label(record.seller_phone||'',1416,74,white,678,false,693);
    label('souqalarqam.com',1521,40,white,700,false);
    c.restore();return target;
  }
  function contact(el,phone){
    const parent=el.parentElement;
    parent.querySelector('.souq-wa')?.remove();
    let n=Core.normalize(phone).replace(/[+() .-]/g,'').replace(/^00/,'').replace(/^07(?=\d{8}$)/,'9627');
    if(!/^[1-9]\d{7,14}$/.test(n))return;
    const a=document.createElement('a');a.href='https://wa.me/'+n;a.target='_blank';a.rel='noopener noreferrer';a.className='souq-wa';a.setAttribute('aria-label','واتساب '+phone);
    a.style.cssText='position:absolute;left:13.16%;top:86.44%;width:73.68%;height:7.78%;border-radius:100px;z-index:2';parent.appendChild(a)
  }
  window.SouqPlateRenderer={render,makePlate,load,contact};
})();
