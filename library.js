// ALI X STAR — isolated Minecraft library module
/* کتابخانهٔ زندهٔ Java و Bedrock: اطلاعات و پوسترها از Worker دریافت می‌شوند */
(()=>{
 const API_BASE='https://ali-x-star-api.mersanamabod.workers.dev';
 let type='mods',platform='java',items=[];
 const grid=$('#liveLibraryGrid'),status=$('#libraryStatus'),count=$('#liveLibraryCount'),search=$('#liveLibrarySearch'),source=$('#librarySourceLink');
 const labels={mods:'مدها',textures:'تکسچرپک‌ها',shaders:'شیدرها'};
 const sourceUrls={
  java:{mods:'https://www.curseforge.com/minecraft/search?class=mc-mods',textures:'https://www.curseforge.com/minecraft/search?class=texture-packs',shaders:'https://www.curseforge.com/minecraft/search?class=shaders'},
  bedrock:{mods:'https://www.curseforge.com/minecraft-bedrock/search?class=addons',textures:'https://www.curseforge.com/minecraft-bedrock/search?class=texture-packs',shaders:'https://www.curseforge.com/minecraft-bedrock/search?class=texture-packs&search=shader'}
 };
 function setActive(){
  [...document.querySelectorAll('#libraryTypeTabs [data-type]')].forEach(b=>b.classList.toggle('active',b.dataset.type===type));
  [...document.querySelectorAll('#libraryPlatformTabs [data-platform]')].forEach(b=>b.classList.toggle('active',b.dataset.platform===platform));
 }
 function draw(){
  const q=search.value.trim().toLocaleLowerCase();
  const shown=items.filter(x=>(x.name+' '+(x.summary||'')).toLocaleLowerCase().includes(q));
  grid.innerHTML='';
  if(!shown.length){grid.innerHTML='<div class="library-empty">موردی پیدا نشد.</div>';}
  shown.forEach(x=>{
   const article=document.createElement('article');article.className='card library-card';
   const cover=document.createElement('div');cover.className='cover';
   if(x.image){const img=document.createElement('img');img.src=x.image;img.alt='پوستر '+x.name;img.loading='lazy';img.referrerPolicy='no-referrer';cover.appendChild(img);}
   else{const symbol=document.createElement('span');symbol.className='symbol';symbol.textContent=type==='mods'?'🧩':type==='textures'?'🧱':'🌅';cover.appendChild(symbol);}
   const body=document.createElement('div');body.className='card-body';
   const h=document.createElement('h3');h.textContent=x.name;
   const p=document.createElement('p');p.textContent=x.summary||'توضیحی در صفحهٔ پروژه درج شده است.';
   const meta=document.createElement('small');meta.className='library-footnote';meta.textContent=platform==='java'?'Minecraft Java Edition':'Minecraft Bedrock Edition';
   const actions=document.createElement('div');actions.className='card-actions';
   const a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='مشاهده صفحه پروژه ↗';
   actions.appendChild(a);body.append(h,p,meta,actions);article.append(cover,body);grid.appendChild(article);
  });
  count.textContent=`${shown.length} پروژه از ${items.length} پروژهٔ دریافت‌شده`;
 }
 async function load(){
  setActive();items=[];grid.innerHTML='';status.className='compat-note loading';status.textContent='در حال دریافت پروژه‌های واقعی و پوسترها از CurseForge…';count.textContent='در حال بارگذاری…';
  source.href=sourceUrls[platform][type];
  try{
   const url=new URL(API_BASE+'/library');url.searchParams.set('platform',platform);url.searchParams.set('type',type);url.searchParams.set('limit','100');
   const res=await fetch(url.toString(),{headers:{'Accept':'application/json'}});
   const data=await res.json();
   if(!res.ok)throw new Error(data.error||'خطا در دریافت اطلاعات');
   items=Array.isArray(data.items)?data.items:[];
   status.className='compat-note';
   status.textContent=items.length>=100?'۱۰۰ پروژهٔ واقعی دریافت شد. پوسترها و لینک‌ها از اطلاعات پروژه هستند.':`تعداد ${items.length} پروژهٔ قابل‌نمایش از منبع دریافت شد؛ تعداد واقعی به نتایج موجود در دسته بستگی دارد.`;
   draw();
  }catch(err){
   status.className='compat-note error';
   status.textContent='اتصال به کتابخانه برقرار نشد. ابتدا Worker را با فایل همراه این صفحه منتشر کن و کلید API را در بخش Secrets تنظیم کن. جزئیات: '+err.message;
   count.textContent='فهرست هنوز دریافت نشده است.';
   grid.innerHTML='<div class="library-empty">پس از راه‌اندازی Worker، پوسترها و پروژه‌های واقعی اینجا نمایش داده می‌شوند.</div>';
  }
 }
 [...document.querySelectorAll('#libraryTypeTabs [data-type]')].forEach(b=>b.addEventListener('click',()=>{type=b.dataset.type;search.value='';load()}));
 [...document.querySelectorAll('#libraryPlatformTabs [data-platform]')].forEach(b=>b.addEventListener('click',()=>{platform=b.dataset.platform;search.value='';load()}));
 search.addEventListener('input',draw);
 load();
})();
