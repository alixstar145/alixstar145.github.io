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
    {name:'FerriteCore',summary:'کاهش مصرف حافظه در Minecraft Java.',url:'https://modrinth.com/mod/ferrite-core',source:'Modrinth'},
    {name:'Fabric API',summary:'کتابخانهٔ پایه برای بسیاری از مودهای Fabric؛ نسخهٔ هماهنگ با بازی را انتخاب کن.',url:'https://modrinth.com/mod/fabric-api',source:'Modrinth'},
    {name:'Iris Shaders',summary:'بارگذار شیدر برای Minecraft Java؛ برای اجرای بسیاری از شیدرها استفاده می‌شود.',url:'https://modrinth.com/mod/iris',source:'Modrinth'},
    {name:'Mod Menu',summary:'نمایش فهرست مودهای نصب‌شده و دسترسی به تنظیمات آن‌ها.',url:'https://modrinth.com/mod/modmenu',source:'Modrinth'},
    {name:'AppleSkin',summary:'نمایش اطلاعات گرسنگی و ارزش غذایی خوراکی‌ها.',url:'https://modrinth.com/mod/appleskin',source:'Modrinth'},
    {name:'Jade',summary:'نمایش اطلاعات بلوک یا موجودی که به آن نگاه می‌کنی.',url:'https://modrinth.com/mod/jade',source:'Modrinth'},
    {name:"Xaero's Minimap",summary:'نقشهٔ کوچک برای کمک به پیدا کردن مسیرها و مکان‌ها.',url:'https://modrinth.com/mod/xaeros-minimap',source:'Modrinth'},
    {name:'Mouse Tweaks',summary:'بهبود کنترل ماوس برای جابه‌جایی آیتم‌ها در اینونتوری.',url:'https://modrinth.com/mod/mouse-tweaks',source:'Modrinth'},
    {name:'Cloth Config API',summary:'کتابخانهٔ تنظیمات موردنیاز برخی مودهای Minecraft.',url:'https://modrinth.com/mod/cloth-config',source:'Modrinth'},
    {name:'EMI',summary:'نمایش دستور ساخت و کاربرد آیتم‌ها با جست‌وجوی سریع.',url:'https://modrinth.com/mod/emi',source:'Modrinth'},
    {name:'ImmediatelyFast',summary:'بهینه‌سازی برخی عملیات گرافیکی برای اجرای روان‌تر بازی.',url:'https://modrinth.com/mod/immediatelyfast',source:'Modrinth'}
   ],
   textures:[
    {name:'Faithful 32x',summary:'بافت‌های دقیق‌تر با حفظ ظاهر اصلی ماینکرفت.',url:'https://modrinth.com/resourcepack/faithful-32x',source:'Modrinth'},
    {name:'Bare Bones',summary:'ظاهر ساده و رنگارنگ شبیه تریلرهای Minecraft.',url:'https://modrinth.com/resourcepack/bare-bones',source:'Modrinth'},
    {name:'Fresh Animations',summary:'انیمیشن‌های پویاتر برای موجودات؛ به EMF و ETF یا OptiFine نیاز دارد.',url:'https://modrinth.com/resourcepack/fresh-animations',source:'Modrinth'},
    {name:'Truthful',summary:'افزایش وضوح بافت‌ها با حفظ سبک نزدیک به نسخهٔ اصلی.',url:'https://modrinth.com/resourcepack/truthful',source:'Modrinth'},
    {name:'Bare Bones PBR x128',summary:'نسخهٔ با وضوح بالاتر و جزئیات PBR؛ مناسب سیستم‌های قوی‌تر.',url:'https://modrinth.com/resourcepack/bare-bones-pbr-x128',source:'Modrinth'},
    {name:'ModernArch',summary:'بافت‌های واقع‌گرایانه با حفظ رنگ‌ها و حال‌وهوای اصلی ماینکرفت؛ نسخه‌های پرجزئیات سنگین‌ترند.',url:'https://modrinth.com/resourcepack/modernarch',source:'Modrinth'},
    {name:'Excalibur',summary:'بستهٔ فانتزی با حال‌وهوای قرون‌وسطایی برای ساخت‌وساز و ماجراجویی.',url:'https://modrinth.com/resourcepack/excal',source:'Modrinth'},
    {name:'Patrix 32x',summary:'بافت‌های طبیعی و واقع‌گرایانه که برای استفاده همراه شیدر طراحی شده‌اند.',url:'https://modrinth.com/resourcepack/patrix-32x',source:'Modrinth'},
    {name:'Sapixcraft 32x',summary:'بافت‌های رنگارنگ و کارتونی با وضوح ۳۲×.',url:'https://modrinth.com/resourcepack/sapixcraft',source:'Modrinth'},
    {name:'JICKLUS',summary:'سبک روستایی و کلاسیک با حفظ حس آشنای Minecraft.',url:'https://modrinth.com/resourcepack/jicklus',source:'Modrinth'},
    {name:'Dokucraft Light',summary:'بستهٔ فانتزی الهام‌گرفته از بازی‌های نقش‌آفرینی قدیمی؛ سازگاری نسخه را بررسی کن.',url:'https://modrinth.com/project/dokucraft-light',source:'Modrinth'},
    {name:'AnimCraft',summary:'افزودن انیمیشن به بعضی آیتم‌های دوبعدی؛ برای نسخه‌های مشخص‌شده در صفحهٔ پروژه.',url:'https://modrinth.com/resourcepack/animcraft',source:'Modrinth'},
    {name:"Mizuno Connected Texture",summary:'افزونهٔ بافت‌های متصل برای Mizuno Craft 16؛ به بستهٔ اصلی نیاز دارد.',url:'https://modrinth.com/resourcepack/mizuno-connected-texture',source:'Modrinth'},
    {name:"Mizuno's Better Grass",summary:'تغییر ظاهر چمن برای Mizuno Craft 16؛ به بستهٔ اصلی نیاز دارد.',url:'https://modrinth.com/resourcepack/mizunos-better-grass',source:'Modrinth'},
    {name:"Mizuno's Better Crops",summary:'بهبود ظاهر محصولات کشاورزی برای Mizuno Craft؛ بستهٔ اصلی لازم است.',url:'https://modrinth.com/resourcepack/mizunos-better-crops',source:'Modrinth'}
   ],
   shaders:[
    {name:'Complementary Reimagined',summary:'نورپردازی، سایه و آب با حفظ حس اصلی ماینکرفت؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/complementary-reimagined',source:'Modrinth'},
    {name:'BSL Shaders',summary:'نورهای رنگی، سایه‌های پویا و جلوه‌های آب؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/bsl-shaders',source:'Modrinth'},
    {name:'MakeUp - Ultra Fast',summary:'شیدر قابل تنظیم با تمرکز بر تعادل کیفیت و کارایی.',url:'https://modrinth.com/shader/makeup-ultra-fast-shaders',source:'Modrinth'},
    {name:'Bliss Shaders',summary:'فضاسازی فانتزی و نورپردازی قابل تنظیم؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/bliss-shader',source:'Modrinth'},
    {name:'Photon Shaders',summary:'سبک نیمه‌واقعی با آب، آسمان، بازتاب و سایه‌های نرم.',url:'https://modrinth.com/shader/photon-shader',source:'Modrinth'},
    {name:'Super Duper Vanilla',summary:'شیدری با حال‌وهوای گرافیک رنگارنگ و نورپردازی سینمایی؛ نیازمند Iris یا نسخهٔ سازگار OptiFine.',url:'https://modrinth.com/shader/super-duper-vanilla',source:'Modrinth'},
    {name:'Nostalgia Shader',summary:'بازآفرینی حس شیدرهای قدیمی با سایه‌های نرم و مه حجمی؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/nostalgia-shader',source:'Modrinth'},
    {name:"Sildur's Basic Shaders",summary:'شیدر سبک با گزینه‌های قابل تنظیم؛ مناسب سیستم‌های ضعیف‌تر.',url:'https://modrinth.com/shader/N1BIOvQX',source:'Modrinth'},
    {name:'AstraLex Shaders',summary:'شیدر پرامکانات با جلوه‌های قابل تنظیم؛ نیازمند بارگذار سازگار.',url:'https://modrinth.com/shader/astralex-shaders',source:'Modrinth'},
    {name:'Miniature Shader',summary:'شیدری سبک با سایه و بازتاب؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/miniature-shader',source:'Modrinth'},
    {name:'Pastel Shaders',summary:'رنگ‌های ملایم و پاستلی با چند حالت نمایشی؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/pastel-shaders',source:'Modrinth'},
    {name:'Hysteria Shaders',summary:'نورپردازی و فضای تیره با تنظیمات گوناگون؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/hysteria-shaders',source:'Modrinth'},
    {name:'Potato Shaders',summary:'شیدری کم‌مصرف با جلوه‌های تصویری ساده؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/potato-shader',source:'Modrinth'},
    {name:'Kappa Shader',summary:'نورپردازی واقع‌گرایانه با سبک هنری؛ نیازمند Iris یا OptiFine.',url:'https://modrinth.com/shader/kappa-shader',source:'Modrinth'},
    {name:'Spooklementary',summary:'نسخه‌ای با فضای رازآلود و نورپردازی تیره؛ نیازمند Iris.',url:'https://modrinth.com/shader/spooklementary',source:'Modrinth'}
   ]
  },
  bedrock:{
   mods:[
    {name:'Furniture Expansion',summary:'مبلمان و وسایل تزئینی با سبک نزدیک به نسخهٔ اصلی؛ نسخهٔ بازی را بررسی کن.',url:'https://mcpedl.com/furniture-expansion/',source:'MCPEDL'},
    {name:'FURNICRAFT Furniture',summary:'مجموعه‌ای از مبلمان سه‌بعدی و وسایل قابل تعامل.',url:'https://mcpedl.com/furnicraft-furniture/',source:'MCPEDL'},
    {name:'DecoDrop Furniture Add-On',summary:'بلوک‌های تزئینی، میز، صندلی و وسایل دکوراسیون.',url:'https://mcpedl.com/decodrop-add-on/',source:'MCPEDL'},
    {name:"Kraftoid's Modern Furniture",summary:'مبلمان مدرن با رنگ‌بندی متنوع و قابلیت استفاده در Survival.',url:'https://mcpedl.com/kraftoids-modern-furniture-add-on/',source:'MCPEDL'},
    {name:'Home Electronics',summary:'وسایل الکترونیکی و دکور خانه مانند تلویزیون، رایانه و کنسول.',url:'https://mcpedl.com/home-electronics/',source:'MCPEDL'},
    {name:'Props And Furnitures Addon',summary:'مجموعه‌ای از وسایل دکوراسیون برای ساخت شهر و خانه؛ بعضی وسایل تعاملی‌اند.',url:'https://mcpedl.com/props-and-furnitures-addon/',source:'MCPEDL'},
    {name:'BONY162 Furniture Addon',summary:'مبلمان و وسایل خانه با قابلیت‌های تعاملی؛ نسخهٔ سازگار را بررسی کن.',url:'https://mcpedl.com/bony162-furniture-addon-1-2/',source:'MCPEDL'},
    {name:'Room Decoration',summary:'۴۰ وسیله برای تزئین اتاق و خانه؛ سازگار با Bedrock 1.21 یا جدیدتر طبق صفحهٔ پروژه.',url:'https://mcpedl.com/room-decoration/',source:'MCPEDL'},
    {name:'CMC Furniture',summary:'مبلمان مدرن و وسایل قابل تعامل برای ساخت‌وساز.',url:'https://mcpedl.com/cmc-furniture/',source:'MCPEDL'},
    {name:'Furniture+ (Updated!)',summary:'مبلمان و بلوک‌های تزئینی سه‌بعدی؛ توضیحات صفحه نیازمندی‌های آزمایشی را ذکر می‌کند.',url:'https://mcpedl.com/furniture-3d-addon/',source:'MCPEDL'},
    {name:'Modern Furniture | +750 Blocks',summary:'مجموعهٔ بزرگ مبلمان و وسایل دکوراسیون برای خانه و شهر.',url:'https://mcpedl.com/modern-furniture-survival-addon/',source:'MCPEDL'},
    {name:'Loled Furniture Beta',summary:'مبلمان کاربردی و تزئینی؛ قبل از نصب، نسخه و نیازمندی‌های صفحه را بررسی کن.',url:'https://mcpedl.com/loled-furniture/',source:'MCPEDL'},
    {name:'Farm Furniture',summary:'وسایل مزرعه و انبار مانند میز، نیمکت و ابزارهای کشاورزی.',url:'https://mcpedl.com/farm-furniture-harvesting-tractor-windmill/',source:'MCPEDL'},
    {name:'Pet Furniture',summary:'وسایل تزئینی برای حیوانات خانگی مانند خانهٔ سگ، جای خواب و آکواریوم.',url:'https://mcpedl.com/pet-furniture/',source:'MCPEDL'},
    {name:'DH Animals+',summary:'افزودن حیوانات متنوع با مدل، صدا و رفتارهای مخصوص به زیست‌بوم‌ها.',url:'https://mcpedl.com/dh-animals/',source:'MCPEDL'}
   ],
   textures:[
    {name:'MultiPixel Bedrock',summary:'بافت‌های 32x با ظاهر نزدیک به سبک اصلی بازی.',url:'https://mcpedl.com/multipixel-bedrock/',source:'MCPEDL'},
    {name:'La Nature by Carrot',summary:'جزئیات طبیعت، باران، مه، گل‌ها و صداهای محیطی.',url:'https://mcpedl.com/la-nature-by-carrot/',source:'MCPEDL'},
    {name:'DAILY BLOCKS Bedrock',summary:'بافت‌های سبک‌دار برای بلوک‌ها و رابط کاربری.',url:'https://mcpedl.com/daily-blocks-bedrock/',source:'MCPEDL'},
    {name:'F8thful',summary:'بافت‌های 8x با حفظ ظاهر آشنای Minecraft.',url:'https://mcpedl.com/f8thfull/',source:'MCPEDL'},
    {name:'Nostalgia-Craft',summary:'بازآفرینی ظاهر و حس بافت‌های قدیمی ماینکرفت.',url:'https://mcpedl.com/nostalgia-craft/',source:'MCPEDL'},
    {name:'Bare Bones Bedrock',summary:'ظاهر ساده و رنگارنگ شبیه تریلرهای Minecraft؛ صفحه دربارهٔ نسخه‌های Bedrock اطلاعات می‌دهد.',url:'https://mcpedl.com/bare-bones-be/',source:'MCPEDL'},
    {name:'Saturated for Bedrock Edition',summary:'رنگ‌های بلوک‌ها، آیتم‌ها و رابط کاربری را زنده‌تر می‌کند.',url:'https://mcpedl.com/saturated-pack-1/',source:'MCPEDL'},
    {name:'Nostalgia-Craft',summary:'بازآفرینی رنگ و ظاهر نسخه‌های قدیمی Minecraft Bedrock.',url:'https://mcpedl.com/nostalgia-craft/',source:'MCPEDL'},
    {name:'Better Falling Leaves',summary:'افزونهٔ بافت برگ‌های متنوع؛ قطعه‌ای از بستهٔ بزرگ‌تر La Nature است.',url:'https://mcpedl.com/better-falling-leaves-a-la-nature-fragment/',source:'MCPEDL'},
    {name:'Spudtatopack',summary:'تغییرات ساده در بافت برخی بلوک‌ها برای دنیای بقا.',url:'https://mcpedl.com/spudtato-pack/',source:'MCPEDL'},
    {name:'Sodium Refined',summary:'بستهٔ سبک با هدف کاهش جلوه‌های اضافی و بهبود روانی بازی.',url:'https://mcpedl.com/sodium-refined/',source:'MCPEDL'},
    {name:'DandelionXBE',summary:'بستهٔ 16× با سبک ساده و رنگ‌های روشن برای Bedrock.',url:'https://mcpedl.com/dandelionxbe/',source:'MCPEDL'},
    {name:'Realismo Graphics Renderdragon',summary:'تغییر جلوه‌های تصویری و نورپردازی برای RenderDragon؛ سازگاری دستگاه را بررسی کن.',url:'https://mcpedl.com/realismo-graphics-renderdragon/',source:'MCPEDL'},
    {name:'Armor Durability Viewer',summary:'نمایش میزان دوام زره در صفحهٔ موجودی؛ سازگاری نسخه را بررسی کن.',url:'https://mcpedl.com/armor-durability-viewer/',source:'MCPEDL'},
    {name:'Vanilla Vibrant Visuals',summary:'بهبود بافت‌ها و تنظیمات گرافیکی حالت Vibrant Visuals؛ به پشتیبانی دستگاه نیاز دارد.',url:'https://mcpedl.com/vanilla-pbr/',source:'MCPEDL'}
   ],
   shaders:[
    {name:'Definitive Vibrant Visuals',summary:'نور، سایه و آب پیشرفته؛ به پشتیبانی دستگاه از Vibrant Visuals نیاز دارد.',url:'https://mcpedl.com/definitive-vibrant-visuals/',source:'MCPEDL'},
    {name:'Immersive Visuals',summary:'جلوه‌های نور، بازتاب و آب برای حالت Vibrant Visuals.',url:'https://mcpedl.com/immersive-visuals-for-vibrant-visuals/',source:'MCPEDL'},
    {name:'Dreamy Visuals',summary:'بستهٔ گرافیکی برای Vibrant Visuals؛ سازگاری نسخه را بررسی کن.',url:'https://mcpedl.com/dreamy-vibrant-visuals/',source:'MCPEDL'},
    {name:'Infinity Visuals',summary:'جلوه‌های نور، مه و آب برای Vibrant Visuals؛ نیازمند پشتیبانی دستگاه.',url:'https://mcpedl.com/infinity-visuals-vibrant-visuals-pack/',source:'MCPEDL'},
    {name:'ACD Shaders',summary:'بستهٔ گرافیکی برای Bedrock؛ به تنظیمات گرافیکی و نسخهٔ سازگار نیاز دارد.',url:'https://mcpedl.com/acd-shaders/',source:'MCPEDL'},
    {name:'Sypher Vibrant Visuals',summary:'بستهٔ گرافیکی با بافت‌های PBR و مه؛ نیازمند پشتیبانی Vibrant Visuals.',url:'https://mcpedl.com/sypher-vibrant-visuals-pack/',source:'MCPEDL'},
    {name:'Prizma Visuals Legacy',summary:'جلوه‌های PBR، آسمان و نورپردازی؛ نیازمند Vibrant Visuals و نسخهٔ سازگار.',url:'https://mcpedl.com/prizma-pbr-deferred-pack/',source:'MCPEDL'},
    {name:'Unbound Visuals',summary:'فضای رنگی و مه حجمی با جلوه‌های آب؛ نیازمند Vibrant Visuals.',url:'https://mcpedl.com/unbound-visuals/',source:'MCPEDL'},
    {name:'Cinematic Visuals',summary:'آب، بازتاب، نور و مه سینمایی؛ دستگاه باید Vibrant Visuals را پشتیبانی کند.',url:'https://mcpedl.com/cinematic-visuals-shader-vibrant-visuals-pack/',source:'MCPEDL'},
    {name:"Lancers Vibrant Visuals",summary:'بستهٔ گرافیکی با گزینه‌های سبک‌تر و سنگین‌تر؛ نیازمند پشتیبانی Vibrant Visuals.',url:'https://mcpedl.com/lancers-vibrant-visuals-pack-low-and-high-end/',source:'MCPEDL'},
    {name:'Vanilla Reforged',summary:'نورپردازی، مه و بافت‌های PBR با سبک نزدیک به نسخهٔ اصلی؛ نیازمند Vibrant Visuals.',url:'https://mcpedl.com/vanilla-reforged-deferred-cf/',source:'MCPEDL'},
    {name:'Droplet Shader',summary:'جلوه‌های نرم و رنگ‌های ملایم در حالت Vibrant Visuals؛ پشتیبانی دستگاه لازم است.',url:'https://mcpedl.com/droplet-shader/',source:'MCPEDL'},
    {name:'Refined Deferred',summary:'بستهٔ گرافیکی Deferred برای Bedrock؛ به حالت Vibrant Visuals سازگار نیاز دارد.',url:'https://mcpedl.com/refined-deferred-vibrant-visuals-pack/',source:'MCPEDL'},
    {name:'CartoonGlow Shaders',summary:'جلوه‌های رنگارنگ در قالب Vibrant Visuals؛ سازگاری دستگاه را بررسی کن.',url:'https://mcpedl.com/cartoonglow-shaders-vibrant-visuals-pack/',source:'MCPEDL'},
    {name:'Prismatic Visuals',summary:'آسمان، آب، مه حجمی و جلوه‌های محیطی با چند سطح عملکرد؛ نیازمند Vibrant Visuals.',url:'https://mcpedl.com/prismatic-visuals-a-vibrant-visuals-pack/',source:'MCPEDL'}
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
  status.textContent=`۱۵ ${labels[type]} برای Minecraft ${platform==='java'?'Java':'Bedrock'}؛ فهرست ثابت است و هیچ اتصالی به سرور یا CurseForge ندارد.`;
  source.href=sourceUrls[platform][type];
  source.textContent='بازکردن منبع پروژه‌ها ↗';
  draw();
 }
 document.querySelectorAll('#libraryTypeTabs [data-type]').forEach(b=>b.addEventListener('click',()=>{type=b.dataset.type;if(search)search.value='';load()}));
 document.querySelectorAll('#libraryPlatformTabs [data-platform]').forEach(b=>b.addEventListener('click',()=>{platform=b.dataset.platform;if(search)search.value='';load()}));
 search?.addEventListener('input',draw);
 load();
})();
