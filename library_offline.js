// ALI X STAR — offline Minecraft library
// 30 hand-picked project pages from Modrinth and MCPEDL. No API / Worker / CurseForge calls.
(()=>{
 'use strict';
 const $ = s => document.querySelector(s);
 let type='mods', platform='java', items=[];
 const grid=$('#liveLibraryGrid'), status=$('#libraryStatus'), count=$('#liveLibraryCount');
 const search=$('#liveLibrarySearch'), source=$('#librarySourceLink');
 const labels={mods:'مدها و Add-onها',textures:'ریسورس‌پک‌ها',shaders:'شیدرها'};
 const database={
  java:{
   mods:[
    {name:'Sodium',summary:'بهینه‌سازی رندر و افزایش روانی اجرای Minecraft Java.',url:'https://modrinth.com/mod/sodium',source:'Modrinth'},
    {name:'Lithium',summary:'بهینه‌سازی منطق بازی و پردازش‌های جهان.',url:'https://modrinth.com/mod/lithium',source:'Modrinth'},
    {name:'Just Enough Items (JEI)',summary:'نمایش آیتم‌ها و دستور ساخت آن‌ها در بازی.',url:'https://modrinth.com/mod/jei',source:'Modrinth'},
    {name:'Entity Culling',summary:'کاهش پردازش موجودات و بلوک‌هایی که دیده نمی‌شوند.',url:'https://modrinth.com/mod/entityculling',source:'Modrinth'},
    {name:'FerriteCore',summary:'کاهش مصرف حافظه در Minecraft Java.',url:'https://modrinth.com/mod/ferrite-core',source:'Modrinth'}
   ],
   textures:[
    {name:'Faithful 32x',summary:'بافت‌های دقیق‌تر با حفظ ظاهر اصلی ماینکرفت.',url:'https://modrinth.com/resourcepack/faithful-32x',source:'Modrinth'},
    {name:'Bare Bones',summary:'ظاهر ساده و رنگارنگ شبیه تریلرهای Minecraft.',url:'https://modrinth.com/resourcepack/bare-bones',source:'Modrinth'},
    {name:'Fresh Animations',summary:'انیمیشن‌های پویاتر برای موجودات؛ به EMF و ETF یا OptiFine نیاز دارد.',url:'https://modrinth.com/resourcepack/fresh-animations',source:'Modrinth'},
    {name:'Truthful',summary:'افزایش وضوح بافت‌ها با حفظ سبک نزدیک به نسخهٔ اصلی.',url:'https://modrinth.com/resourcepack/truthful',source:'Modrinth'},
    {name:'Bare Bones PBR x128',summary:'نسخهٔ با وضوح بالاتر و جزئیات PBR؛ مناسب سیستم‌های قوی‌تر.',url:'https://modrinth.com/resourcepack/bare-bones-pbr-x128',source:'Modrinth'}
   ],
   shaders:[
    {name:'Complementary Reimagined',summary:'نورپردازی، سایه و آب با حفظ حس اصلی ماینکرفت؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/complementary-reimagined',source:'Modrinth'},
    {name:'BSL Shaders',summary:'نورهای رنگی، سایه‌های پویا و جلوه‌های آب؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/bsl-shaders',source:'Modrinth'},
    {name:'MakeUp - Ultra Fast',summary:'شیدر قابل تنظیم با تمرکز بر تعادل کیفیت و کارایی.',url:'https://modrinth.com/shader/makeup-ultra-fast-shaders',source:'Modrinth'},
    {name:'Bliss Shaders',summary:'فضاسازی فانتزی و نورپردازی قابل تنظیم؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/bliss-shader',source:'Modrinth'},
    {name:'Photon Shaders',summary:'سبک نیمه‌واقعی با آب، آسمان، بازتاب و سایه‌های نرم.',url:'https://modrinth.com/shader/photon-shader',source:'Modrinth'}
   ]
  },
  bedrock:{
   mods:[
    {name:'Furniture Expansion',summary:'مبلمان و وسایل تزئینی با سبک نزدیک به نسخهٔ اصلی؛ نسخهٔ بازی را بررسی کن.',url:'https://mcpedl.com/furniture-expansion/',source:'MCPEDL'},
    {name:'FURNICRAFT Furniture',summary:'مجموعه‌ای از مبلمان سه‌بعدی و وسایل قابل تعامل.',url:'https://mcpedl.com/furnicraft-furniture/',source:'MCPEDL'},
    {name:'DecoDrop Furniture Add-On',summary:'بلوک‌های تزئینی، میز، صندلی و وسایل دکوراسیون.',url:'https://mcpedl.com/decodrop-add-on/',source:'MCPEDL'},
    {name:"Kraftoid's Modern Furniture",summary:'مبلمان مدرن با رنگ‌بندی متنوع و قابلیت استفاده در Survival.',url:'https://mcpedl.com/kraftoids-modern-furniture-add-on/',source:'MCPEDL'},
    {name:'Home Electronics',summary:'وسایل الکترونیکی و دکور خانه مانند تلویزیون، رایانه و کنسول.',url:'https://mcpedl.com/home-electronics/',source:'MCPEDL'}
   ],
   textures:[
    {name:'MultiPixel Bedrock',summary:'بافت‌های 32x با ظاهر نزدیک به سبک اصلی بازی.',url:'https://mcpedl.com/multipixel-bedrock/',source:'MCPEDL'},
    {name:'La Nature by Carrot',summary:'جزئیات طبیعت، باران، مه، گل‌ها و صداهای محیطی.',url:'https://mcpedl.com/la-nature-by-carrot/',source:'MCPEDL'},
    {name:'DAILY BLOCKS Bedrock',summary:'بافت‌های سبک‌دار برای بلوک‌ها و رابط کاربری.',url:'https://mcpedl.com/daily-blocks-bedrock/',source:'MCPEDL'},
    {name:'F8thful',summary:'بافت‌های 8x با حفظ ظاهر آشنای Minecraft.',url:'https://mcpedl.com/f8thfull/',source:'MCPEDL'},
    {name:'Nostalgia-Craft',summary:'بازآفرینی ظاهر و حس بافت‌های قدیمی ماینکرفت.',url:'https://mcpedl.com/nostalgia-craft/',source:'MCPEDL'}
   ],
   shaders:[
    {name:'Definitive Vibrant Visuals',summary:'نور، سایه و آب پیشرفته؛ به پشتیبانی دستگاه از Vibrant Visuals نیاز دارد.',url:'https://mcpedl.com/definitive-vibrant-visuals/',source:'MCPEDL'},
    {name:'Immersive Visuals',summary:'جلوه‌های نور، بازتاب و آب برای حالت Vibrant Visuals.',url:'https://mcpedl.com/immersive-visuals-for-vibrant-visuals/',source:'MCPEDL'},
    {name:'Dreamy Visuals',summary:'بستهٔ گرافیکی برای Vibrant Visuals؛ سازگاری نسخه را بررسی کن.',url:'https://mcpedl.com/dreamy-vibrant-visuals/',source:'MCPEDL'},
    {name:'Infinity Visuals',summary:'جلوه‌های نور، مه و آب برای Vibrant Visuals؛ نیازمند پشتیبانی دستگاه.',url:'https://mcpedl.com/infinity-visuals-vibrant-visuals-pack/',source:'MCPEDL'},
    {name:'ACD Shaders',summary:'بستهٔ گرافیکی برای Bedrock؛ به تنظیمات گرافیکی و نسخهٔ سازگار نیاز دارد.',url:'https://mcpedl.com/acd-shaders/',source:'MCPEDL'}
   ]
  }
 };
 const sourceUrls={
  java:{mods:'https://modrinth.com/mods',textures:'https://modrinth.com/resourcepacks',shaders:'https://modrinth.com/shaders'},
  bedrock:{mods:'https://mcpedl.com/',textures:'https://mcpedl.com/',shaders:'https://mcpedl.com/'}
 };
 function setActive(){
  document.querySelectorAll('#libraryTypeTabs [data-type]').forEach(b=>b.classList.toggle('active',b.dataset.type===type));
  document.querySelectorAll('#libraryPlatformTabs [data-platform]').forEach(b=>b.classList.toggle('active',b.dataset.platform===platform));
 }
 function draw(){
  const q=(search?.value||'').trim().toLocaleLowerCase();
  const shown=items.filter(x=>(x.name+' '+x.summary+' '+x.source).toLocaleLowerCase().includes(q));
  grid.innerHTML='';
  if(!shown.length){grid.innerHTML='<div class="library-empty">موردی پیدا نشد.</div>';}
  shown.forEach(x=>{
   const article=document.createElement('article');article.className='card library-card';
   const cover=document.createElement('div');cover.className='cover';
   const symbol=document.createElement('span');symbol.className='symbol';
   symbol.textContent=type==='mods'?'🧩':type==='textures'?'🧱':'🌅';
   cover.appendChild(symbol);
   const body=document.createElement('div');body.className='card-body';
   const h=document.createElement('h3');h.textContent=x.name;
   const p=document.createElement('p');p.textContent=x.summary;
   const meta=document.createElement('small');meta.className='library-footnote';
   meta.textContent=(platform==='java'?'Minecraft Java Edition':'Minecraft Bedrock Edition')+' • منبع: '+x.source;
   const actions=document.createElement('div');actions.className='card-actions';
   const a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='مشاهده صفحهٔ پروژه ↗';
   actions.appendChild(a);body.append(h,p,meta,actions);article.append(cover,body);grid.appendChild(article);
  });
  count.textContent=`نمایش ${shown.length} مورد از ${items.length} مورد`;
 }
 function load(){
  setActive();
  items=database[platform][type];
  status.className='compat-note';
  status.textContent=`۵ ${labels[type]} برای Minecraft ${platform==='java'?'Java':'Bedrock'}؛ فهرست ثابت است و هیچ اتصالی به سرور یا CurseForge ندارد.`;
  source.href=sourceUrls[platform][type];
  source.textContent='بازکردن منبع پروژه‌ها ↗';
  draw();
 }
 document.querySelectorAll('#libraryTypeTabs [data-type]').forEach(b=>b.addEventListener('click',()=>{type=b.dataset.type;if(search)search.value='';load()}));
 document.querySelectorAll('#libraryPlatformTabs [data-platform]').forEach(b=>b.addEventListener('click',()=>{platform=b.dataset.platform;if(search)search.value='';load()}));
 search?.addEventListener('input',draw);
 load();
})();
