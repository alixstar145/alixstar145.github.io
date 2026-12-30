// ALI X STAR — offline Minecraft library
// 30 hand-picked project pages from Modrinth and MCPEDL. No API / Worker / CurseForge calls.
(()=>{
 'use strict';
 const $ = s => document.querySelector(s);
 let type='mods', platform='java', items=[], visibleLimit=12;
 const grid=$('#liveLibraryGrid'), status=$('#libraryStatus'), count=$('#liveLibraryCount'), more=$('#libraryShowMore');
 const search=$('#liveLibrarySearch'), source=$('#librarySourceLink');
 const labels={mods:'مدها و Add-onها',textures:'ریسورس‌پک‌ها',shaders:'شیدرها'};
 const database={
  "java": {
    "mods": [
      {
        "name": "Sodium",
        "summary": "بهینه‌سازی رندر و افزایش روانی اجرای Minecraft Java.",
        "url": "https://modrinth.com/mod/sodium",
        "source": "Modrinth"
      },
      {
        "name": "Lithium",
        "summary": "بهینه‌سازی منطق بازی و پردازش‌های جهان.",
        "url": "https://modrinth.com/mod/lithium",
        "source": "Modrinth"
      },
      {
        "name": "Just Enough Items (JEI)",
        "summary": "نمایش آیتم‌ها و دستور ساخت آن‌ها در بازی.",
        "url": "https://modrinth.com/mod/jei",
        "source": "Modrinth"
      },
      {
        "name": "Entity Culling",
        "summary": "کاهش پردازش موجودات و بلوک‌هایی که دیده نمی‌شوند.",
        "url": "https://modrinth.com/mod/entityculling",
        "source": "Modrinth"
      },
      {
        "name": "FerriteCore",
        "summary": "کاهش مصرف حافظه در Minecraft Java.",
        "url": "https://modrinth.com/mod/ferrite-core",
        "source": "Modrinth"
      },
      {
        "name": "Fabric API",
        "summary": "کتابخانهٔ پایه برای بسیاری از مودهای Fabric؛ نسخهٔ هماهنگ با بازی را انتخاب کن.",
        "url": "https://modrinth.com/mod/fabric-api",
        "source": "Modrinth"
      },
      {
        "name": "Iris Shaders",
        "summary": "بارگذار شیدر برای Minecraft Java؛ برای اجرای بسیاری از شیدرها استفاده می‌شود.",
        "url": "https://modrinth.com/mod/iris",
        "source": "Modrinth"
      },
      {
        "name": "Mod Menu",
        "summary": "نمایش فهرست مودهای نصب‌شده و دسترسی به تنظیمات آن‌ها.",
        "url": "https://modrinth.com/mod/modmenu",
        "source": "Modrinth"
      },
      {
        "name": "AppleSkin",
        "summary": "نمایش اطلاعات خوراکی‌ها و گرسنگی.",
        "url": "https://modrinth.com/mod/appleskin",
        "source": "Modrinth"
      },
      {
        "name": "Jade",
        "summary": "نمایش اطلاعات بلوک یا موجودی که به آن نگاه می‌کنی.",
        "url": "https://modrinth.com/mod/jade",
        "source": "Modrinth"
      },
      {
        "name": "Xaero's Minimap",
        "summary": "نقشهٔ کوچک برای کمک به پیدا کردن مسیرها و مکان‌ها.",
        "url": "https://modrinth.com/mod/xaeros-minimap",
        "source": "Modrinth"
      },
      {
        "name": "Mouse Tweaks",
        "summary": "بهبود کنترل ماوس برای جابه‌جایی آیتم‌ها در اینونتوری.",
        "url": "https://modrinth.com/mod/mouse-tweaks",
        "source": "Modrinth"
      },
      {
        "name": "Cloth Config API",
        "summary": "کتابخانهٔ تنظیمات موردنیاز برخی مودهای Minecraft.",
        "url": "https://modrinth.com/mod/cloth-config",
        "source": "Modrinth"
      },
      {
        "name": "EMI",
        "summary": "نمایش دستور ساخت و کاربرد آیتم‌ها با جست‌وجوی سریع.",
        "url": "https://modrinth.com/mod/emi",
        "source": "Modrinth"
      },
      {
        "name": "ImmediatelyFast",
        "summary": "بهبود برخی عملیات گرافیکی.",
        "url": "https://modrinth.com/mod/immediatelyfast",
        "source": "Modrinth"
      },
      {
        "name": "YetAnotherConfigLib",
        "summary": "کتابخانهٔ تنظیمات برای مودهای سازگار.",
        "url": "https://modrinth.com/mod/yet-another-config-lib",
        "source": "Modrinth"
      },
      {
        "name": "Fabric Language Kotlin",
        "summary": "پشتیبانی از مودهای نوشته‌شده با Kotlin.",
        "url": "https://modrinth.com/mod/fabric-language-kotlin",
        "source": "Modrinth"
      },
      {
        "name": "Xaero’s World Map",
        "summary": "نمایش نقشهٔ کامل جهان و نقاط کشف‌شده.",
        "url": "https://modrinth.com/mod/xaeros-world-map",
        "source": "Modrinth"
      },
      {
        "name": "VeinMiner",
        "summary": "استخراج گروهی بلوک‌های هم‌نوع با یک ابزار.",
        "url": "https://modrinth.com/mod/veinminer",
        "source": "Modrinth"
      },
      {
        "name": "Entity Model Features",
        "summary": "پشتیبانی از مدل‌های سفارشی موجودات.",
        "url": "https://modrinth.com/mod/entity-model-features",
        "source": "Modrinth"
      },
      {
        "name": "Entity Texture Features",
        "summary": "پشتیبانی از بافت‌های سفارشی و متغیر موجودات.",
        "url": "https://modrinth.com/mod/entity-texture-features",
        "source": "Modrinth"
      },
      {
        "name": "Sodium Extra",
        "summary": "تنظیمات تکمیلی برای Sodium.",
        "url": "https://modrinth.com/mod/sodium-extra",
        "source": "Modrinth"
      },
      {
        "name": "Architectury API",
        "summary": "کتابخانهٔ سازگاری برای مودهای چندبارگذار.",
        "url": "https://modrinth.com/mod/architectury-api",
        "source": "Modrinth"
      },
      {
        "name": "Not Enough Animations",
        "summary": "افزودن انیمیشن‌های بیشتر به بازیکن.",
        "url": "https://modrinth.com/mod/not-enough-animations",
        "source": "Modrinth"
      },
      {
        "name": "ModernFix",
        "summary": "بهینه‌سازی بارگذاری و مصرف منابع بازی.",
        "url": "https://modrinth.com/mod/modernfix",
        "source": "Modrinth"
      },
      {
        "name": "Dynamic FPS",
        "summary": "کاهش مصرف منابع هنگام بی‌استفاده بودن بازی.",
        "url": "https://modrinth.com/mod/dynamic-fps",
        "source": "Modrinth"
      },
      {
        "name": "Debugify",
        "summary": "رفع تعدادی از ایرادهای شناخته‌شدهٔ بازی.",
        "url": "https://modrinth.com/mod/debugify",
        "source": "Modrinth"
      },
      {
        "name": "BetterF3",
        "summary": "نمایش اطلاعات فنی با رابط قابل تنظیم.",
        "url": "https://modrinth.com/mod/betterf3",
        "source": "Modrinth"
      },
      {
        "name": "Controlling",
        "summary": "جست‌وجو و مدیریت کلیدهای کنترل.",
        "url": "https://modrinth.com/mod/controlling",
        "source": "Modrinth"
      },
      {
        "name": "Inventory Profiles Next",
        "summary": "مرتب‌سازی و مدیریت آسان‌تر اینونتوری.",
        "url": "https://modrinth.com/mod/inventory-profiles-next",
        "source": "Modrinth"
      },
      {
        "name": "Mouse Wheelie",
        "summary": "امکانات بیشتر برای جابه‌جایی آیتم‌ها.",
        "url": "https://modrinth.com/mod/mouse-wheelie",
        "source": "Modrinth"
      },
      {
        "name": "ShulkerBoxTooltip",
        "summary": "نمایش محتویات شالکر با راهنمای شناور.",
        "url": "https://modrinth.com/mod/shulkerboxtooltip",
        "source": "Modrinth"
      },
      {
        "name": "Chat Heads",
        "summary": "نمایش چهرهٔ بازیکن کنار پیام‌های چت.",
        "url": "https://modrinth.com/mod/chat-heads",
        "source": "Modrinth"
      },
      {
        "name": "Sound Physics Remastered",
        "summary": "بهبود بازتاب و انتشار صدا در محیط.",
        "url": "https://modrinth.com/mod/sound-physics-remastered",
        "source": "Modrinth"
      },
      {
        "name": "Presence Footsteps",
        "summary": "افزودن صداهای قدم متناسب با سطح.",
        "url": "https://modrinth.com/mod/presence-footsteps",
        "source": "Modrinth"
      },
      {
        "name": "Visuality",
        "summary": "افکت‌های بصری کوچک برای محیط بازی.",
        "url": "https://modrinth.com/mod/visuality",
        "source": "Modrinth"
      },
      {
        "name": "Falling Leaves",
        "summary": "افکت برگ‌های در حال سقوط.",
        "url": "https://modrinth.com/mod/falling-leaves",
        "source": "Modrinth"
      },
      {
        "name": "Effective",
        "summary": "افکت‌های محیطی برای آب و آبشارها.",
        "url": "https://modrinth.com/mod/effective",
        "source": "Modrinth"
      },
      {
        "name": "Nature’s Compass",
        "summary": "ابزاری برای پیدا کردن زیست‌بوم‌ها.",
        "url": "https://modrinth.com/mod/natures-compass",
        "source": "Modrinth"
      },
      {
        "name": "Explorer’s Compass",
        "summary": "کمک به پیدا کردن سازه‌های تولیدشده.",
        "url": "https://modrinth.com/mod/explorers-compass",
        "source": "Modrinth"
      },
      {
        "name": "Waystones",
        "summary": "امکان جابه‌جایی میان سنگ‌های راه.",
        "url": "https://modrinth.com/mod/waystones",
        "source": "Modrinth"
      },
      {
        "name": "Comforts",
        "summary": "افزودن کیسه‌خواب و بانوج.",
        "url": "https://modrinth.com/mod/comforts",
        "source": "Modrinth"
      },
      {
        "name": "Carry On",
        "summary": "برداشتن و جابه‌جایی برخی موجودات و بلوک‌ها.",
        "url": "https://modrinth.com/mod/carry-on",
        "source": "Modrinth"
      },
      {
        "name": "Farmer’s Delight",
        "summary": "گسترش کشاورزی و آشپزی در بازی.",
        "url": "https://modrinth.com/mod/farmers-delight",
        "source": "Modrinth"
      },
      {
        "name": "Cooking for Blockheads",
        "summary": "افزودن ابزارهای آشپزخانه و دستورهای پخت.",
        "url": "https://modrinth.com/mod/cooking-for-blockheads",
        "source": "Modrinth"
      },
      {
        "name": "Supplementaries",
        "summary": "بلوک‌ها و ابزارهای تزئینی و کاربردی.",
        "url": "https://modrinth.com/mod/supplementaries",
        "source": "Modrinth"
      },
      {
        "name": "Chipped",
        "summary": "تنوع بیشتر در ظاهر بلوک‌های ساختمانی.",
        "url": "https://modrinth.com/mod/chipped",
        "source": "Modrinth"
      },
      {
        "name": "Decorative Blocks",
        "summary": "افزودن بلوک‌های تزئینی برای ساخت‌وساز.",
        "url": "https://modrinth.com/mod/decorative-blocks",
        "source": "Modrinth"
      },
      {
        "name": "WorldEdit",
        "summary": "ابزار ساخت و ویرایش سریع سازه‌ها.",
        "url": "https://modrinth.com/mods?q=WorldEdit",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Litematica",
        "summary": "نمایش نقشهٔ ساخت سازه‌ها در جهان.",
        "url": "https://modrinth.com/mods?q=Litematica",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Axiom",
        "summary": "ابزارهای پیشرفتهٔ ساخت و ویرایش جهان.",
        "url": "https://modrinth.com/mods?q=Axiom",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "MiniHUD",
        "summary": "نمایش اطلاعات کمکی روی صفحه.",
        "url": "https://modrinth.com/mods?q=MiniHUD",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Tweakeroo",
        "summary": "مجموعه‌ای از تنظیمات و امکانات کاربردی.",
        "url": "https://modrinth.com/mods?q=Tweakeroo",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Carpet",
        "summary": "ابزارهای فنی و مدیریتی برای جهان بازی.",
        "url": "https://modrinth.com/mods?q=Carpet",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Effortless Structure",
        "summary": "ساخت سریع‌تر سازه‌ها با ابزارهای کپی و الگو.",
        "url": "https://modrinth.com/mods?q=Effortless%20Structure",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Chisels & Bits",
        "summary": "ساخت جزئیات ریز با قطعات کوچک بلوک.",
        "url": "https://modrinth.com/mods?q=Chisels%20%26%20Bits",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Create",
        "summary": "ماشین‌ها و سامانه‌های مکانیکی برای ساخت‌وساز.",
        "url": "https://modrinth.com/mods?q=Create",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Applied Energistics 2",
        "summary": "سامانهٔ ذخیره‌سازی و مدیریت آیتم‌ها.",
        "url": "https://modrinth.com/mods?q=Applied%20Energistics%202",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Refined Storage",
        "summary": "شبکهٔ دیجیتال برای مرتب‌سازی و ذخیرهٔ آیتم‌ها.",
        "url": "https://modrinth.com/mods?q=Refined%20Storage",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Botania",
        "summary": "بازی با گل‌ها و سامانه‌های جادویی و تزئینی.",
        "url": "https://modrinth.com/mods?q=Botania",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Croptopia",
        "summary": "گسترش محصولات کشاورزی و خوراکی‌ها.",
        "url": "https://modrinth.com/mods?q=Croptopia",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Serene Seasons",
        "summary": "تغییر فصل‌ها در جهان بازی.",
        "url": "https://modrinth.com/mods?q=Serene%20Seasons",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Biomes O Plenty",
        "summary": "افزودن زیست‌بوم‌های متنوع.",
        "url": "https://modrinth.com/mods?q=Biomes%20O%20Plenty",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Terralith",
        "summary": "تنوع بیشتر در نسل زمین و زیست‌بوم‌ها.",
        "url": "https://modrinth.com/mods?q=Terralith",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Regions Unexplored",
        "summary": "افزودن مناطق و محیط‌های تازه.",
        "url": "https://modrinth.com/mods?q=Regions%20Unexplored",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "JourneyMap",
        "summary": "نقشهٔ جهان و نشانگر مکان‌ها.",
        "url": "https://modrinth.com/mods?q=JourneyMap",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Antique Atlas",
        "summary": "نقشهٔ قابل حمل با ظاهر کلاسیک.",
        "url": "https://modrinth.com/mods?q=Antique%20Atlas",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Map Atlases",
        "summary": "ساخت و استفاده از اطلس نقشه.",
        "url": "https://modrinth.com/mods?q=Map%20Atlases",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Inventory Sorter",
        "summary": "مرتب‌سازی سریع آیتم‌های موجودی.",
        "url": "https://modrinth.com/mods?q=Inventory%20Sorter",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Advancements",
        "summary": "رابط بهتر برای پیشرفت‌های بازی.",
        "url": "https://modrinth.com/mods?q=Better%20Advancements",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Advancement Plaques",
        "summary": "نمایش زیباتر اعلان پیشرفت‌ها.",
        "url": "https://modrinth.com/mods?q=Advancement%20Plaques",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "AmbientSounds",
        "summary": "افزودن صداهای محیطی.",
        "url": "https://modrinth.com/mods?q=AmbientSounds",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Dynamic Surroundings",
        "summary": "جزئیات بیشتر برای فضای صوتی و محیط.",
        "url": "https://modrinth.com/mods?q=Dynamic%20Surroundings",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "LambDynamicLights",
        "summary": "نورپردازی پویا برای منابع نور.",
        "url": "https://modrinth.com/mods?q=LambDynamicLights",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "3D Skin Layers",
        "summary": "نمایش لایه‌های پوسته به شکل سه‌بعدی.",
        "url": "https://modrinth.com/mods?q=3D%20Skin%20Layers",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Shoulder Surfing Reloaded",
        "summary": "تنظیم زاویهٔ دوربین سوم‌شخص.",
        "url": "https://modrinth.com/mods?q=Shoulder%20Surfing%20Reloaded",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Zoomify",
        "summary": "ابزار بزرگ‌نمایی قابل تنظیم.",
        "url": "https://modrinth.com/mods?q=Zoomify",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Ok Zoomer",
        "summary": "امکان زوم با تنظیمات بیشتر.",
        "url": "https://modrinth.com/mods?q=Ok%20Zoomer",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "WI Zoom",
        "summary": "افزودن قابلیت زوم به بازی.",
        "url": "https://modrinth.com/mods?q=WI%20Zoom",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Mount HUD",
        "summary": "نمایش بهتر اطلاعات هنگام سواری.",
        "url": "https://modrinth.com/mods?q=Better%20Mount%20HUD",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Enchantment Descriptions",
        "summary": "توضیح سادهٔ افسون‌ها در رابط بازی.",
        "url": "https://modrinth.com/mods?q=Enchantment%20Descriptions",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Roughly Enough Items",
        "summary": "جست‌وجوی دستور ساخت و کاربرد آیتم‌ها.",
        "url": "https://modrinth.com/mods?q=Roughly%20Enough%20Items",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Crafting Tweaks",
        "summary": "میانبرهای کاربردی برای میز ساخت.",
        "url": "https://modrinth.com/mods?q=Crafting%20Tweaks",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Polymorph",
        "summary": "انتخاب میان دستورهای ساخت هم‌نام.",
        "url": "https://modrinth.com/mods?q=Polymorph",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Charm",
        "summary": "مجموعه‌ای از بهبودهای کوچک و تزئینی.",
        "url": "https://modrinth.com/mods?q=Charm",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Bridges",
        "summary": "افزودن مدل‌های متنوع پل.",
        "url": "https://modrinth.com/mods?q=Macaw%20Bridges",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Doors",
        "summary": "افزودن مدل‌های متنوع در.",
        "url": "https://modrinth.com/mods?q=Macaw%20Doors",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Windows",
        "summary": "افزودن پنجره‌های تزئینی.",
        "url": "https://modrinth.com/mods?q=Macaw%20Windows",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Furniture",
        "summary": "مبلمان برای ساخت خانه.",
        "url": "https://modrinth.com/mods?q=Macaw%20Furniture",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Roofs",
        "summary": "قطعات متنوع برای سقف ساختمان.",
        "url": "https://modrinth.com/mods?q=Macaw%20Roofs",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Lights",
        "summary": "چراغ‌ها و منابع نور تزئینی.",
        "url": "https://modrinth.com/mods?q=Macaw%20Lights",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Paths and Pavings",
        "summary": "مسیرها و کف‌پوش‌های متنوع.",
        "url": "https://modrinth.com/mods?q=Macaw%20Paths%20and%20Pavings",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Trapdoors",
        "summary": "دریچه‌های تزئینی و کاربردی.",
        "url": "https://modrinth.com/mods?q=Macaw%20Trapdoors",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Fences and Walls",
        "summary": "نرده‌ها و دیوارهای متنوع.",
        "url": "https://modrinth.com/mods?q=Macaw%20Fences%20and%20Walls",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Paintings",
        "summary": "تابلوهای تزئینی بیشتر.",
        "url": "https://modrinth.com/mods?q=Macaw%20Paintings",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Macaw Holidays",
        "summary": "تزئینات مناسب جشن‌ها.",
        "url": "https://modrinth.com/mods?q=Macaw%20Holidays",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Let's Do Bakery",
        "summary": "گسترش نانوایی و خوراکی‌های بازی.",
        "url": "https://modrinth.com/mods?q=Let%27s%20Do%20Bakery",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Let's Do Candlelight",
        "summary": "افزودن غذاها و تزئینات رستورانی.",
        "url": "https://modrinth.com/mods?q=Let%27s%20Do%20Candlelight",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Create Deco",
        "summary": "Decorative blocks and details for creative building.",
        "url": "https://modrinth.com/mods?q=Create%20Deco",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Lets Do Apiary",
        "summary": "Beekeeping and garden-themed content for Minecraft.",
        "url": "https://modrinth.com/mods?q=Lets%20Do%20Apiary",
        "source": "Modrinth · جست‌وجو",
        "search": true
      }
    ],
    "textures": [
      {
        "name": "Faithful 32x",
        "summary": "بافت‌های دقیق‌تر با حفظ ظاهر اصلی ماینکرفت.",
        "url": "https://modrinth.com/resourcepack/faithful-32x",
        "source": "Modrinth"
      },
      {
        "name": "Bare Bones",
        "summary": "ظاهر ساده و رنگارنگ شبیه تریلرهای Minecraft.",
        "url": "https://modrinth.com/resourcepack/bare-bones",
        "source": "Modrinth"
      },
      {
        "name": "Fresh Animations",
        "summary": "انیمیشن‌های پویاتر برای موجودات؛ به EMF و ETF یا OptiFine نیاز دارد.",
        "url": "https://modrinth.com/resourcepack/fresh-animations",
        "source": "Modrinth"
      },
      {
        "name": "Truthful",
        "summary": "افزایش وضوح بافت‌ها با حفظ سبک نزدیک به نسخهٔ اصلی.",
        "url": "https://modrinth.com/resourcepack/truthful",
        "source": "Modrinth"
      },
      {
        "name": "Bare Bones PBR x128",
        "summary": "نسخهٔ با وضوح بالاتر و جزئیات PBR؛ مناسب سیستم‌های قوی‌تر.",
        "url": "https://modrinth.com/resourcepack/bare-bones-pbr-x128",
        "source": "Modrinth"
      },
      {
        "name": "ModernArch",
        "summary": "بافت‌های واقع‌گرایانه با حفظ رنگ‌ها و حال‌وهوای اصلی ماینکرفت؛ نسخه‌های پرجزئیات سنگین‌ترند.",
        "url": "https://modrinth.com/resourcepack/modernarch",
        "source": "Modrinth"
      },
      {
        "name": "Excalibur",
        "summary": "بستهٔ فانتزی با حال‌وهوای قرون‌وسطایی برای ساخت‌وساز و ماجراجویی.",
        "url": "https://modrinth.com/resourcepack/excal",
        "source": "Modrinth"
      },
      {
        "name": "Patrix 32x",
        "summary": "بافت‌های طبیعی و واقع‌گرایانه که برای استفاده همراه شیدر طراحی شده‌اند.",
        "url": "https://modrinth.com/resourcepack/patrix-32x",
        "source": "Modrinth"
      },
      {
        "name": "Sapixcraft 32x",
        "summary": "بافت‌های رنگارنگ و کارتونی با وضوح ۳۲×.",
        "url": "https://modrinth.com/resourcepack/sapixcraft",
        "source": "Modrinth"
      },
      {
        "name": "JICKLUS",
        "summary": "سبک روستایی و کلاسیک با حفظ حس آشنای Minecraft.",
        "url": "https://modrinth.com/resourcepack/jicklus",
        "source": "Modrinth"
      },
      {
        "name": "Dokucraft Light",
        "summary": "بستهٔ فانتزی الهام‌گرفته از بازی‌های نقش‌آفرینی قدیمی؛ سازگاری نسخه را بررسی کن.",
        "url": "https://modrinth.com/project/dokucraft-light",
        "source": "Modrinth"
      },
      {
        "name": "AnimCraft",
        "summary": "افزودن انیمیشن به بعضی آیتم‌های دوبعدی؛ برای نسخه‌های مشخص‌شده در صفحهٔ پروژه.",
        "url": "https://modrinth.com/resourcepack/animcraft",
        "source": "Modrinth"
      },
      {
        "name": "Mizuno Connected Texture",
        "summary": "افزونهٔ بافت‌های متصل برای Mizuno Craft 16؛ به بستهٔ اصلی نیاز دارد.",
        "url": "https://modrinth.com/resourcepack/mizuno-connected-texture",
        "source": "Modrinth"
      },
      {
        "name": "Mizuno's Better Grass",
        "summary": "تغییر ظاهر چمن برای Mizuno Craft 16؛ به بستهٔ اصلی نیاز دارد.",
        "url": "https://modrinth.com/resourcepack/mizunos-better-grass",
        "source": "Modrinth"
      },
      {
        "name": "Mizuno's Better Crops",
        "summary": "بهبود ظاهر محصولات کشاورزی برای Mizuno Craft؛ بستهٔ اصلی لازم است.",
        "url": "https://modrinth.com/resourcepack/mizunos-better-crops",
        "source": "Modrinth"
      },
      {
        "name": "Motschen’s Better Leaves",
        "summary": "بهبود ظاهر برگ‌ها با سازگاری گسترده.",
        "url": "https://modrinth.com/resourcepack/motschens-better-leaves",
        "source": "Modrinth"
      },
      {
        "name": "Dramatic Skys",
        "summary": "آسمان‌های باجزئیات و ابرهای طبیعی‌تر.",
        "url": "https://modrinth.com/resourcepack/dramatic-skys",
        "source": "Modrinth"
      },
      {
        "name": "Fast Better Grass",
        "summary": "نمایش چمن یکدست‌تر با عملکرد مناسب.",
        "url": "https://modrinth.com/resourcepack/fast-better-grass",
        "source": "Modrinth"
      },
      {
        "name": "Fullbright UB",
        "summary": "روشنایی بیشتر محیط برای دید بهتر.",
        "url": "https://modrinth.com/resourcepack/fullbright-ub",
        "source": "Modrinth"
      },
      {
        "name": "Fresh Moves",
        "summary": "انیمیشن‌های متنوع‌تر برای بازیکن.",
        "url": "https://modrinth.com/resourcepack/fresh-moves",
        "source": "Modrinth"
      },
      {
        "name": "Fresh Animations Extensions",
        "summary": "بسته‌های تکمیلی برای Fresh Animations.",
        "url": "https://modrinth.com/resourcepack/fresh-animations-extensions",
        "source": "Modrinth"
      },
      {
        "name": "New Glowing Ores",
        "summary": "درخشان‌تر کردن ظاهر سنگ‌های معدنی.",
        "url": "https://modrinth.com/resourcepack/new-glowing-ores",
        "source": "Modrinth"
      },
      {
        "name": "Default Dark Mode",
        "summary": "تم تیره برای رابط کاربری بازی.",
        "url": "https://modrinth.com/resourcepack/default-dark-mode",
        "source": "Modrinth"
      },
      {
        "name": "Fancy Crops",
        "summary": "ظاهر زیباتر محصولات کشاورزی.",
        "url": "https://modrinth.com/resourcepack/fancy-crops",
        "source": "Modrinth"
      },
      {
        "name": "Stay True",
        "summary": "تغییرات ظریف با حفظ سبک اصلی.",
        "url": "https://modrinth.com/resourcepack/stay-true",
        "source": "Modrinth"
      },
      {
        "name": "Compliance 32x",
        "summary": "بافت‌های باوضوح بالاتر و سبک وفادار به بازی.",
        "url": "https://modrinth.com/resourcepack/compliance",
        "source": "Modrinth"
      },
      {
        "name": "Classic 3D",
        "summary": "افزودن عمق سه‌بعدی به برخی بافت‌ها.",
        "url": "https://modrinth.com/resourcepack/classic-3d",
        "source": "Modrinth"
      },
      {
        "name": "Visual Enchantments",
        "summary": "نمایش ظاهری متفاوت برای افسون‌ها.",
        "url": "https://modrinth.com/resourcepack/visual-enchantments",
        "source": "Modrinth"
      },
      {
        "name": "Eating Animation",
        "summary": "انیمیشن خوردن آیتم‌ها.",
        "url": "https://modrinth.com/resourcepack/eating-animation",
        "source": "Modrinth"
      },
      {
        "name": "Better Tools",
        "summary": "بهبود ظاهر ابزارهای بازی.",
        "url": "https://modrinth.com/resourcepack/better-tools",
        "source": "Modrinth"
      },
      {
        "name": "3D Crops",
        "summary": "مدل‌های سه‌بعدی برای محصولات کشاورزی.",
        "url": "https://modrinth.com/resourcepack/3d-crops",
        "source": "Modrinth"
      },
      {
        "name": "Round Trees",
        "summary": "تغییر ظاهر درخت‌ها به شکل گردتر.",
        "url": "https://modrinth.com/resourcepack/round-trees",
        "source": "Modrinth"
      },
      {
        "name": "Bushy Leaves",
        "summary": "برگ‌های پرحجم‌تر برای درخت‌ها.",
        "url": "https://modrinth.com/resourcepack/bushy-leaves",
        "source": "Modrinth"
      },
      {
        "name": "Low On Fire",
        "summary": "کوتاه‌تر کردن شعلهٔ آتش روی صفحه.",
        "url": "https://modrinth.com/resourcepack/low-on-fire",
        "source": "Modrinth"
      },
      {
        "name": "Visual Enchantments Plus",
        "summary": "جلوه‌های بصری بیشتر برای افسون‌ها.",
        "url": "https://modrinth.com/resourcepack/visual-enchantments-plus",
        "source": "Modrinth"
      },
      {
        "name": "Connected Glass",
        "summary": "ظاهر شیشه‌های متصل در نسخه‌های سازگار.",
        "url": "https://modrinth.com/resourcepack/connected-glass",
        "source": "Modrinth"
      },
      {
        "name": "Better Lanterns",
        "summary": "جزئیات بیشتر برای فانوس‌ها.",
        "url": "https://modrinth.com/resourcepack/better-lanterns",
        "source": "Modrinth"
      },
      {
        "name": "3D Mobs",
        "summary": "مدل‌های سه‌بعدی برای برخی موجودات.",
        "url": "https://modrinth.com/resourcepack/3d-mobs",
        "source": "Modrinth"
      },
      {
        "name": "3D Default",
        "summary": "مدل‌های سه‌بعدی با حفظ ظاهر پیش‌فرض.",
        "url": "https://modrinth.com/resourcepack/3d-default",
        "source": "Modrinth"
      },
      {
        "name": "Enchanted Tools",
        "summary": "بافت‌های ویژه برای ابزارهای افسون‌شده.",
        "url": "https://modrinth.com/resourcepack/enchanted-tools",
        "source": "Modrinth"
      },
      {
        "name": "Dark UI",
        "summary": "رابط کاربری تیره و ساده.",
        "url": "https://modrinth.com/resourcepack/dark-ui",
        "source": "Modrinth"
      },
      {
        "name": "Outlined Ores",
        "summary": "خطوط مشخص‌تر برای سنگ‌های معدنی.",
        "url": "https://modrinth.com/resourcepack/outlined-ores",
        "source": "Modrinth"
      },
      {
        "name": "Better Beds",
        "summary": "بهبود ظاهر تخت‌ها.",
        "url": "https://modrinth.com/resourcepack/better-beds",
        "source": "Modrinth"
      },
      {
        "name": "Animated RGB GUI",
        "summary": "رابط کاربری رنگی و متحرک.",
        "url": "https://modrinth.com/resourcepack/animated-rgb-gui",
        "source": "Modrinth"
      },
      {
        "name": "Simple Grass",
        "summary": "ظاهر ساده‌تر و طبیعی‌تر برای چمن.",
        "url": "https://modrinth.com/resourcepack/simple-grass",
        "source": "Modrinth"
      },
      {
        "name": "Better Snow",
        "summary": "بهبود ظاهر برف و بلوک‌های برفی.",
        "url": "https://modrinth.com/resourcepack/better-snow",
        "source": "Modrinth"
      },
      {
        "name": "Low Fire",
        "summary": "کاهش ارتفاع شعله در نمای اول‌شخص.",
        "url": "https://modrinth.com/resourcepack/low-fire",
        "source": "Modrinth"
      },
      {
        "name": "Visible Ores",
        "summary": "نمایان‌تر شدن سنگ‌های معدنی.",
        "url": "https://modrinth.com/resourcepack/visible-ores",
        "source": "Modrinth"
      },
      {
        "name": "3D Items",
        "summary": "مدل‌های سه‌بعدی برای برخی آیتم‌ها.",
        "url": "https://modrinth.com/resourcepack/3d-items",
        "source": "Modrinth"
      },
      {
        "name": "Vanilla Tweaks",
        "summary": "مجموعه‌ای از تغییرات کوچک برای ظاهر و رابط بازی.",
        "url": "https://modrinth.com/resourcepacks?q=Vanilla%20Tweaks",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Misa's Realistic",
        "summary": "بافت‌های واقع‌گرایانه برای جهان بازی.",
        "url": "https://modrinth.com/resourcepacks?q=Misa%27s%20Realistic",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "John Smith Legacy",
        "summary": "بافت‌های روستایی و قرون‌وسطایی.",
        "url": "https://modrinth.com/resourcepacks?q=John%20Smith%20Legacy",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Jolicraft",
        "summary": "بافت‌های رنگی و کارتونی.",
        "url": "https://modrinth.com/resourcepacks?q=Jolicraft",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Soartex Fanver",
        "summary": "بافت‌های نرم و تمیز.",
        "url": "https://modrinth.com/resourcepacks?q=Soartex%20Fanver",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Sphax PureBDcraft",
        "summary": "بافت‌های کارتونی و پرجزئیات.",
        "url": "https://modrinth.com/resourcepacks?q=Sphax%20PureBDcraft",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Conquest",
        "summary": "بافت‌های تاریخی و قرون‌وسطایی.",
        "url": "https://modrinth.com/resourcepacks?q=Conquest",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Dandelion",
        "summary": "بافت‌های ساده و نرم.",
        "url": "https://modrinth.com/resourcepacks?q=Dandelion",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Unity",
        "summary": "بستهٔ بافت با ظاهر هماهنگ.",
        "url": "https://modrinth.com/resourcepacks?q=Unity",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Clarity",
        "summary": "بافت‌های واضح و نزدیک به سبک اصلی.",
        "url": "https://modrinth.com/resourcepacks?q=Clarity",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "BetterVanillaBuilding",
        "summary": "بافت‌ها و مدل‌های مناسب ساخت‌وساز.",
        "url": "https://modrinth.com/resourcepacks?q=BetterVanillaBuilding",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Epic Adventures",
        "summary": "بافت‌های فانتزی و پرجزئیات.",
        "url": "https://modrinth.com/resourcepacks?q=Epic%20Adventures",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Mizuno's 16 Craft",
        "summary": "بافت‌های ۱۶× با سبک گرم و رنگارنگ.",
        "url": "https://modrinth.com/resourcepacks?q=Mizuno%27s%2016%20Craft",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Quadral",
        "summary": "بافت‌های ساده با رنگ‌های روشن.",
        "url": "https://modrinth.com/resourcepacks?q=Quadral",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Ovo's Rustic",
        "summary": "ظاهر روستایی و طبیعی.",
        "url": "https://modrinth.com/resourcepacks?q=Ovo%27s%20Rustic",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Wolfhound",
        "summary": "بافت‌های فانتزی و قرون‌وسطایی.",
        "url": "https://modrinth.com/resourcepacks?q=Wolfhound",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Lithos",
        "summary": "بافت‌های دقیق با ظاهر کلاسیک.",
        "url": "https://modrinth.com/resourcepacks?q=Lithos",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "R3D Craft",
        "summary": "بافت‌های با وضوح بالاتر.",
        "url": "https://modrinth.com/resourcepacks?q=R3D%20Craft",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "LB Photo Realism",
        "summary": "بافت‌های واقع‌گرایانه.",
        "url": "https://modrinth.com/resourcepacks?q=LB%20Photo%20Realism",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Modern HD",
        "summary": "بافت‌های مدرن با جزئیات بیشتر.",
        "url": "https://modrinth.com/resourcepacks?q=Modern%20HD",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Faithful 64x",
        "summary": "نسخهٔ وضوح بالاتر با حفظ ظاهر اصلی.",
        "url": "https://modrinth.com/resourcepacks?q=Faithful%2064x",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Faithful 128x",
        "summary": "بافت‌های ۱۲۸× با سبک وفادار به بازی.",
        "url": "https://modrinth.com/resourcepacks?q=Faithful%20128x",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Faithful 8x",
        "summary": "نسخهٔ سبک و کم‌وضوح.",
        "url": "https://modrinth.com/resourcepacks?q=Faithful%208x",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Programmer Art",
        "summary": "بازگشت به سبک بافت‌های کلاسیک.",
        "url": "https://modrinth.com/resourcepacks?q=Programmer%20Art",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Classic Alternative",
        "summary": "ظاهر کلاسیک با تغییرات ظریف.",
        "url": "https://modrinth.com/resourcepacks?q=Classic%20Alternative",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "New Default",
        "summary": "بازطراحی سبک پیش‌فرض بازی.",
        "url": "https://modrinth.com/resourcepacks?q=New%20Default",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Default Improved",
        "summary": "بهبود جزئیات بافت‌های اصلی.",
        "url": "https://modrinth.com/resourcepacks?q=Default%20Improved",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Dark Mode",
        "summary": "رابط تیره برای بازی.",
        "url": "https://modrinth.com/resourcepacks?q=Dark%20Mode",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Alacrity",
        "summary": "بافت ۳۲× با جزئیات زیاد.",
        "url": "https://modrinth.com/resourcepacks?q=Alacrity",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Everwild",
        "summary": "سبک مدیوال با حفظ حس اصلی بازی.",
        "url": "https://modrinth.com/resourcepacks?q=Everwild",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "CreatorPack",
        "summary": "بافت‌های تمیز و نرم با وضوح بالا.",
        "url": "https://modrinth.com/resourcepacks?q=CreatorPack",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Equanimity",
        "summary": "بافت‌های مدرن با جزئیات ملایم.",
        "url": "https://modrinth.com/resourcepacks?q=Equanimity",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "MRPHD",
        "summary": "بافت‌های واقع‌گرایانه با ظاهر نزدیک به نسخهٔ اصلی.",
        "url": "https://modrinth.com/resourcepacks?q=MRPHD",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Leaves",
        "summary": "برگ‌های طبیعی‌تر.",
        "url": "https://modrinth.com/resourcepacks?q=Better%20Leaves",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Water",
        "summary": "آب با ظاهر بازطراحی‌شده.",
        "url": "https://modrinth.com/resourcepacks?q=Better%20Water",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Clouds",
        "summary": "ابرهای بازطراحی‌شده.",
        "url": "https://modrinth.com/resourcepacks?q=Better%20Clouds",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Animated Blocks",
        "summary": "انیمیشن برای برخی بلوک‌ها.",
        "url": "https://modrinth.com/resourcepacks?q=Animated%20Blocks",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Connected Textures",
        "summary": "اتصال بافت‌های همسایه.",
        "url": "https://modrinth.com/resourcepacks?q=Connected%20Textures",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Round Leaves",
        "summary": "برگ‌های گردتر و نرم‌تر.",
        "url": "https://modrinth.com/resourcepacks?q=Round%20Leaves",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Foliage",
        "summary": "جزئیات بیشتر برای پوشش گیاهی.",
        "url": "https://modrinth.com/resourcepacks?q=Better%20Foliage",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Enhanced Default",
        "summary": "بهبود ظاهر پیش‌فرض.",
        "url": "https://modrinth.com/resourcepacks?q=Enhanced%20Default",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Vanilla Plus",
        "summary": "تغییرات ظریف با حفظ سبک وانیلا.",
        "url": "https://modrinth.com/resourcepacks?q=Vanilla%20Plus",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Panda Craft",
        "summary": "بافت‌های ساده و کارتونی.",
        "url": "https://modrinth.com/resourcepacks?q=Panda%20Craft",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Pixel Perfection",
        "summary": "بافت‌های رنگی و متعادل.",
        "url": "https://modrinth.com/resourcepacks?q=Pixel%20Perfection",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "SummerFields",
        "summary": "سبک روشن و کلاسیک.",
        "url": "https://modrinth.com/resourcepacks?q=SummerFields",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Sphax PureBDcraft 64x",
        "summary": "نسخهٔ ۶۴× بستهٔ کارتونی.",
        "url": "https://modrinth.com/resourcepacks?q=Sphax%20PureBDcraft%2064x",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Modern HD 64x",
        "summary": "نسخهٔ وضوح بالاتر با ظاهر مدرن.",
        "url": "https://modrinth.com/resourcepacks?q=Modern%20HD%2064x",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistico",
        "summary": "بافت‌های واقع‌گرایانه و پرجزئیات.",
        "url": "https://modrinth.com/resourcepacks?q=Realistico",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Patrix 128x",
        "summary": "نسخهٔ وضوح بالاتر Patrix.",
        "url": "https://modrinth.com/resourcepacks?q=Patrix%20128x",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Vanilla PBR",
        "summary": "بافت‌های PBR با ظاهر وانیلا.",
        "url": "https://modrinth.com/resourcepacks?q=Vanilla%20PBR",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Grass",
        "summary": "چمن یکپارچه‌تر در محیط.",
        "url": "https://modrinth.com/resourcepacks?q=Better%20Grass",
        "source": "Modrinth · جست‌وجو",
        "search": true
      }
    ],
    "shaders": [
      {
        "name": "Complementary Reimagined",
        "summary": "کیفیت بالا با حفظ حس اصلی Minecraft.",
        "url": "https://modrinth.com/shader/complementary-reimagined",
        "source": "Modrinth"
      },
      {
        "name": "BSL Shaders",
        "summary": "نورهای رنگی، سایه و آب قابل تنظیم.",
        "url": "https://modrinth.com/shader/bsl-shaders",
        "source": "Modrinth"
      },
      {
        "name": "MakeUp - Ultra Fast",
        "summary": "شیدر قابل تنظیم با تمرکز بر تعادل کیفیت و کارایی.",
        "url": "https://modrinth.com/shader/makeup-ultra-fast-shaders",
        "source": "Modrinth"
      },
      {
        "name": "Bliss Shader",
        "summary": "شیدر فانتزی با صحنه‌های متنوع.",
        "url": "https://modrinth.com/shader/bliss-shader",
        "source": "Modrinth"
      },
      {
        "name": "Photon Shader",
        "summary": "شیدر نیمه‌واقع‌گرایانه برای بازی روزمره.",
        "url": "https://modrinth.com/shader/photon-shader",
        "source": "Modrinth"
      },
      {
        "name": "Super Duper Vanilla",
        "summary": "شیدری با حال‌وهوای گرافیک رنگارنگ و نورپردازی سینمایی؛ نیازمند Iris یا نسخهٔ سازگار OptiFine.",
        "url": "https://modrinth.com/shader/super-duper-vanilla",
        "source": "Modrinth"
      },
      {
        "name": "Nostalgia Shader",
        "summary": "بازآفرینی حس شیدرهای قدیمی.",
        "url": "https://modrinth.com/shader/nostalgia-shader",
        "source": "Modrinth"
      },
      {
        "name": "Sildur's Basic Shaders",
        "summary": "شیدر سبک با گزینه‌های قابل تنظیم؛ مناسب سیستم‌های ضعیف‌تر.",
        "url": "https://modrinth.com/shader/N1BIOvQX",
        "source": "Modrinth"
      },
      {
        "name": "AstraLex",
        "summary": "شیدر با گزینه‌های نمایشی فراوان.",
        "url": "https://modrinth.com/shader/astralex-shaders",
        "source": "Modrinth"
      },
      {
        "name": "Miniature Shader",
        "summary": "شیدر سبک با سایه و بازتاب.",
        "url": "https://modrinth.com/shader/miniature-shader",
        "source": "Modrinth"
      },
      {
        "name": "Pastel Shaders",
        "summary": "رنگ‌های ملایم و پاستلی.",
        "url": "https://modrinth.com/shader/pastel-shaders",
        "source": "Modrinth"
      },
      {
        "name": "Hysteria Shaders",
        "summary": "نورپردازی و فضای تیره با تنظیمات گوناگون؛ نیازمند Iris یا OptiFine.",
        "url": "https://modrinth.com/shader/hysteria-shaders",
        "source": "Modrinth"
      },
      {
        "name": "Potato Shader",
        "summary": "حالت کم‌مصرف برای سیستم‌های ضعیف‌تر.",
        "url": "https://modrinth.com/shader/potato-shader",
        "source": "Modrinth"
      },
      {
        "name": "Kappa Shader",
        "summary": "نورپردازی واقع‌گرایانه و سبک هنری.",
        "url": "https://modrinth.com/shader/kappa-shader",
        "source": "Modrinth"
      },
      {
        "name": "Spooklementary",
        "summary": "نورپردازی تیره با فضای رازآلود.",
        "url": "https://modrinth.com/shader/spooklementary",
        "source": "Modrinth"
      },
      {
        "name": "Complementary Unbound",
        "summary": "شیدر پرجزئیات با نورپردازی قابل تنظیم.",
        "url": "https://modrinth.com/shader/complementary-unbound",
        "source": "Modrinth"
      },
      {
        "name": "Solas Shader",
        "summary": "شیدر فانتزی با نورهای رنگی.",
        "url": "https://modrinth.com/shader/solas-shader",
        "source": "Modrinth"
      },
      {
        "name": "Rethinking Voxels",
        "summary": "نورپردازی رنگی و سایه‌های واضح.",
        "url": "https://modrinth.com/shader/rethinking-voxels",
        "source": "Modrinth"
      },
      {
        "name": "Mellow",
        "summary": "شیدر هنری با ظاهر نقاشی‌مانند.",
        "url": "https://modrinth.com/shader/mellow",
        "source": "Modrinth"
      },
      {
        "name": "Insanity Shader",
        "summary": "شیدر با فضای رازآلود و افکت‌های قابل تنظیم.",
        "url": "https://modrinth.com/shader/insanity-shader",
        "source": "Modrinth"
      },
      {
        "name": "Steadfast",
        "summary": "شیدر سبک با تأکید بر جزئیات طبیعی.",
        "url": "https://modrinth.com/shader/steadfast-shaders",
        "source": "Modrinth"
      },
      {
        "name": "E-LITE Shaders",
        "summary": "نسخهٔ قابل تنظیم با تمرکز بر کارایی.",
        "url": "https://modrinth.com/shader/lite-shaders",
        "source": "Modrinth"
      },
      {
        "name": "NostalgiaVX",
        "summary": "نورپردازی با حال‌وهوای کلاسیک.",
        "url": "https://modrinth.com/shader/nostalgia-vx",
        "source": "Modrinth"
      },
      {
        "name": "Tea Shaders",
        "summary": "نورپردازی نرم و رنگ‌های متعادل.",
        "url": "https://modrinth.com/shader/tea-shaders",
        "source": "Modrinth"
      },
      {
        "name": "IterationT Shaders",
        "summary": "جلوه‌های گرافیکی و نورپردازی قابل تنظیم.",
        "url": "https://modrinth.com/shader/iterationt-shaders",
        "source": "Modrinth"
      },
      {
        "name": "Vanilla Plus Shader",
        "summary": "ارتقای بصری نزدیک به سبک اصلی.",
        "url": "https://modrinth.com/shader/vanilla-plus-shader",
        "source": "Modrinth"
      },
      {
        "name": "Realisma",
        "summary": "جلوه‌های طبیعی برای آب و نور.",
        "url": "https://modrinth.com/shader/realisma",
        "source": "Modrinth"
      },
      {
        "name": "Sildur’s Vibrant Shaders",
        "summary": "نورپردازی و رنگ‌های زنده.",
        "url": "https://modrinth.com/shader/sildurs-vibrant-shaders",
        "source": "Modrinth"
      },
      {
        "name": "Sildur’s Enhanced Default",
        "summary": "بهبود ظاهر پیش‌فرض با تغییرات ملایم.",
        "url": "https://modrinth.com/shader/sildurs-enhanced-default",
        "source": "Modrinth"
      },
      {
        "name": "Chocapic13 Shaders",
        "summary": "شیدر قابل تنظیم با چند سطح کیفیت.",
        "url": "https://modrinth.com/shader/chocapic13-shaders",
        "source": "Modrinth"
      },
      {
        "name": " projectLUMA",
        "summary": "نورپردازی و بازتاب‌های پیشرفته.",
        "url": "https://modrinth.com/shader/projectluma",
        "source": "Modrinth"
      },
      {
        "name": "Oceano Shaders",
        "summary": "رنگ‌های روشن و جلوه‌های آب.",
        "url": "https://modrinth.com/shader/oceano-shaders",
        "source": "Modrinth"
      },
      {
        "name": "KUDA Shaders",
        "summary": "نورپردازی و سایه‌های نرم.",
        "url": "https://modrinth.com/shader/kuda-shaders",
        "source": "Modrinth"
      },
      {
        "name": "SEUS Renewed",
        "summary": "جلوه‌های واقع‌گرایانه برای نسخه‌های سازگار.",
        "url": "https://modrinth.com/shader/seus-renewed",
        "source": "Modrinth"
      },
      {
        "name": "SEUS PTGI",
        "summary": "جلوه‌های پیشرفتهٔ نورپردازی.",
        "url": "https://modrinth.com/shader/seus-ptgi",
        "source": "Modrinth"
      },
      {
        "name": " projectLUMA Legacy",
        "summary": "نسخهٔ کلاسیک شیدر LUMA.",
        "url": "https://modrinth.com/shader/projectluma-legacy",
        "source": "Modrinth"
      },
      {
        "name": "Beyond Belief Shaders",
        "summary": "نورپردازی رنگی و بازتاب آب.",
        "url": "https://modrinth.com/shader/beyond-belief-shaders",
        "source": "Modrinth"
      },
      {
        "name": "YoFPS Shader",
        "summary": "شیدر سبک برای عملکرد بهتر.",
        "url": "https://modrinth.com/shader/yofps-shader",
        "source": "Modrinth"
      },
      {
        "name": "Tea Shaders Reimagined",
        "summary": "تنظیمات گرافیکی بیشتر و نور نرم.",
        "url": "https://modrinth.com/shader/tea-shaders-reimagined",
        "source": "Modrinth"
      },
      {
        "name": "Lux V1",
        "summary": "شیدر با کیفیت بالا بر پایهٔ BSL.",
        "url": "https://modrinth.com/shaders?q=Lux%20V1",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Noble Shaders",
        "summary": "تعادل میان کیفیت و عملکرد.",
        "url": "https://modrinth.com/shaders?q=Noble%20Shaders",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Voyager Shaders",
        "summary": "نورپردازی و سایه‌های محیطی.",
        "url": "https://modrinth.com/shaders?q=Voyager%20Shaders",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Continuum Shaders",
        "summary": "جلوه‌های واقع‌گرایانه.",
        "url": "https://modrinth.com/shaders?q=Continuum%20Shaders",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Continuum 2.0",
        "summary": "نسخهٔ تازه‌تر شیدر Continuum.",
        "url": "https://modrinth.com/shaders?q=Continuum%202.0",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Triliton’s Shaders",
        "summary": "نورپردازی و رنگ‌های طبیعی.",
        "url": "https://modrinth.com/shaders?q=Triliton%E2%80%99s%20Shaders",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "MollyVX",
        "summary": "جلوه‌های نور و سایه.",
        "url": "https://modrinth.com/shaders?q=MollyVX",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Shrimple Shaders",
        "summary": "شیدر ساده و سبک.",
        "url": "https://modrinth.com/shaders?q=Shrimple%20Shaders",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "UShader",
        "summary": "نورپردازی و جلوه‌های محیطی.",
        "url": "https://modrinth.com/shaders?q=UShader",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "RedHat Shaders",
        "summary": "سایه‌ها و نورهای طبیعی.",
        "url": "https://modrinth.com/shaders?q=RedHat%20Shaders",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Euphoria Patches",
        "summary": "تنظیمات تکمیلی برای شیدرهای سازگار.",
        "url": "https://modrinth.com/shaders?q=Euphoria%20Patches",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Chocapic13 Toaster Edition",
        "summary": "نسخهٔ سبک‌تر Chocapic13.",
        "url": "https://modrinth.com/shaders?q=Chocapic13%20Toaster%20Edition",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Chocapic13 High Performance",
        "summary": "تنظیمات عملکردی برای شیدر.",
        "url": "https://modrinth.com/shaders?q=Chocapic13%20High%20Performance",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Sildur’s Vibrant Lite",
        "summary": "نسخهٔ سبک Sildur’s Vibrant.",
        "url": "https://modrinth.com/shaders?q=Sildur%E2%80%99s%20Vibrant%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Sildur’s Vibrant Medium",
        "summary": "تنظیمات میانی Sildur’s Vibrant.",
        "url": "https://modrinth.com/shaders?q=Sildur%E2%80%99s%20Vibrant%20Medium",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Sildur’s Vibrant High",
        "summary": "تنظیمات با کیفیت بالاتر.",
        "url": "https://modrinth.com/shaders?q=Sildur%E2%80%99s%20Vibrant%20High",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "BSL Edit",
        "summary": "تنظیمات سفارشی بر پایهٔ BSL.",
        "url": "https://modrinth.com/shaders?q=BSL%20Edit",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "BSL Classic",
        "summary": "نسخهٔ کلاسیک شیدر BSL.",
        "url": "https://modrinth.com/shaders?q=BSL%20Classic",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Complementary Reimagined Euphoria",
        "summary": "تنظیمات تکمیلی شیدر Complementary.",
        "url": "https://modrinth.com/shaders?q=Complementary%20Reimagined%20Euphoria",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "NostalgiaVX Lite",
        "summary": "نسخهٔ سبک NostalgiaVX.",
        "url": "https://modrinth.com/shaders?q=NostalgiaVX%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "AstraLex Legacy",
        "summary": "نسخهٔ قدیمی‌تر AstraLex.",
        "url": "https://modrinth.com/shaders?q=AstraLex%20Legacy",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "AstraLex Potato",
        "summary": "تنظیمات سبک AstraLex.",
        "url": "https://modrinth.com/shaders?q=AstraLex%20Potato",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Oceano Lite",
        "summary": "نسخهٔ سبک Oceano.",
        "url": "https://modrinth.com/shaders?q=Oceano%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "KUDA Legacy",
        "summary": "نسخهٔ قدیمی KUDA.",
        "url": "https://modrinth.com/shaders?q=KUDA%20Legacy",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "SEUS Renewed Lite",
        "summary": "تنظیمات سبک‌تر SEUS.",
        "url": "https://modrinth.com/shaders?q=SEUS%20Renewed%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "SEUS PTGI HRR",
        "summary": "نسخهٔ پیشرفتهٔ PTGI.",
        "url": "https://modrinth.com/shaders?q=SEUS%20PTGI%20HRR",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Beyond Belief Legacy",
        "summary": "نسخهٔ قدیمی Beyond Belief.",
        "url": "https://modrinth.com/shaders?q=Beyond%20Belief%20Legacy",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "IterationT Lite",
        "summary": "تنظیمات سبک IterationT.",
        "url": "https://modrinth.com/shaders?q=IterationT%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Vanilla Plus Reimagined",
        "summary": "نسخهٔ بازطراحی‌شده Vanilla Plus.",
        "url": "https://modrinth.com/shaders?q=Vanilla%20Plus%20Reimagined",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Realisma Lite",
        "summary": "تنظیمات سبک Realisma.",
        "url": "https://modrinth.com/shaders?q=Realisma%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Potato Shaders Lite",
        "summary": "نسخهٔ سبک برای سیستم‌های ضعیف‌تر.",
        "url": "https://modrinth.com/shaders?q=Potato%20Shaders%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Kappa Legacy",
        "summary": "نسخهٔ قدیمی Kappa.",
        "url": "https://modrinth.com/shaders?q=Kappa%20Legacy",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Mellow Lite",
        "summary": "نسخهٔ سبک Mellow.",
        "url": "https://modrinth.com/shaders?q=Mellow%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Bliss Lite",
        "summary": "تنظیمات سبک Bliss.",
        "url": "https://modrinth.com/shaders?q=Bliss%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Solas Lite",
        "summary": "تنظیمات سبک Solas.",
        "url": "https://modrinth.com/shaders?q=Solas%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Photon Lite",
        "summary": "تنظیمات سبک Photon.",
        "url": "https://modrinth.com/shaders?q=Photon%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Super Duper Vanilla Lite",
        "summary": "نسخهٔ سبک Super Duper Vanilla.",
        "url": "https://modrinth.com/shaders?q=Super%20Duper%20Vanilla%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Nostalgia Shader Lite",
        "summary": "نسخهٔ سبک Nostalgia.",
        "url": "https://modrinth.com/shaders?q=Nostalgia%20Shader%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Spooklementary Lite",
        "summary": "تنظیمات سبک Spooklementary.",
        "url": "https://modrinth.com/shaders?q=Spooklementary%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Miniature Shader Lite",
        "summary": "نسخهٔ سبک Miniature.",
        "url": "https://modrinth.com/shaders?q=Miniature%20Shader%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Pastel Shader Lite",
        "summary": "نسخهٔ سبک Pastel.",
        "url": "https://modrinth.com/shaders?q=Pastel%20Shader%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Hysteria Lite",
        "summary": "تنظیمات سبک Hysteria.",
        "url": "https://modrinth.com/shaders?q=Hysteria%20Lite",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Steadfast Shaders",
        "summary": "نورپردازی و سایه‌های متعادل.",
        "url": "https://modrinth.com/shaders?q=Steadfast%20Shaders",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Nostalgia Shader Reimagined",
        "summary": "نسخهٔ بازطراحی‌شده Nostalgia.",
        "url": "https://modrinth.com/shaders?q=Nostalgia%20Shader%20Reimagined",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Vanilla Complementary",
        "summary": "جلوه‌های طبیعی با سبک وانیلا.",
        "url": "https://modrinth.com/shaders?q=Vanilla%20Complementary",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Simple Shader Pack",
        "summary": "شیدر ساده با جلوه‌های پایه.",
        "url": "https://modrinth.com/shaders?q=Simple%20Shader%20Pack",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Natural Lighting Shader",
        "summary": "نورپردازی طبیعی محیط.",
        "url": "https://modrinth.com/shaders?q=Natural%20Lighting%20Shader",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Soft Shadows Shader",
        "summary": "سایه‌های نرم و ملایم.",
        "url": "https://modrinth.com/shaders?q=Soft%20Shadows%20Shader",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Cinematic Shader Pack",
        "summary": "رنگ‌بندی سینمایی.",
        "url": "https://modrinth.com/shaders?q=Cinematic%20Shader%20Pack",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistic Sky Shader",
        "summary": "آسمان واقع‌گرایانه.",
        "url": "https://modrinth.com/shaders?q=Realistic%20Sky%20Shader",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Clear Water Shader",
        "summary": "جلوه‌های آب شفاف.",
        "url": "https://modrinth.com/shaders?q=Clear%20Water%20Shader",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Low End Shader Pack",
        "summary": "تنظیمات مناسب سیستم‌های ضعیف‌تر.",
        "url": "https://modrinth.com/shaders?q=Low%20End%20Shader%20Pack",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "High Quality Shader Pack",
        "summary": "تنظیمات با کیفیت تصویری بالا.",
        "url": "https://modrinth.com/shaders?q=High%20Quality%20Shader%20Pack",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Fantasy Shader Pack",
        "summary": "رنگ‌بندی فانتزی.",
        "url": "https://modrinth.com/shaders?q=Fantasy%20Shader%20Pack",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Autumn Shader Pack",
        "summary": "رنگ‌بندی گرم و پاییزی.",
        "url": "https://modrinth.com/shaders?q=Autumn%20Shader%20Pack",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Winter Shader Pack",
        "summary": "رنگ‌بندی سرد و زمستانی.",
        "url": "https://modrinth.com/shaders?q=Winter%20Shader%20Pack",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Soft Lighting Shader",
        "summary": "نورپردازی نرم.",
        "url": "https://modrinth.com/shaders?q=Soft%20Lighting%20Shader",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Vibrant Shader Pack",
        "summary": "رنگ‌های زنده و روشن.",
        "url": "https://modrinth.com/shaders?q=Vibrant%20Shader%20Pack",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistic Reflections Shader",
        "summary": "بازتاب‌های محیطی.",
        "url": "https://modrinth.com/shaders?q=Realistic%20Reflections%20Shader",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Ambient Light Shader",
        "summary": "نور محیطی متعادل.",
        "url": "https://modrinth.com/shaders?q=Ambient%20Light%20Shader",
        "source": "Modrinth · جست‌وجو",
        "search": true
      },
      {
        "name": "Cloudy Sky Shader",
        "summary": "ابرهای حجیم و آسمان متنوع.",
        "url": "https://modrinth.com/shaders?q=Cloudy%20Sky%20Shader",
        "source": "Modrinth · جست‌وجو",
        "search": true
      }
    ]
  },
  "bedrock": {
    "mods": [
      {
        "name": "Furniture Expansion",
        "summary": "مبلمان بیشتر برای ساخت‌وساز.",
        "url": "https://mcpedl.com/furniture-expansion/",
        "source": "MCPEDL"
      },
      {
        "name": "FurniCraft Add-On",
        "summary": "مبلمان قابل استفاده در خانه.",
        "url": "https://mcpedl.com/furnicraft-furniture/",
        "source": "MCPEDL"
      },
      {
        "name": "DecoDrop Furniture",
        "summary": "مبلمان و وسایل دکوراسیون.",
        "url": "https://mcpedl.com/decodrop-add-on/",
        "source": "MCPEDL"
      },
      {
        "name": "Kraftoid's Modern Furniture",
        "summary": "مبلمان مدرن با رنگ‌بندی متنوع و قابلیت استفاده در Survival.",
        "url": "https://mcpedl.com/kraftoids-modern-furniture-add-on/",
        "source": "MCPEDL"
      },
      {
        "name": "Home Electronics",
        "summary": "وسایل الکترونیکی و دکور خانه مانند تلویزیون، رایانه و کنسول.",
        "url": "https://mcpedl.com/home-electronics/",
        "source": "MCPEDL"
      },
      {
        "name": "Props and Furnitures",
        "summary": "وسایل دکوراسیون و ساخت شهر.",
        "url": "https://mcpedl.com/props-and-furnitures-addon/",
        "source": "MCPEDL"
      },
      {
        "name": "BONY162 Furniture",
        "summary": "وسایل و مبلمان خانگی.",
        "url": "https://mcpedl.com/bony162-furniture-addon-1-2/",
        "source": "MCPEDL"
      },
      {
        "name": "Room Decoration",
        "summary": "وسایل تزئینی اتاق.",
        "url": "https://mcpedl.com/room-decoration/",
        "source": "MCPEDL"
      },
      {
        "name": "CMC Furniture",
        "summary": "مبلمان مدرن برای خانه.",
        "url": "https://mcpedl.com/cmc-furniture/",
        "source": "MCPEDL"
      },
      {
        "name": "Furniture+ (Updated!)",
        "summary": "مبلمان و بلوک‌های تزئینی سه‌بعدی؛ توضیحات صفحه نیازمندی‌های آزمایشی را ذکر می‌کند.",
        "url": "https://mcpedl.com/furniture-3d-addon/",
        "source": "MCPEDL"
      },
      {
        "name": "Modern Furniture | +750 Blocks",
        "summary": "مجموعهٔ بزرگ مبلمان و وسایل دکوراسیون برای خانه و شهر.",
        "url": "https://mcpedl.com/modern-furniture-survival-addon/",
        "source": "MCPEDL"
      },
      {
        "name": "Loled Furniture",
        "summary": "وسایل تزئینی و مبلمان.",
        "url": "https://mcpedl.com/loled-furniture/",
        "source": "MCPEDL"
      },
      {
        "name": "Farm Furniture",
        "summary": "وسایل دکوراسیون مزرعه.",
        "url": "https://mcpedl.com/farm-furniture-harvesting-tractor-windmill/",
        "source": "MCPEDL"
      },
      {
        "name": "Pet Furniture",
        "summary": "وسایل تزئینی حیوانات خانگی.",
        "url": "https://mcpedl.com/pet-furniture/",
        "source": "MCPEDL"
      },
      {
        "name": "DH Animals+",
        "summary": "حیوانات بیشتر برای زیست‌بوم‌ها.",
        "url": "https://mcpedl.com/dh-animals/",
        "source": "MCPEDL"
      },
      {
        "name": "Pickup & Carry!",
        "summary": "جابه‌جایی برخی موجودات و بلوک‌ها با آیتم مخصوص.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/pickup-and-carry",
        "source": "CurseForge"
      },
      {
        "name": "More Body Actions",
        "summary": "افزودن حالت‌های حرکتی و نشستن.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/more-body-actions",
        "source": "CurseForge"
      },
      {
        "name": "World Animals",
        "summary": "افزودن گونه‌های جانوری به جهان.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/world-animals",
        "source": "CurseForge"
      },
      {
        "name": "Naturalist Add-On",
        "summary": "افزودن حیوانات و رفتارهای طبیعی.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/naturalist",
        "source": "CurseForge"
      },
      {
        "name": "FURNICRAFT Furniture",
        "summary": "مبلمان و وسایل خانه.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/furnicraft-furniture",
        "source": "CurseForge"
      },
      {
        "name": "Kraftoid’s Modern Furniture",
        "summary": "مبلمان مدرن و قابل تعامل.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/kraftoids-modern-furniture-add-on",
        "source": "CurseForge"
      },
      {
        "name": "Home Electronics",
        "summary": "وسایل الکترونیکی تزئینی و کاربردی.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/home-electronics",
        "source": "CurseForge"
      },
      {
        "name": "Modern Furniture 750 Blocks",
        "summary": "مجموعهٔ بزرگ وسایل دکوراسیون.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/modern-furniture-survival-addon",
        "source": "CurseForge"
      },
      {
        "name": "QB Furniture",
        "summary": "میز، صندلی و قفسه‌های تزئینی.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/qb-furniture",
        "source": "CurseForge"
      },
      {
        "name": "Bex’s Furniture",
        "summary": "مبلمان و وسایل دکور خانه.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/bexs-furniture",
        "source": "CurseForge"
      },
      {
        "name": "Living Room Decor",
        "summary": "وسایل تزئینی اتاق نشیمن.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/living-room-decor-add-on",
        "source": "CurseForge"
      },
      {
        "name": "Furniture Block Decor",
        "summary": "مجموعهٔ بلوک‌های دکوراسیون خانه.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/furniture-block-decor",
        "source": "CurseForge"
      },
      {
        "name": "Nasa’s Furniture Mega Pack",
        "summary": "مجموعهٔ بزرگ مبلمان سه‌بعدی.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/nasas-furniture-mega-pack",
        "source": "CurseForge"
      },
      {
        "name": "Petra Furniture",
        "summary": "مبلمان فانتزی و قرون‌وسطایی.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/petra-furniture",
        "source": "CurseForge"
      },
      {
        "name": "BONY162 Gamer Furniture",
        "summary": "مبلمان و وسایل اتاق بازی.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/bony162-gamer-furniture",
        "source": "CurseForge"
      },
      {
        "name": "Christmas Decorations+",
        "summary": "وسایل تزئینی مناسب جشن‌ها.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/christmas-decorations-plus",
        "source": "CurseForge"
      },
      {
        "name": "Furniture Assorted Decorations",
        "summary": "وسایل کوچک تزئینی برای ساخت‌وساز.",
        "url": "https://www.curseforge.com/minecraft-bedrock/addons/furniture-assorted-decorations",
        "source": "CurseForge"
      },
      {
        "name": "Farm Animals Add-On",
        "summary": "افزودن حیوانات مزرعه.",
        "url": "https://mcpedl.com/farm-animals-addon/",
        "source": "MCPEDL"
      },
      {
        "name": "More Dogs Add-On",
        "summary": "افزودن گونه‌های بیشتر سگ.",
        "url": "https://mcpedl.com/more-dogs-addon/",
        "source": "MCPEDL"
      },
      {
        "name": "Home Decoration Add-On",
        "summary": "وسایل تزئینی برای خانه.",
        "url": "https://mcpedl.com/home-decoration-addon/",
        "source": "MCPEDL"
      },
      {
        "name": "Furniture Add-On",
        "summary": "مبلمان برای ساخت‌وساز.",
        "url": "https://mcpedl.com/furniture-addon/",
        "source": "MCPEDL"
      },
      {
        "name": "Animal Expansion",
        "summary": "حیوانات بیشتر در جهان.",
        "url": "https://mcpedl.com/animal-expansion/",
        "source": "MCPEDL"
      },
      {
        "name": "More Furniture",
        "summary": "مجموعهٔ وسایل تزئینی.",
        "url": "https://mcpedl.com/more-furniture-addon/",
        "source": "MCPEDL"
      },
      {
        "name": "Cute Furniture",
        "summary": "مبلمان با ظاهر فانتزی.",
        "url": "https://mcpedl.com/cute-furniture-addon/",
        "source": "MCPEDL"
      },
      {
        "name": "More Animals Add-On",
        "summary": "گونه‌های بیشتر حیوانات.",
        "url": "https://mcpedl.com/?s=More%20Animals%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "More Pets Add-On",
        "summary": "حیوانات خانگی بیشتر.",
        "url": "https://mcpedl.com/?s=More%20Pets%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Pet Expansion",
        "summary": "گسترش حیوانات خانگی.",
        "url": "https://mcpedl.com/?s=Pet%20Expansion",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Aquatic Life Add-On",
        "summary": "موجودات آبزی بیشتر.",
        "url": "https://mcpedl.com/?s=Aquatic%20Life%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Fish Expansion",
        "summary": "گونه‌های بیشتر ماهی.",
        "url": "https://mcpedl.com/?s=Fish%20Expansion",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Bird Add-On",
        "summary": "پرندگان متنوع برای محیط.",
        "url": "https://mcpedl.com/?s=Bird%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Farm Life Add-On",
        "summary": "امکانات بیشتر برای زندگی مزرعه‌ای.",
        "url": "https://mcpedl.com/?s=Farm%20Life%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "More Crops Add-On",
        "summary": "محصولات کشاورزی بیشتر.",
        "url": "https://mcpedl.com/?s=More%20Crops%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Simple Farming Add-On",
        "summary": "ابزارهای کشاورزی و محصولات جدید.",
        "url": "https://mcpedl.com/?s=Simple%20Farming%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Farming Add-On",
        "summary": "بهبود کشاورزی و برداشت محصول.",
        "url": "https://mcpedl.com/?s=Better%20Farming%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Harvest Add-On",
        "summary": "گسترش محصولات و برداشت.",
        "url": "https://mcpedl.com/?s=Harvest%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Food Expansion Add-On",
        "summary": "خوراکی‌های بیشتر در بازی.",
        "url": "https://mcpedl.com/?s=Food%20Expansion%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Cooking Add-On",
        "summary": "ابزار و دستورهای آشپزی.",
        "url": "https://mcpedl.com/?s=Cooking%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Kitchen Add-On",
        "summary": "وسایل آشپزخانه.",
        "url": "https://mcpedl.com/?s=Kitchen%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "SushiCraft",
        "summary": "ساخت‌وساز ژاپنی و خوراکی‌های متنوع.",
        "url": "https://mcpedl.com/?s=SushiCraft",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Green Seasonal Decor",
        "summary": "بلوک‌های تزئینی فصلی.",
        "url": "https://mcpedl.com/?s=Green%20Seasonal%20Decor",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "City Furnishings",
        "summary": "وسایل تزئینی شهر.",
        "url": "https://mcpedl.com/?s=City%20Furnishings",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Modern City Decor",
        "summary": "وسایل دکوراسیون شهری.",
        "url": "https://mcpedl.com/?s=Modern%20City%20Decor",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Furniture Expansion Add-On",
        "summary": "مبلمان بیشتر برای خانه.",
        "url": "https://mcpedl.com/?s=Furniture%20Expansion%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Modern Furniture Add-On",
        "summary": "مبلمان مدرن.",
        "url": "https://mcpedl.com/?s=Modern%20Furniture%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Cute Furniture Add-On",
        "summary": "وسایل فانتزی خانه.",
        "url": "https://mcpedl.com/?s=Cute%20Furniture%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Living Room Furniture",
        "summary": "مبلمان اتاق نشیمن.",
        "url": "https://mcpedl.com/?s=Living%20Room%20Furniture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Bedroom Furniture",
        "summary": "وسایل اتاق خواب.",
        "url": "https://mcpedl.com/?s=Bedroom%20Furniture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Bathroom Furniture",
        "summary": "وسایل حمام و سرویس.",
        "url": "https://mcpedl.com/?s=Bathroom%20Furniture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Kitchen Furniture",
        "summary": "کابینت و وسایل آشپزخانه.",
        "url": "https://mcpedl.com/?s=Kitchen%20Furniture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Garden Furniture",
        "summary": "وسایل تزئینی باغ.",
        "url": "https://mcpedl.com/?s=Garden%20Furniture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Office Furniture",
        "summary": "مبلمان اداری.",
        "url": "https://mcpedl.com/?s=Office%20Furniture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "School Furniture",
        "summary": "وسایل مدرسه و کلاس.",
        "url": "https://mcpedl.com/?s=School%20Furniture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Playground Furniture",
        "summary": "وسایل زمین بازی.",
        "url": "https://mcpedl.com/?s=Playground%20Furniture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Street Furniture",
        "summary": "وسایل دکوراسیون خیابان.",
        "url": "https://mcpedl.com/?s=Street%20Furniture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Park Decorations",
        "summary": "وسایل تزئینی پارک.",
        "url": "https://mcpedl.com/?s=Park%20Decorations",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Christmas Decorations",
        "summary": "وسایل تزئینی جشن.",
        "url": "https://mcpedl.com/?s=Christmas%20Decorations",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Holiday Decorations",
        "summary": "تزئینات مناسب مناسبت‌ها.",
        "url": "https://mcpedl.com/?s=Holiday%20Decorations",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Working Elevators",
        "summary": "آسانسورهای قابل استفاده.",
        "url": "https://mcpedl.com/?s=Working%20Elevators",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Elevator Add-On",
        "summary": "بلوک‌های آسانسور.",
        "url": "https://mcpedl.com/?s=Elevator%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Vehicle Add-On",
        "summary": "وسایل نقلیه برای جهان.",
        "url": "https://mcpedl.com/?s=Vehicle%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Working Cars Add-On",
        "summary": "خودروهای قابل استفاده.",
        "url": "https://mcpedl.com/?s=Working%20Cars%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Train Add-On",
        "summary": "قطار و مسیرهای ریلی.",
        "url": "https://mcpedl.com/?s=Train%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Boat Expansion",
        "summary": "قایق‌های بیشتر.",
        "url": "https://mcpedl.com/?s=Boat%20Expansion",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "RC Squad",
        "summary": "وسایل نقلیهٔ کنترلی.",
        "url": "https://mcpedl.com/?s=RC%20Squad",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Longer Days",
        "summary": "افزایش مدت روز در بازی.",
        "url": "https://mcpedl.com/?s=Longer%20Days",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Time Control Add-On",
        "summary": "تنظیم چرخهٔ روز و شب.",
        "url": "https://mcpedl.com/?s=Time%20Control%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Weather Control Add-On",
        "summary": "تنظیم جلوه‌های آب‌وهوا.",
        "url": "https://mcpedl.com/?s=Weather%20Control%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Tree Capitator",
        "summary": "برداشت سریع‌تر درختان.",
        "url": "https://mcpedl.com/?s=Tree%20Capitator",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Vein Miner Add-On",
        "summary": "استخراج گروهی بلوک‌های معدنی.",
        "url": "https://mcpedl.com/?s=Vein%20Miner%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "WorldEdit Bedrock",
        "summary": "ابزارهای ساخت و ویرایش جهان.",
        "url": "https://mcpedl.com/?s=WorldEdit%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Builder Wand Add-On",
        "summary": "ساخت سریع‌تر دیوارها و سازه‌ها.",
        "url": "https://mcpedl.com/?s=Builder%20Wand%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Building Tools Add-On",
        "summary": "ابزارهای کمکی ساخت‌وساز.",
        "url": "https://mcpedl.com/?s=Building%20Tools%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Storage Expansion",
        "summary": "ظرفیت ذخیره‌سازی بیشتر.",
        "url": "https://mcpedl.com/?s=Storage%20Expansion",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Simple Storage Network",
        "summary": "شبکهٔ ذخیره‌سازی آیتم‌ها.",
        "url": "https://mcpedl.com/?s=Simple%20Storage%20Network",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Auto Refill Chests",
        "summary": "مدیریت و پرکردن خودکار صندوق‌ها.",
        "url": "https://mcpedl.com/?s=Auto%20Refill%20Chests",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Chest Sorting Add-On",
        "summary": "مرتب‌سازی صندوق‌ها.",
        "url": "https://mcpedl.com/?s=Chest%20Sorting%20Add-On",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Chests",
        "summary": "بهبود صندوق‌ها و فضای ذخیره‌سازی.",
        "url": "https://mcpedl.com/?s=Better%20Chests",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Hopper Plus",
        "summary": "امکانات بیشتر برای قیف‌ها.",
        "url": "https://mcpedl.com/?s=Hopper%20Plus",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Industrial Nexus",
        "summary": "ماشین‌آلات و ذخیره‌سازی خودکار.",
        "url": "https://mcpedl.com/?s=Industrial%20Nexus",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Epic Machinery",
        "summary": "ماشین‌آلات و ابزارهای تولید منابع.",
        "url": "https://mcpedl.com/?s=Epic%20Machinery",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Interest Vault Addon",
        "summary": "صندوق و سامانهٔ ذخیره‌سازی درون بازی.",
        "url": "https://mcpedl.com/?s=Interest%20Vault%20Addon",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Trade Cycling & Preview",
        "summary": "نمایش و جابه‌جایی میان معامله‌های روستایی.",
        "url": "https://mcpedl.com/?s=Trade%20Cycling%20%26%20Preview",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Mob Book",
        "summary": "راهنمای ثبت و مشاهدهٔ موجودات.",
        "url": "https://mcpedl.com/?s=Mob%20Book",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Immortal Pets",
        "summary": "محافظت از حیوانات خانگی در جهان.",
        "url": "https://mcpedl.com/?s=Immortal%20Pets",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Glowing Item Physics",
        "summary": "نمایش فیزیک و جلوهٔ آیتم‌های افتاده.",
        "url": "https://mcpedl.com/?s=Glowing%20Item%20Physics",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      }
    ],
    "textures": [
      {
        "name": "MultiPixel Bedrock",
        "summary": "بافت‌های 32x برای Bedrock.",
        "url": "https://mcpedl.com/multipixel-bedrock/",
        "source": "MCPEDL"
      },
      {
        "name": "La Nature",
        "summary": "بافت و جزئیات طبیعت.",
        "url": "https://mcpedl.com/la-nature-by-carrot/",
        "source": "MCPEDL"
      },
      {
        "name": "Daily Blocks",
        "summary": "تغییر ظاهر بلوک‌ها و رابط کاربری.",
        "url": "https://mcpedl.com/daily-blocks-bedrock/",
        "source": "MCPEDL"
      },
      {
        "name": "F8thful",
        "summary": "بافت‌های 8x سبک.",
        "url": "https://mcpedl.com/f8thfull/",
        "source": "MCPEDL"
      },
      {
        "name": "Nostalgia Craft",
        "summary": "ظاهر قدیمی و کلاسیک.",
        "url": "https://mcpedl.com/nostalgia-craft/",
        "source": "MCPEDL"
      },
      {
        "name": "Bare Bones Bedrock",
        "summary": "بافت‌های ساده و رنگارنگ.",
        "url": "https://mcpedl.com/bare-bones-be/",
        "source": "MCPEDL"
      },
      {
        "name": "Saturated Pack",
        "summary": "رنگ‌های زنده‌تر برای بلوک‌ها.",
        "url": "https://mcpedl.com/saturated-pack-1/",
        "source": "MCPEDL"
      },
      {
        "name": "Better Falling Leaves",
        "summary": "افکت برگ‌های پاییزی.",
        "url": "https://mcpedl.com/better-falling-leaves-a-la-nature-fragment/",
        "source": "MCPEDL"
      },
      {
        "name": "Spudtatopack",
        "summary": "بافت‌های ساده برای جهان بازی.",
        "url": "https://mcpedl.com/spudtato-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "Sodium Refined",
        "summary": "بستهٔ بصری سبک.",
        "url": "https://mcpedl.com/sodium-refined/",
        "source": "MCPEDL"
      },
      {
        "name": "DandelionXBE",
        "summary": "بافت‌های روشن و ساده.",
        "url": "https://mcpedl.com/dandelionxbe/",
        "source": "MCPEDL"
      },
      {
        "name": "Realismo Graphics",
        "summary": "جلوه‌های تصویری برای RenderDragon.",
        "url": "https://mcpedl.com/realismo-graphics-renderdragon/",
        "source": "MCPEDL"
      },
      {
        "name": "Armor Durability Viewer",
        "summary": "نمایش اطلاعات دوام زره در رابط.",
        "url": "https://mcpedl.com/armor-durability-viewer/",
        "source": "MCPEDL"
      },
      {
        "name": "Vanilla PBR",
        "summary": "بافت‌های PBR برای ظاهر پیشرفته‌تر.",
        "url": "https://mcpedl.com/vanilla-pbr/",
        "source": "MCPEDL"
      },
      {
        "name": "Faithful 64x Bedrock",
        "summary": "بافت‌های دقیق‌تر با حفظ سبک اصلی.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/faithful-64x-bedrock",
        "source": "CurseForge"
      },
      {
        "name": "Clear Water Texture Pack",
        "summary": "آب شفاف‌تر و جلوه‌های زیر آب.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/clear-water-texture-pack",
        "source": "CurseForge"
      },
      {
        "name": "Fast Craft & Fast Loot",
        "summary": "بهبود رابط ساخت و برداشتن آیتم‌ها.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/fast-craft-fast-loot",
        "source": "CurseForge"
      },
      {
        "name": "Prizma Visuals Legacy",
        "summary": "بستهٔ گرافیکی برای Vibrant Visuals.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/prizma-visuals-legacy",
        "source": "CurseForge"
      },
      {
        "name": "Solar Shaders",
        "summary": "جلوه‌های نور و آسمان برای Vibrant Visuals.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/solar-shaders",
        "source": "CurseForge"
      },
      {
        "name": "Lunac Shaders",
        "summary": "جلوه‌های آب و نورپردازی برای Bedrock.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/lunac-shaders",
        "source": "CurseForge"
      },
      {
        "name": "Real Sun & Moon",
        "summary": "ظاهر خورشید و ماه با جزئیات بیشتر.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/real-sun-moon",
        "source": "CurseForge"
      },
      {
        "name": "Scary Fog",
        "summary": "افکت مه برای فضای بازی.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/scary-fog",
        "source": "CurseForge"
      },
      {
        "name": "X-Ray Glow",
        "summary": "نمایش خطوط مشخص‌تر برای برخی بلوک‌ها.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/x-ray-glow",
        "source": "CurseForge"
      },
      {
        "name": "Actions & Stuff",
        "summary": "انیمیشن‌ها و مدل‌های تغییریافته.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/actions-and-stuff",
        "source": "CurseForge"
      },
      {
        "name": "Clear Glass",
        "summary": "تغییر ظاهر شیشه‌ها.",
        "url": "https://mcpedl.com/clear-glass-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "Better Leaves",
        "summary": "ظاهر متفاوت برگ‌ها.",
        "url": "https://mcpedl.com/better-leaves-texture-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "Classic Textures",
        "summary": "بافت‌هایی با حال‌وهوای کلاسیک.",
        "url": "https://mcpedl.com/classic-textures/",
        "source": "MCPEDL"
      },
      {
        "name": "Simple Textures",
        "summary": "بافت‌های ساده و سبک.",
        "url": "https://mcpedl.com/simple-textures/",
        "source": "MCPEDL"
      },
      {
        "name": "Enhanced Default",
        "summary": "بهبود بافت‌های پیش‌فرض.",
        "url": "https://mcpedl.com/enhanced-default/",
        "source": "MCPEDL"
      },
      {
        "name": "HD Textures",
        "summary": "بافت‌های با وضوح بالاتر.",
        "url": "https://mcpedl.com/hd-texture-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "Better Sky",
        "summary": "بهبود ظاهر آسمان.",
        "url": "https://mcpedl.com/better-sky/",
        "source": "MCPEDL"
      },
      {
        "name": "Transparent GUI",
        "summary": "رابط کاربری شفاف‌تر.",
        "url": "https://mcpedl.com/transparent-gui/",
        "source": "MCPEDL"
      },
      {
        "name": "Clean UI",
        "summary": "رابط کاربری ساده‌تر.",
        "url": "https://mcpedl.com/clean-ui/",
        "source": "MCPEDL"
      },
      {
        "name": "Outline Ores",
        "summary": "مشخص‌تر شدن بافت سنگ‌های معدنی.",
        "url": "https://mcpedl.com/outline-ores/",
        "source": "MCPEDL"
      },
      {
        "name": "Connected Glass Bedrock",
        "summary": "شیشه‌های متصل در نسخه‌های سازگار.",
        "url": "https://mcpedl.com/connected-glass/",
        "source": "MCPEDL"
      },
      {
        "name": "Faithful Bedrock",
        "summary": "بافت‌های دقیق‌تر با حفظ سبک اصلی.",
        "url": "https://mcpedl.com/?s=Faithful%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Dandelion Bedrock",
        "summary": "بافت‌های روشن و نرم.",
        "url": "https://mcpedl.com/?s=Dandelion%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "John Smith Legacy Bedrock",
        "summary": "سبک روستایی و قرون‌وسطایی.",
        "url": "https://mcpedl.com/?s=John%20Smith%20Legacy%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Mizuno's 16 Craft Bedrock",
        "summary": "بافت‌های ۱۶× با رنگ‌های گرم.",
        "url": "https://mcpedl.com/?s=Mizuno%27s%2016%20Craft%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "PureBDcraft Bedrock",
        "summary": "بافت‌های کارتونی.",
        "url": "https://mcpedl.com/?s=PureBDcraft%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Soartex Fanver Bedrock",
        "summary": "بافت‌های نرم و تمیز.",
        "url": "https://mcpedl.com/?s=Soartex%20Fanver%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Conquest Bedrock",
        "summary": "بافت‌های تاریخی و فانتزی.",
        "url": "https://mcpedl.com/?s=Conquest%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Jolicraft Bedrock",
        "summary": "بافت‌های رنگی و شاد.",
        "url": "https://mcpedl.com/?s=Jolicraft%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Chroma Hills Bedrock",
        "summary": "سبک فانتزی و پرجزئیات.",
        "url": "https://mcpedl.com/?s=Chroma%20Hills%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Unity Bedrock",
        "summary": "بافت‌های هماهنگ و تمیز.",
        "url": "https://mcpedl.com/?s=Unity%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Stay True Bedrock",
        "summary": "بهبود ظاهر اصلی بازی.",
        "url": "https://mcpedl.com/?s=Stay%20True%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Default 3D Bedrock",
        "summary": "مدل‌های سه‌بعدی با حفظ ظاهر اصلی.",
        "url": "https://mcpedl.com/?s=Default%203D%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "BetterVanillaBuilding Bedrock",
        "summary": "بافت‌های مناسب ساخت‌وساز.",
        "url": "https://mcpedl.com/?s=BetterVanillaBuilding%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Clarity Bedrock",
        "summary": "بافت‌های واضح و ساده.",
        "url": "https://mcpedl.com/?s=Clarity%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Epic Adventures Bedrock",
        "summary": "بافت‌های فانتزی.",
        "url": "https://mcpedl.com/?s=Epic%20Adventures%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Quadral Bedrock",
        "summary": "بافت‌های رنگی و ساده.",
        "url": "https://mcpedl.com/?s=Quadral%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Ovo Rustic Bedrock",
        "summary": "ظاهر روستایی.",
        "url": "https://mcpedl.com/?s=Ovo%20Rustic%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Wolfhound Bedrock",
        "summary": "سبک فانتزی و قرون‌وسطایی.",
        "url": "https://mcpedl.com/?s=Wolfhound%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Lithos Bedrock",
        "summary": "بافت‌های دقیق و کلاسیک.",
        "url": "https://mcpedl.com/?s=Lithos%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "R3D Craft Bedrock",
        "summary": "بافت‌های وضوح بالاتر.",
        "url": "https://mcpedl.com/?s=R3D%20Craft%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "LB Photo Realism Bedrock",
        "summary": "بافت‌های واقع‌گرایانه.",
        "url": "https://mcpedl.com/?s=LB%20Photo%20Realism%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Modern HD Bedrock",
        "summary": "بافت‌های مدرن و دقیق.",
        "url": "https://mcpedl.com/?s=Modern%20HD%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Faithful 32x Bedrock",
        "summary": "نسخهٔ ۳۲× با سبک اصلی.",
        "url": "https://mcpedl.com/?s=Faithful%2032x%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Faithful 128x Bedrock",
        "summary": "نسخهٔ ۱۲۸× با جزئیات بیشتر.",
        "url": "https://mcpedl.com/?s=Faithful%20128x%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Programmer Art Bedrock",
        "summary": "سبک بافت‌های کلاسیک.",
        "url": "https://mcpedl.com/?s=Programmer%20Art%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Classic Alternative Bedrock",
        "summary": "بازطراحی سبک کلاسیک.",
        "url": "https://mcpedl.com/?s=Classic%20Alternative%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "New Default Bedrock",
        "summary": "ظاهر پیش‌فرض بهبودیافته.",
        "url": "https://mcpedl.com/?s=New%20Default%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Default Improved Bedrock",
        "summary": "جزئیات بیشتر برای بافت‌های اصلی.",
        "url": "https://mcpedl.com/?s=Default%20Improved%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Vanilla Tweaks Bedrock",
        "summary": "مجموعه تغییرات کوچک برای بازی.",
        "url": "https://mcpedl.com/?s=Vanilla%20Tweaks%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Vanilla Plus Bedrock",
        "summary": "تغییرات ظریف با حفظ سبک اصلی.",
        "url": "https://mcpedl.com/?s=Vanilla%20Plus%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Vanilla PBR Bedrock",
        "summary": "بافت‌های PBR با ظاهر وانیلا.",
        "url": "https://mcpedl.com/?s=Vanilla%20PBR%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Defined PBR",
        "summary": "بافت‌های PBR برای جلوه‌های تصویری.",
        "url": "https://mcpedl.com/?s=Defined%20PBR",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Vanilla RTX",
        "summary": "بافت‌های مناسب Ray Tracing در دستگاه‌های سازگار.",
        "url": "https://mcpedl.com/?s=Vanilla%20RTX",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Kelly's RTX",
        "summary": "بستهٔ PBR و RTX برای دستگاه‌های سازگار.",
        "url": "https://mcpedl.com/?s=Kelly%27s%20RTX",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "OSBES",
        "summary": "بستهٔ تصویری برای نسخه‌های سازگار.",
        "url": "https://mcpedl.com/?s=OSBES",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Newb X Legacy",
        "summary": "بستهٔ تصویری برای نسخه‌های سازگار.",
        "url": "https://mcpedl.com/?s=Newb%20X%20Legacy",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Newb X Ale",
        "summary": "بستهٔ تصویری با نور و سایه.",
        "url": "https://mcpedl.com/?s=Newb%20X%20Ale",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "ESBE 2G",
        "summary": "جلوه‌های نوری برای نسخه‌های سازگار.",
        "url": "https://mcpedl.com/?s=ESBE%202G",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Natural Mystic",
        "summary": "بستهٔ تصویری با رنگ‌های طبیعی.",
        "url": "https://mcpedl.com/?s=Natural%20Mystic",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Parallax Bedrock",
        "summary": "جلوه‌های تصویری و بافت‌های عمیق‌تر.",
        "url": "https://mcpedl.com/?s=Parallax%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Zebra Bedrock",
        "summary": "بستهٔ تصویری سبک.",
        "url": "https://mcpedl.com/?s=Zebra%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Haptic Bedrock",
        "summary": "جلوه‌های تصویری و محیطی.",
        "url": "https://mcpedl.com/?s=Haptic%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Reflex PE",
        "summary": "نورپردازی و جلوه‌های محیطی.",
        "url": "https://mcpedl.com/?s=Reflex%20PE",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "YSS Shader Texture",
        "summary": "بستهٔ تصویری برای نسخه‌های سازگار.",
        "url": "https://mcpedl.com/?s=YSS%20Shader%20Texture",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Energy Visuals",
        "summary": "جلوه‌های نور و رنگ.",
        "url": "https://mcpedl.com/?s=Energy%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Clear Water Bedrock",
        "summary": "آب شفاف‌تر.",
        "url": "https://mcpedl.com/?s=Clear%20Water%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Leaves Bedrock",
        "summary": "برگ‌های طبیعی‌تر.",
        "url": "https://mcpedl.com/?s=Better%20Leaves%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Sky Bedrock",
        "summary": "آسمان با جزئیات بیشتر.",
        "url": "https://mcpedl.com/?s=Better%20Sky%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Outline Ores Bedrock",
        "summary": "خطوط مشخص‌تر برای سنگ‌ها.",
        "url": "https://mcpedl.com/?s=Outline%20Ores%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Clean UI Bedrock",
        "summary": "رابط کاربری خلوت‌تر.",
        "url": "https://mcpedl.com/?s=Clean%20UI%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Transparent GUI Bedrock",
        "summary": "رابط کاربری نیمه‌شفاف.",
        "url": "https://mcpedl.com/?s=Transparent%20GUI%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Dark UI Bedrock",
        "summary": "رابط کاربری تیره.",
        "url": "https://mcpedl.com/?s=Dark%20UI%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Animated UI Bedrock",
        "summary": "رابط کاربری متحرک.",
        "url": "https://mcpedl.com/?s=Animated%20UI%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Bedrock Tweaks",
        "summary": "تغییرات ظریف برای بازی.",
        "url": "https://mcpedl.com/?s=Bedrock%20Tweaks",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Custom Sky Bedrock",
        "summary": "آسمان سفارشی.",
        "url": "https://mcpedl.com/?s=Custom%20Sky%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistic Clouds Bedrock",
        "summary": "ابرهای طبیعی‌تر.",
        "url": "https://mcpedl.com/?s=Realistic%20Clouds%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Clear Glass Bedrock",
        "summary": "شیشه‌های شفاف.",
        "url": "https://mcpedl.com/?s=Clear%20Glass%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Round Sun and Moon",
        "summary": "ظاهر گردتر خورشید و ماه.",
        "url": "https://mcpedl.com/?s=Round%20Sun%20and%20Moon",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistic Moon Bedrock",
        "summary": "ظاهر طبیعی‌تر ماه.",
        "url": "https://mcpedl.com/?s=Realistic%20Moon%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Animated Mobs Bedrock",
        "summary": "انیمیشن‌های بیشتر برای موجودات.",
        "url": "https://mcpedl.com/?s=Animated%20Mobs%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Fresh Animations Bedrock",
        "summary": "انیمیشن‌های تازه برای موجودات.",
        "url": "https://mcpedl.com/?s=Fresh%20Animations%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Visible Ores Bedrock",
        "summary": "نمایان‌تر شدن برخی بافت‌های معدنی.",
        "url": "https://mcpedl.com/?s=Visible%20Ores%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Water Bedrock",
        "summary": "آب با ظاهر بازطراحی‌شده.",
        "url": "https://mcpedl.com/?s=Better%20Water%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Clouds and Sky",
        "summary": "ابرها و آسمان با جزئیات بیشتر.",
        "url": "https://mcpedl.com/?s=Better%20Clouds%20and%20Sky",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Better Foliage Bedrock",
        "summary": "گیاهان و برگ‌های طبیعی‌تر.",
        "url": "https://mcpedl.com/?s=Better%20Foliage%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      }
    ],
    "shaders": [
      {
        "name": "Definitive Vibrant Visuals",
        "summary": "نور و سایه برای دستگاه‌های پشتیبانی‌شده.",
        "url": "https://mcpedl.com/definitive-vibrant-visuals/",
        "source": "MCPEDL"
      },
      {
        "name": "Immersive Visuals",
        "summary": "نور و بازتاب برای حالت Vibrant Visuals.",
        "url": "https://mcpedl.com/immersive-visuals-for-vibrant-visuals/",
        "source": "MCPEDL"
      },
      {
        "name": "Dreamy Visuals",
        "summary": "بستهٔ گرافیکی با رنگ‌های ملایم.",
        "url": "https://mcpedl.com/dreamy-vibrant-visuals/",
        "source": "MCPEDL"
      },
      {
        "name": "Infinity Visuals",
        "summary": "نور و بازتاب برای Vibrant Visuals.",
        "url": "https://mcpedl.com/infinity-visuals-vibrant-visuals-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "ACD Shaders",
        "summary": "بستهٔ گرافیکی Bedrock.",
        "url": "https://mcpedl.com/acd-shaders/",
        "source": "MCPEDL"
      },
      {
        "name": "Sypher Vibrant Visuals",
        "summary": "جلوه‌های PBR و مه.",
        "url": "https://mcpedl.com/sypher-vibrant-visuals-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "Prizma Visuals Legacy",
        "summary": "جلوه‌های PBR، آسمان و نورپردازی؛ نیازمند Vibrant Visuals و نسخهٔ سازگار.",
        "url": "https://mcpedl.com/prizma-pbr-deferred-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "Unbound Visuals",
        "summary": "مه و رنگ‌بندی محیطی.",
        "url": "https://mcpedl.com/unbound-visuals/",
        "source": "MCPEDL"
      },
      {
        "name": "Cinematic Visuals",
        "summary": "نور و مه سینمایی.",
        "url": "https://mcpedl.com/cinematic-visuals-shader-vibrant-visuals-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "Lancers Vibrant Visuals",
        "summary": "گزینه‌های گرافیکی سبک و سنگین.",
        "url": "https://mcpedl.com/lancers-vibrant-visuals-pack-low-and-high-end/",
        "source": "MCPEDL"
      },
      {
        "name": "Vanilla Reforged",
        "summary": "جلوه‌های گرافیکی نزدیک به سبک اصلی.",
        "url": "https://mcpedl.com/vanilla-reforged-deferred-cf/",
        "source": "MCPEDL"
      },
      {
        "name": "Droplet Shader",
        "summary": "جلوه‌های نرم برای Vibrant Visuals.",
        "url": "https://mcpedl.com/droplet-shader/",
        "source": "MCPEDL"
      },
      {
        "name": "Refined Deferred",
        "summary": "بستهٔ Deferred برای Bedrock.",
        "url": "https://mcpedl.com/refined-deferred-vibrant-visuals-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "CartoonGlow",
        "summary": "جلوه‌های کارتونی و رنگارنگ.",
        "url": "https://mcpedl.com/cartoonglow-shaders-vibrant-visuals-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "Prismatic Visuals",
        "summary": "آسمان و آب با جلوه‌های محیطی.",
        "url": "https://mcpedl.com/prismatic-visuals-a-vibrant-visuals-pack/",
        "source": "MCPEDL"
      },
      {
        "name": "Solar Shaders",
        "summary": "نورپردازی گرم و آسمان‌های متنوع برای Vibrant Visuals.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/solar-shaders",
        "source": "CurseForge"
      },
      {
        "name": "Lunac Shaders",
        "summary": "آب و نورپردازی واقع‌گرایانه برای Bedrock.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/lunac-shaders",
        "source": "CurseForge"
      },
      {
        "name": "Prizma Visuals Legacy",
        "summary": "بستهٔ Deferred برای Vibrant Visuals.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/prizma-visuals-legacy",
        "source": "CurseForge"
      },
      {
        "name": "Clear Water",
        "summary": "آب شفاف و جلوه‌های زیرآب.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/clear-water-texture-pack",
        "source": "CurseForge"
      },
      {
        "name": "Scary Fog",
        "summary": "افکت مه و فضای دید محدودتر.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/scary-fog",
        "source": "CurseForge"
      },
      {
        "name": "Real Sun & Moon",
        "summary": "ظاهر طبیعی‌تر خورشید و ماه.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/real-sun-moon",
        "source": "CurseForge"
      },
      {
        "name": "X-Ray Glow",
        "summary": "افکت خطوط روشن برای بلوک‌ها.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs/x-ray-glow",
        "source": "CurseForge"
      },
      {
        "name": "Realismo Graphics",
        "summary": "جلوه‌های تصویری برای RenderDragon.",
        "url": "https://mcpedl.com/realismo-graphics-renderdragon/",
        "source": "MCPEDL"
      },
      {
        "name": "Vanilla Vibrant Visuals",
        "summary": "جلوه‌های گرافیکی نزدیک به نسخهٔ اصلی.",
        "url": "https://mcpedl.com/vanilla-pbr/",
        "source": "MCPEDL"
      },
      {
        "name": "Newb X Legacy",
        "summary": "بستهٔ گرافیکی برای نسخه‌های سازگار.",
        "url": "https://mcpedl.com/newb-x-legacy/",
        "source": "MCPEDL"
      },
      {
        "name": "Newb X Ale",
        "summary": "بستهٔ گرافیکی برای Bedrock.",
        "url": "https://mcpedl.com/newb-x-ale/",
        "source": "MCPEDL"
      },
      {
        "name": "YSS Shader",
        "summary": "جلوه‌های نور و آب برای نسخه‌های سازگار.",
        "url": "https://mcpedl.com/yss-shader/",
        "source": "MCPEDL"
      },
      {
        "name": "ESBE 2G",
        "summary": "بستهٔ گرافیکی با نور و سایه.",
        "url": "https://mcpedl.com/esbe-2g/",
        "source": "MCPEDL"
      },
      {
        "name": "Natural Mystic Shaders",
        "summary": "نورپردازی و رنگ‌های طبیعی.",
        "url": "https://mcpedl.com/natural-mystic-shaders/",
        "source": "MCPEDL"
      },
      {
        "name": "Parallax Shaders",
        "summary": "افکت‌های تصویری و نورپردازی.",
        "url": "https://mcpedl.com/parallax-shaders/",
        "source": "MCPEDL"
      },
      {
        "name": "Energy Shaders",
        "summary": "جلوه‌های نوری برای Bedrock.",
        "url": "https://mcpedl.com/energy-shaders/",
        "source": "MCPEDL"
      },
      {
        "name": "Zebra Shaders",
        "summary": "بستهٔ گرافیکی سبک.",
        "url": "https://mcpedl.com/zebra-shaders/",
        "source": "MCPEDL"
      },
      {
        "name": "Haptic Shader",
        "summary": "افکت‌های تصویری برای Bedrock.",
        "url": "https://mcpedl.com/haptic-shader/",
        "source": "MCPEDL"
      },
      {
        "name": "Reflex PE Shaders",
        "summary": "نورپردازی و جلوه‌های محیطی.",
        "url": "https://mcpedl.com/reflex-pe-shaders/",
        "source": "MCPEDL"
      },
      {
        "name": "Parallax PBR",
        "summary": "بافت و جلوه‌های PBR.",
        "url": "https://mcpedl.com/parallax-pbr/",
        "source": "MCPEDL"
      },
      {
        "name": "Vibrant Visuals Pack",
        "summary": "بستهٔ تصویری برای دستگاه‌های پشتیبانی‌شده.",
        "url": "https://www.curseforge.com/minecraft-bedrock/texture-packs",
        "source": "CurseForge"
      },
      {
        "name": "Vanilla RTX",
        "summary": "جلوه‌های Ray Tracing برای دستگاه‌های سازگار.",
        "url": "https://mcpedl.com/?s=Vanilla%20RTX",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "OSBES Shader",
        "summary": "بستهٔ گرافیکی برای نسخه‌های سازگار.",
        "url": "https://mcpedl.com/?s=OSBES%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Bicubic Shaders",
        "summary": "نورپردازی و رنگ‌های طبیعی.",
        "url": "https://mcpedl.com/?s=Bicubic%20Shaders",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "SEUS PE Shader",
        "summary": "جلوه‌های نور و آب برای Bedrock.",
        "url": "https://mcpedl.com/?s=SEUS%20PE%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Continuum PE Shader",
        "summary": "نورپردازی و رنگ‌بندی محیط.",
        "url": "https://mcpedl.com/?s=Continuum%20PE%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Chocapic PE Shader",
        "summary": "جلوه‌های گرافیکی با تنظیمات متنوع.",
        "url": "https://mcpedl.com/?s=Chocapic%20PE%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Sildur Vibrant PE",
        "summary": "رنگ‌های زنده و نورپردازی.",
        "url": "https://mcpedl.com/?s=Sildur%20Vibrant%20PE",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Sildur Basic PE",
        "summary": "بستهٔ تصویری سبک.",
        "url": "https://mcpedl.com/?s=Sildur%20Basic%20PE",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "ESBE 3G",
        "summary": "جلوه‌های تصویری برای Bedrock.",
        "url": "https://mcpedl.com/?s=ESBE%203G",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "AstraLex Bedrock Visuals",
        "summary": "بستهٔ تصویری با رنگ‌های سینمایی.",
        "url": "https://mcpedl.com/?s=AstraLex%20Bedrock%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistic Bedrock Shader",
        "summary": "نور و رنگ واقع‌گرایانه.",
        "url": "https://mcpedl.com/?s=Realistic%20Bedrock%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Ultra Realistic Visuals",
        "summary": "جلوه‌های تصویری پرجزئیات.",
        "url": "https://mcpedl.com/?s=Ultra%20Realistic%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Dynamic Lighting Shader",
        "summary": "نورپردازی پویاتر.",
        "url": "https://mcpedl.com/?s=Dynamic%20Lighting%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Simple Bedrock Shader",
        "summary": "بستهٔ گرافیکی ساده.",
        "url": "https://mcpedl.com/?s=Simple%20Bedrock%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Natural Bedrock Shader",
        "summary": "رنگ‌بندی طبیعی محیط.",
        "url": "https://mcpedl.com/?s=Natural%20Bedrock%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Water Shader Bedrock",
        "summary": "جلوه‌های آب و بازتاب.",
        "url": "https://mcpedl.com/?s=Water%20Shader%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistic Water Shader",
        "summary": "آب با ظاهر طبیعی‌تر.",
        "url": "https://mcpedl.com/?s=Realistic%20Water%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Clear Water Shader",
        "summary": "آب شفاف‌تر.",
        "url": "https://mcpedl.com/?s=Clear%20Water%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Vibrant Visuals",
        "summary": "جلوه‌های گرافیکی برای دستگاه‌های پشتیبانی‌شده.",
        "url": "https://mcpedl.com/?s=Vibrant%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Vibrant Visuals Legacy",
        "summary": "نسخهٔ قدیمی‌تر جلوه‌های تصویری.",
        "url": "https://mcpedl.com/?s=Vibrant%20Visuals%20Legacy",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Deferred Rendering Pack",
        "summary": "بستهٔ گرافیکی Deferred.",
        "url": "https://mcpedl.com/?s=Deferred%20Rendering%20Pack",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "PBR Resource Pack",
        "summary": "بافت‌های PBR برای جلوه‌های پیشرفته.",
        "url": "https://mcpedl.com/?s=PBR%20Resource%20Pack",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Clear Water Visuals",
        "summary": "آب شفاف با جلوه‌های محیطی.",
        "url": "https://mcpedl.com/?s=Clear%20Water%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Scary Fog Visuals",
        "summary": "افکت مه و فضای رنگی.",
        "url": "https://mcpedl.com/?s=Scary%20Fog%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Real Sun and Moon Visuals",
        "summary": "ظاهر طبیعی‌تر خورشید و ماه.",
        "url": "https://mcpedl.com/?s=Real%20Sun%20and%20Moon%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Soft Lighting Visuals",
        "summary": "نورپردازی نرم.",
        "url": "https://mcpedl.com/?s=Soft%20Lighting%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistic Clouds Shader",
        "summary": "ابرهای طبیعی و متحرک.",
        "url": "https://mcpedl.com/?s=Realistic%20Clouds%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Cinematic Sky Shader",
        "summary": "آسمان سینمایی.",
        "url": "https://mcpedl.com/?s=Cinematic%20Sky%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Sunset Visuals",
        "summary": "رنگ‌های گرم غروب.",
        "url": "https://mcpedl.com/?s=Sunset%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Sunrise Visuals",
        "summary": "نور و رنگ طلوع.",
        "url": "https://mcpedl.com/?s=Sunrise%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Ocean Reflections",
        "summary": "بازتاب نور روی آب.",
        "url": "https://mcpedl.com/?s=Ocean%20Reflections",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Water Caustics Visuals",
        "summary": "افکت نور در زیر آب.",
        "url": "https://mcpedl.com/?s=Water%20Caustics%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Volumetric Fog Visuals",
        "summary": "مه حجمی.",
        "url": "https://mcpedl.com/?s=Volumetric%20Fog%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Volumetric Clouds Visuals",
        "summary": "ابرهای حجمی.",
        "url": "https://mcpedl.com/?s=Volumetric%20Clouds%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Low End Bedrock Shader",
        "summary": "تنظیمات سبک برای دستگاه‌های ضعیف‌تر.",
        "url": "https://mcpedl.com/?s=Low%20End%20Bedrock%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "High Quality Bedrock Shader",
        "summary": "جلوه‌های گرافیکی با کیفیت بالا.",
        "url": "https://mcpedl.com/?s=High%20Quality%20Bedrock%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Fantasy Bedrock Visuals",
        "summary": "رنگ‌بندی فانتزی.",
        "url": "https://mcpedl.com/?s=Fantasy%20Bedrock%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Pastel Bedrock Visuals",
        "summary": "رنگ‌های پاستلی و ملایم.",
        "url": "https://mcpedl.com/?s=Pastel%20Bedrock%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Natural Foliage Visuals",
        "summary": "رنگ و نور طبیعی گیاهان.",
        "url": "https://mcpedl.com/?s=Natural%20Foliage%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Enhanced Water Visuals",
        "summary": "جلوه‌های آب بهبودیافته.",
        "url": "https://mcpedl.com/?s=Enhanced%20Water%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Enhanced Sky Visuals",
        "summary": "آسمان با جزئیات بیشتر.",
        "url": "https://mcpedl.com/?s=Enhanced%20Sky%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Ambient Lighting Bedrock",
        "summary": "نور محیطی متعادل.",
        "url": "https://mcpedl.com/?s=Ambient%20Lighting%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Soft Shadows Bedrock",
        "summary": "سایه‌های نرم.",
        "url": "https://mcpedl.com/?s=Soft%20Shadows%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistic Reflections Bedrock",
        "summary": "بازتاب‌های محیطی.",
        "url": "https://mcpedl.com/?s=Realistic%20Reflections%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Performance Visuals Bedrock",
        "summary": "جلوه‌های سبک با تمرکز بر عملکرد.",
        "url": "https://mcpedl.com/?s=Performance%20Visuals%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Classic Lighting Bedrock",
        "summary": "نورپردازی با حال‌وهوای کلاسیک.",
        "url": "https://mcpedl.com/?s=Classic%20Lighting%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Bright World Visuals",
        "summary": "رنگ‌های روشن و زنده.",
        "url": "https://mcpedl.com/?s=Bright%20World%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Minimal Visuals Bedrock",
        "summary": "جلوه‌های تصویری ساده.",
        "url": "https://mcpedl.com/?s=Minimal%20Visuals%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Deep Blue Visuals",
        "summary": "رنگ‌بندی آبی و خنک.",
        "url": "https://mcpedl.com/?s=Deep%20Blue%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Golden Hour Visuals",
        "summary": "نور گرم طلوع و غروب.",
        "url": "https://mcpedl.com/?s=Golden%20Hour%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Autumn Visuals Bedrock",
        "summary": "رنگ‌های پاییزی.",
        "url": "https://mcpedl.com/?s=Autumn%20Visuals%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Winter Visuals Bedrock",
        "summary": "رنگ‌های زمستانی.",
        "url": "https://mcpedl.com/?s=Winter%20Visuals%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Dynamic Clouds Bedrock",
        "summary": "ابرهای متحرک.",
        "url": "https://mcpedl.com/?s=Dynamic%20Clouds%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Natural Sky Bedrock",
        "summary": "آسمان با رنگ‌های طبیعی.",
        "url": "https://mcpedl.com/?s=Natural%20Sky%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Enhanced Rain Visuals",
        "summary": "نمایش بهتر باران.",
        "url": "https://mcpedl.com/?s=Enhanced%20Rain%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Enhanced Snow Visuals",
        "summary": "نمایش بهتر برف.",
        "url": "https://mcpedl.com/?s=Enhanced%20Snow%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Realistic Fog Bedrock",
        "summary": "مه طبیعی و حجمی.",
        "url": "https://mcpedl.com/?s=Realistic%20Fog%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Water Reflection Shader",
        "summary": "بازتاب نور روی آب.",
        "url": "https://mcpedl.com/?s=Water%20Reflection%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Soft Bloom Shader",
        "summary": "درخشش ملایم نورها.",
        "url": "https://mcpedl.com/?s=Soft%20Bloom%20Shader",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Color Grading Visuals",
        "summary": "تنظیم رنگ و کنتراست.",
        "url": "https://mcpedl.com/?s=Color%20Grading%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Ambient Occlusion Bedrock",
        "summary": "سایه‌های تماس و عمق بیشتر.",
        "url": "https://mcpedl.com/?s=Ambient%20Occlusion%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Sun Rays Bedrock",
        "summary": "پرتوهای نور خورشید.",
        "url": "https://mcpedl.com/?s=Sun%20Rays%20Bedrock",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Night Sky Visuals",
        "summary": "آسمان شب پرجزئیات.",
        "url": "https://mcpedl.com/?s=Night%20Sky%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      },
      {
        "name": "Daylight Visuals",
        "summary": "نور طبیعی روز.",
        "url": "https://mcpedl.com/?s=Daylight%20Visuals",
        "source": "MCPEDL · جست‌وجو",
        "search": true
      }
    ]
  }
}
 const sourceUrls={
  java:{mods:'https://modrinth.com/mods',textures:'https://modrinth.com/resourcepacks',shaders:'https://modrinth.com/shaders'},
  bedrock:{mods:'https://mcpedl.com/category/addons/',textures:'https://mcpedl.com/category/texture-packs/',shaders:'https://mcpedl.com/category/texture-packs/'}
 };
 function setActive(){
  document.querySelectorAll('#libraryTypeTabs [data-type]').forEach(b=>b.classList.toggle('active',b.dataset.type===type));
  document.querySelectorAll('#libraryPlatformTabs [data-platform]').forEach(b=>b.classList.toggle('active',b.dataset.platform===platform));
 }
 function draw(){
  const q=(search?.value||'').trim().toLocaleLowerCase();
  const filtered=items.filter(x=>(x.name+' '+x.summary+' '+x.source).toLocaleLowerCase().includes(q));
  const shown=filtered.slice(0,visibleLimit);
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
   const a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=x.search?'جست‌وجوی این نام در سایت منبع ↗':'مشاهده صفحهٔ پروژه ↗';
   actions.appendChild(a);body.append(h,p,meta,actions);article.append(cover,body);grid.appendChild(article);
  });
  count.textContent=`نمایش ${shown.length} مورد از ${filtered.length} مورد`;
  if(more){more.hidden=shown.length>=filtered.length;more.textContent=`نمایش بیشتر (${Math.min(12,filtered.length-shown.length)} مورد دیگر)`;}
 }
 function load(){
  setActive();
  items=[...new Map(database[platform][type].map(x=>[x.url,x])).values()];
  visibleLimit=12;
  status.className='compat-note';
  status.textContent=`${items.length} ${labels[type]} برای Minecraft ${platform==='java'?'Java':'Bedrock'}؛ فهرست ثابت است و برای نمایش به API یا Worker وصل نمی‌شود. بعضی کارت‌ها مستقیماً به صفحهٔ پروژه و بعضی به جست‌وجوی همان نام در سایت منبع می‌روند؛ سازگاری نسخه را بررسی کن.`;
  source.href=sourceUrls[platform][type];
  source.textContent='بازکردن منبع پروژه‌ها ↗';
  draw();
 }
 document.querySelectorAll('#libraryTypeTabs [data-type]').forEach(b=>b.addEventListener('click',()=>{type=b.dataset.type;if(search)search.value='';load()}));
 document.querySelectorAll('#libraryPlatformTabs [data-platform]').forEach(b=>b.addEventListener('click',()=>{platform=b.dataset.platform;if(search)search.value='';load()}));
 search?.addEventListener('input',()=>{visibleLimit=12;draw()});
 more?.addEventListener('click',()=>{visibleLimit+=12;draw()});
 load();
})();
