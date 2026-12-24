/* TARGET PRO Premium: motion layer. Works on top of the built React page and adds only its own nodes. */
(()=>{
const doc=document.documentElement;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const make=(tag,name)=>{const e=document.createElement(tag);e.className=name;return e};
const places=[[69.28,41.31,"Asia/Tashkent",{"ru":"Ташкент","en":"Tashkent","uz":"Toshkent","cy":"Тошкент"}],[-0.13,51.5,"Europe/London",{"ru":"Лондон","en":"London","uz":"London","cy":"Лондон"}],[13.4,52.5,"Europe/Berlin",{"ru":"Берлин","en":"Berlin","uz":"Berlin","cy":"Берлин"}],[2.35,48.86,"Europe/Paris",{"ru":"Париж","en":"Paris","uz":"Parij","cy":"Париж"}],[28.98,41.01,"Europe/Istanbul",{"ru":"Стамбул","en":"Istanbul","uz":"Istanbul","cy":"Истанбул"}],[37.62,55.75,"Europe/Moscow",{"ru":"Москва","en":"Moscow","uz":"Moskva","cy":"Москва"}],[55.27,25.2,"Asia/Dubai",{"ru":"Дубай","en":"Dubai","uz":"Dubay","cy":"Дубай"}],[46.7,24.7,"Asia/Riyadh",{"ru":"Эр-Рияд","en":"Riyadh","uz":"Ar-Riyod","cy":"Ар-Риёд"}],[76.9,43.24,"Asia/Almaty",{"ru":"Алматы","en":"Almaty","uz":"Olmaota","cy":"Олмаота"}],[77.2,28.6,"Asia/Kolkata",{"ru":"Дели","en":"Delhi","uz":"Dehli","cy":"Деҳли"}],[116.4,39.9,"Asia/Shanghai",{"ru":"Пекин","en":"Beijing","uz":"Pekin","cy":"Пекин"}],[126.98,37.57,"Asia/Seoul",{"ru":"Сеул","en":"Seoul","uz":"Seul","cy":"Сеул"}],[139.7,35.68,"Asia/Tokyo",{"ru":"Токио","en":"Tokyo","uz":"Tokio","cy":"Токио"}],[103.8,1.35,"Asia/Singapore",{"ru":"Сингапур","en":"Singapore","uz":"Singapur","cy":"Сингапур"}],[151.2,-33.87,"Australia/Sydney",{"ru":"Сидней","en":"Sydney","uz":"Sidney","cy":"Сидней"}],[31.24,30.04,"Africa/Cairo",{"ru":"Каир","en":"Cairo","uz":"Qohira","cy":"Қоҳира"}],[28.05,-26.2,"Africa/Johannesburg",{"ru":"Йоханнесбург","en":"Johannesburg","uz":"Yoxannesburg","cy":"Йоханнесбург"}],[-74.0,40.7,"America/New_York",{"ru":"Нью-Йорк","en":"New York","uz":"Nyu-York","cy":"Нью-Йорк"}],[-79.4,43.65,"America/Toronto",{"ru":"Торонто","en":"Toronto","uz":"Toronto","cy":"Торонто"}],[-118.24,34.05,"America/Los_Angeles",{"ru":"Лос-Анджелес","en":"Los Angeles","uz":"Los-Anjeles","cy":"Лос-Анжелес"}],[-99.1,19.4,"America/Mexico_City",{"ru":"Мехико","en":"Mexico City","uz":"Mexiko","cy":"Мехико"}],[-46.6,-23.55,"America/Sao_Paulo",{"ru":"Сан-Паулу","en":"São Paulo","uz":"San-Paulu","cy":"Сан-Паулу"}],
// Cities without a route of their own: only their labels are shown.
[69.28,41.31,"Asia/Tashkent",{"ru":"Ташкент","en":"Tashkent","uz":"Toshkent","cy":"Тошкент"},1],[66.96,39.65,"Asia/Samarkand",{"ru":"Самарканд","en":"Samarkand","uz":"Samarqand","cy":"Самарқанд"},1],[64.42,39.77,"Asia/Samarkand",{"ru":"Бухара","en":"Bukhara","uz":"Buxoro","cy":"Бухоро"},1],[71.67,41.0,"Asia/Tashkent",{"ru":"Наманган","en":"Namangan","uz":"Namangan","cy":"Наманган"},1],[72.34,40.78,"Asia/Tashkent",{"ru":"Андижан","en":"Andijan","uz":"Andijon","cy":"Андижон"},1],[71.78,40.39,"Asia/Tashkent",{"ru":"Фергана","en":"Fergana","uz":"Farg‘ona","cy":"Фарғона"},1],[65.79,38.86,"Asia/Samarkand",{"ru":"Карши","en":"Karshi","uz":"Qarshi","cy":"Қарши"},1],[67.28,37.22,"Asia/Samarkand",{"ru":"Термез","en":"Termez","uz":"Termiz","cy":"Термиз"},1],[60.63,41.55,"Asia/Samarkand",{"ru":"Ургенч","en":"Urgench","uz":"Urganch","cy":"Урганч"},1],[59.61,42.46,"Asia/Samarkand",{"ru":"Нукус","en":"Nukus","uz":"Nukus","cy":"Нукус"},1],[71.43,51.13,"Asia/Almaty",{"ru":"Астана","en":"Astana","uz":"Ostona","cy":"Остона"},1],[74.59,42.87,"Asia/Bishkek",{"ru":"Бишкек","en":"Bishkek","uz":"Bishkek","cy":"Бишкек"},1],[68.78,38.56,"Asia/Dushanbe",{"ru":"Душанбе","en":"Dushanbe","uz":"Dushanbe","cy":"Душанбе"},1],
[70.94,40.53,"Asia/Tashkent",{"ru":"Коканд","en":"Kokand","uz":"Qo‘qon","cy":"Қўқон"},1],
[71.72,40.47,"Asia/Tashkent",{"ru":"Маргилан","en":"Margilan","uz":"Marg‘ilon","cy":"Марғилон"},1],
[67.84,40.12,"Asia/Samarkand",{"ru":"Джизак","en":"Jizzakh","uz":"Jizzax","cy":"Жиззах"},1],
[68.78,40.49,"Asia/Tashkent",{"ru":"Гулистан","en":"Gulistan","uz":"Guliston","cy":"Гулистон"},1],
[65.38,40.09,"Asia/Samarkand",{"ru":"Навои","en":"Navoi","uz":"Navoiy","cy":"Навоий"},1],
[60.36,41.38,"Asia/Samarkand",{"ru":"Хива","en":"Khiva","uz":"Xiva","cy":"Хива"},1],
[69.58,41.47,"Asia/Tashkent",{"ru":"Чирчик","en":"Chirchik","uz":"Chirchiq","cy":"Чирчиқ"},1],
[70.14,41.02,"Asia/Tashkent",{"ru":"Ангрен","en":"Angren","uz":"Angren","cy":"Ангрен"},1],
[69.6,40.85,"Asia/Tashkent",{"ru":"Алмалык","en":"Almalyk","uz":"Olmaliq","cy":"Олмалиқ"},1],
[69.27,40.22,"Asia/Tashkent",{"ru":"Бекабад","en":"Bekabad","uz":"Bekobod","cy":"Бекобод"},1],
[69.05,41.11,"Asia/Tashkent",{"ru":"Янгиюль","en":"Yangiyul","uz":"Yangiyo‘l","cy":"Янгийўл"},1],
[66.83,39.05,"Asia/Samarkand",{"ru":"Шахрисабз","en":"Shahrisabz","uz":"Shahrisabz","cy":"Шаҳрисабз"},1],
[67.9,38.27,"Asia/Samarkand",{"ru":"Денау","en":"Denau","uz":"Denov","cy":"Денов"},1],
[64.2,41.57,"Asia/Samarkand",{"ru":"Зарафшан","en":"Zarafshan","uz":"Zarafshon","cy":"Зарафшон"},1],
[66.26,39.9,"Asia/Samarkand",{"ru":"Каттакурган","en":"Kattakurgan","uz":"Kattaqo‘rg‘on","cy":"Каттақўрғон"},1],
[67.24,39.4,"Asia/Samarkand",{"ru":"Ургут","en":"Urgut","uz":"Urgut","cy":"Ургут"},1],
[72.24,40.64,"Asia/Tashkent",{"ru":"Асака","en":"Asaka","uz":"Asaka","cy":"Асака"},1],
[71.24,41.0,"Asia/Tashkent",{"ru":"Чуст","en":"Chust","uz":"Chust","cy":"Чуст"},1],
[58.9,43.05,"Asia/Samarkand",{"ru":"Кунград","en":"Kungrad","uz":"Qo‘ng‘irot","cy":"Қўнғирот"},1],
[64.68,40.1,"Asia/Samarkand",{"ru":"Гиждуван","en":"Gijduvan","uz":"G‘ijduvon","cy":"Ғиждувон"},1],
[12.5,41.9,"Europe/Rome",{"ru":"Рим","en":"Rome","uz":"Rim","cy":"Рим"}],
[-3.7,40.42,"Europe/Madrid",{"ru":"Мадрид","en":"Madrid","uz":"Madrid","cy":"Мадрид"}],
[2.17,41.39,"Europe/Madrid",{"ru":"Барселона","en":"Barcelona","uz":"Barselona","cy":"Барселона"},1],
[9.19,45.46,"Europe/Rome",{"ru":"Милан","en":"Milan","uz":"Milan","cy":"Милан"},1],
[4.9,52.37,"Europe/Amsterdam",{"ru":"Амстердам","en":"Amsterdam","uz":"Amsterdam","cy":"Амстердам"},1],
[4.35,50.85,"Europe/Brussels",{"ru":"Брюссель","en":"Brussels","uz":"Bryussel","cy":"Брюссель"},1],
[11.58,48.14,"Europe/Berlin",{"ru":"Мюнхен","en":"Munich","uz":"Myunxen","cy":"Мюнхен"},1],
[16.37,48.21,"Europe/Vienna",{"ru":"Вена","en":"Vienna","uz":"Vena","cy":"Вена"},1],
[8.54,47.38,"Europe/Zurich",{"ru":"Цюрих","en":"Zurich","uz":"Syurix","cy":"Цюрих"},1],
[14.42,50.09,"Europe/Prague",{"ru":"Прага","en":"Prague","uz":"Praga","cy":"Прага"},1],
[21.01,52.23,"Europe/Warsaw",{"ru":"Варшава","en":"Warsaw","uz":"Varshava","cy":"Варшава"},1],
[18.07,59.33,"Europe/Stockholm",{"ru":"Стокгольм","en":"Stockholm","uz":"Stokgolm","cy":"Стокгольм"}],
[23.73,37.98,"Europe/Athens",{"ru":"Афины","en":"Athens","uz":"Afina","cy":"Афина"},1],
[-9.14,38.72,"Europe/Lisbon",{"ru":"Лиссабон","en":"Lisbon","uz":"Lissabon","cy":"Лиссабон"},1],
[24.1,56.95,"Europe/Riga",{"ru":"Рига","en":"Riga","uz":"Riga","cy":"Рига"},1],
[27.56,53.9,"Europe/Minsk",{"ru":"Минск","en":"Minsk","uz":"Minsk","cy":"Минск"},1],
[30.34,59.93,"Europe/Moscow",{"ru":"Санкт-Петербург","en":"Saint Petersburg","uz":"Sankt-Peterburg","cy":"Санкт-Петербург"},1],
[49.11,55.8,"Europe/Moscow",{"ru":"Казань","en":"Kazan","uz":"Qozon","cy":"Қозон"},1],
[60.6,56.84,"Asia/Yekaterinburg",{"ru":"Екатеринбург","en":"Yekaterinburg","uz":"Yekaterinburg","cy":"Екатеринбург"},1],
[82.93,55.03,"Asia/Novosibirsk",{"ru":"Новосибирск","en":"Novosibirsk","uz":"Novosibirsk","cy":"Новосибирск"},1],
[49.87,40.41,"Asia/Baku",{"ru":"Баку","en":"Baku","uz":"Boku","cy":"Боку"},1],
[44.79,41.72,"Asia/Tbilisi",{"ru":"Тбилиси","en":"Tbilisi","uz":"Tbilisi","cy":"Тбилиси"},1],
[44.51,40.18,"Asia/Yerevan",{"ru":"Ереван","en":"Yerevan","uz":"Yerevan","cy":"Ереван"},1],
[58.38,37.96,"Asia/Ashgabat",{"ru":"Ашхабад","en":"Ashgabat","uz":"Ashxobod","cy":"Ашхобод"},1],
[69.6,42.32,"Asia/Almaty",{"ru":"Шымкент","en":"Shymkent","uz":"Chimkent","cy":"Чимкент"},1],
[72.8,40.51,"Asia/Bishkek",{"ru":"Ош","en":"Osh","uz":"O‘sh","cy":"Ўш"},1],
[69.62,40.28,"Asia/Dushanbe",{"ru":"Худжанд","en":"Khujand","uz":"Xo‘jand","cy":"Хўжанд"},1],
[32.86,39.93,"Europe/Istanbul",{"ru":"Анкара","en":"Ankara","uz":"Anqara","cy":"Анқара"},1],
[30.71,36.9,"Europe/Istanbul",{"ru":"Анталья","en":"Antalya","uz":"Antaliya","cy":"Анталья"},1],
[54.37,24.45,"Asia/Dubai",{"ru":"Абу-Даби","en":"Abu Dhabi","uz":"Abu-Dabi","cy":"Абу-Даби"},1],
[51.53,25.29,"Asia/Qatar",{"ru":"Доха","en":"Doha","uz":"Doha","cy":"Доҳа"},1],
[47.98,29.37,"Asia/Kuwait",{"ru":"Эль-Кувейт","en":"Kuwait City","uz":"Al-Quvayt","cy":"Ал-Қувайт"},1],
[39.19,21.49,"Asia/Riyadh",{"ru":"Джидда","en":"Jeddah","uz":"Jidda","cy":"Жидда"},1],
[73.05,33.68,"Asia/Karachi",{"ru":"Исламабад","en":"Islamabad","uz":"Islomobod","cy":"Исломобод"},1],
[72.88,19.08,"Asia/Kolkata",{"ru":"Мумбаи","en":"Mumbai","uz":"Mumbay","cy":"Мумбай"}],
[100.5,13.76,"Asia/Bangkok",{"ru":"Бангкок","en":"Bangkok","uz":"Bangkok","cy":"Бангкок"}],
[101.69,3.14,"Asia/Kuala_Lumpur",{"ru":"Куала-Лумпур","en":"Kuala Lumpur","uz":"Kuala-Lumpur","cy":"Куала-Лумпур"},1],
[106.85,-6.21,"Asia/Jakarta",{"ru":"Джакарта","en":"Jakarta","uz":"Jakarta","cy":"Жакарта"}],
[105.83,21.03,"Asia/Ho_Chi_Minh",{"ru":"Ханой","en":"Hanoi","uz":"Xanoy","cy":"Ханой"},1],
[120.98,14.6,"Asia/Manila",{"ru":"Манила","en":"Manila","uz":"Manila","cy":"Манила"},1],
[114.17,22.32,"Asia/Hong_Kong",{"ru":"Гонконг","en":"Hong Kong","uz":"Gonkong","cy":"Гонконг"},1],
[121.47,31.23,"Asia/Shanghai",{"ru":"Шанхай","en":"Shanghai","uz":"Shanxay","cy":"Шанхай"},1],
[135.5,34.69,"Asia/Tokyo",{"ru":"Осака","en":"Osaka","uz":"Osaka","cy":"Осака"},1],
[144.96,-37.81,"Australia/Melbourne",{"ru":"Мельбурн","en":"Melbourne","uz":"Melburn","cy":"Мельбурн"},1],
[174.76,-36.85,"Pacific/Auckland",{"ru":"Окленд","en":"Auckland","uz":"Oklend","cy":"Окленд"}],
[36.82,-1.29,"Africa/Nairobi",{"ru":"Найроби","en":"Nairobi","uz":"Nayrobi","cy":"Найроби"}],
[3.38,6.52,"Africa/Lagos",{"ru":"Лагос","en":"Lagos","uz":"Lagos","cy":"Лагос"}],
[-7.59,33.57,"Africa/Casablanca",{"ru":"Касабланка","en":"Casablanca","uz":"Kasablanka","cy":"Касабланка"},1],
[-87.63,41.88,"America/Chicago",{"ru":"Чикаго","en":"Chicago","uz":"Chikago","cy":"Чикаго"},1],
[-80.19,25.76,"America/New_York",{"ru":"Майами","en":"Miami","uz":"Mayami","cy":"Майами"}],
[-95.37,29.76,"America/Chicago",{"ru":"Хьюстон","en":"Houston","uz":"Xyuston","cy":"Хьюстон"},1],
[-122.42,37.77,"America/Los_Angeles",{"ru":"Сан-Франциско","en":"San Francisco","uz":"San-Fransisko","cy":"Сан-Франсиско"},1],
[-123.12,49.28,"America/Vancouver",{"ru":"Ванкувер","en":"Vancouver","uz":"Vankuver","cy":"Ванкувер"}],
[-73.57,45.5,"America/Toronto",{"ru":"Монреаль","en":"Montreal","uz":"Monreal","cy":"Монреаль"},1],
[-58.38,-34.6,"America/Argentina/Buenos_Aires",{"ru":"Буэнос-Айрес","en":"Buenos Aires","uz":"Buenos-Ayres","cy":"Буэнос-Айрес"}],
[-70.67,-33.45,"America/Santiago",{"ru":"Сантьяго","en":"Santiago","uz":"Santyago","cy":"Сантьяго"},1],
[-77.04,-12.05,"America/Lima",{"ru":"Лима","en":"Lima","uz":"Lima","cy":"Лима"},1],
[-74.07,4.71,"America/Bogota",{"ru":"Богота","en":"Bogota","uz":"Bogota","cy":"Богота"},1]];

// World routes on the planet: light travels from cities to Tashkent. The first entry is the hub.
let onGlobe=null;
const spot=([lon,lat],radius)=>{const a=(lon+180)*Math.PI/180,b=(90-lat)*Math.PI/180;return [-Math.cos(a)*Math.sin(b)*radius,Math.cos(b)*radius,Math.sin(a)*Math.sin(b)*radius]};
window.tpGlobe=kit=>{
  const {Mesh,ShaderMaterial,BufferGeometry,BufferAttribute,additive,earth,camera,gold,sprite,flare,vertex,canvas}=kit;
  const hub=spot(places[0],1),sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const n=Math.hypot(...a)||1;return a.map(v=>v/n)};
  const fragmentShader='uniform vec3 gold;varying vec2 vUv;uniform float head;uniform float glow;void main(){float d=head-vUv.x;float tail=d>0.?exp(-d*5.):0.;float tip=exp(-d*d*900.);vec3 c=mix(gold,vec3(1.,.95,.78),clamp(tail+tip,0.,1.));gl_FragColor=vec4(c,(.34+1.1*tail+1.5*tip)*(.55+.45*glow));}';
  const routes=places.slice(1).filter(place=>!place[4]).map((place,index)=>{
    const from=spot(place,1),angle=Math.acos(Math.max(-1,Math.min(1,from[0]*hub[0]+from[1]*hub[1]+from[2]*hub[2])));
    const steps=56,sides=5,path=[],lift=.05+.17*angle/Math.PI*2;
    for(let i=0;i<=steps;i++){const s=i/steps,a=Math.sin((1-s)*angle)/Math.sin(angle),b=Math.sin(s*angle)/Math.sin(angle),h=1.206*(1+lift*Math.sin(Math.PI*s));path.push(from.map((v,k)=>(v*a+hub[k]*b)*h))}
    const position=[],normal=[],uv=[],face=[];
    path.forEach((p,i)=>{
      const along=unit(sub(path[Math.min(steps,i+1)],path[Math.max(0,i-1)])),side=unit(cross(along,p)),up=cross(side,along);
      for(let k=0;k<=sides;k++){const q=k/sides*Math.PI*2,n=side.map((v,j)=>v*Math.cos(q)+up[j]*Math.sin(q));position.push(...p.map((v,j)=>v+n[j]*.0066));normal.push(...n);uv.push(i/steps,k/sides);
        if(i<steps&&k<sides){const a=i*(sides+1)+k,b=a+sides+1;face.push(a,b,a+1,b,b+1,a+1)}}
    });
    const geometry=new BufferGeometry();
    for(const [name,data,size] of [['position',position,3],['normal',normal,3],['uv',uv,2]])geometry.setAttribute(name,new BufferAttribute(new Float32Array(data),size));
    geometry.setIndex(face);
    const material=new ShaderMaterial({uniforms:{gold:{value:gold},head:{value:.7},glow:{value:1}},vertexShader:vertex,fragmentShader,transparent:true,depthWrite:false,blending:additive});
    const dot=sprite(flare,.11,.11,0xffd778);dot.position.set(...spot(place,1.216));
    earth.add(new Mesh(geometry,material),dot);
    return {material,dot,index};
  });
  const home=sprite(flare,.2,.2,0xffe9b0);home.position.set(...spot(places[0],1.222));earth.add(home);
  const apply=(m,v,w)=>[0,1,2,3].map(r=>m[r]*v[0]+m[r+4]*v[1]+m[r+8]*v[2]+m[r+12]*w);
  return (time,glow)=>{
    let arrive=0;
    routes.forEach(({material,dot,index})=>{
      const phase=(time*.17+index*.377)%1.7,uniforms=material.uniforms;
      uniforms.head.value=phase*1.12;uniforms.glow.value=glow;
      const start=Math.exp(-phase*7);dot.scale.set(.11+.12*start,.11+.12*start,1);
      arrive+=Math.exp(-Math.pow((phase-.9)*9,2));
    });
    const size=.24+.12*Math.min(1.5,arrive);home.scale.set(size,size,1);
    if(!onGlobe)return;
    const world=earth.matrixWorld.elements,view=camera.matrixWorldInverse.elements,lens=camera.projectionMatrix.elements;
    const eye=apply(view,[0,0,0],1);
    onGlobe(canvas,places.map(place=>{
      const p=apply(view,apply(world,spot(place,1.21),1),1),n=[p[0]-eye[0],p[1]-eye[1],p[2]-eye[2]],c=apply(lens,p,p[3]);
      // Facing: how directly the place looks at the viewer.
      return {x:c[0]/c[3]*.5+.5,y:.5-c[1]/c[3]*.5,facing:-(n[0]*p[0]+n[1]*p[1]+n[2]*p[2])/(Math.hypot(...n)*Math.hypot(p[0],p[1],p[2])),side:n[0]/1.21};
    }));
  };
};

const finish=()=>doc.classList.remove('tp-intro');
setTimeout(finish,3200);

function reticle(){
  const box=make('div','tp-reticle');box.setAttribute('aria-hidden','true');
  const ticks=(count,from,to,skip)=>Array.from({length:count},(_,i)=>{
    if(skip&&i%skip===0)return '';
    const a=i/count*Math.PI*2,c=Math.cos(a),s=Math.sin(a);
    return 'M'+[200+c*from,200+s*from].map(n=>n.toFixed(1))+'L'+[200+c*to,200+s*to].map(n=>n.toFixed(1));
  }).join('');
  const arc=(r,a,b)=>{const p=d=>[200+r*Math.cos(d*Math.PI/180),200+r*Math.sin(d*Math.PI/180)].map(n=>n.toFixed(1));return 'M'+p(a)+'A'+r+' '+r+' 0 0 1 '+p(b)};
  box.innerHTML='<svg viewBox="0 0 400 400" fill="none" stroke="currentColor"><g class="fine"><g class="drift"><path d="'+ticks(180,186,190,5)+'"/><path d="'+ticks(36,183,192)+'"/></g></g>'+
    '<g class="lock"><path class="bold" stroke-width="2" stroke-linecap="round" d="'+[[-24,-6],[6,24],[156,174],[186,204]].map(a=>arc(198,...a)).join('')+'"/><path class="bold" stroke-width="1.5" d="M192 200h0M396 200h14M-10 200h14"/></g></svg>';
  return box;
}

function start(page){
  if(page.dataset.tp)return;
  page.dataset.tp='on';
  if(doc.classList.contains('tp-intro'))page.dataset.entered='yes';
  const hero=$('.premiere',page),main=$('main',page);
  if(!hero||!main)return;
  const moving=()=>page.dataset.motion==='on';

  const target=reticle(),line=make('i','tp-line'),dock=make('nav','tp-dock');
  line.setAttribute('aria-hidden','true');
  hero.append(target);page.append(line,dock);
  const svg=target.firstChild;
  function place(){
    const planet=$('.planet',hero);if(!planet)return;
    const size=planet.offsetHeight*1.02;
    target.style.cssText+=';width:'+size+'px;height:'+size+'px;margin-left:'+-size/2+'px;top:'+(planet.offsetTop+planet.offsetHeight/2-size/2)+'px';
  }
  place();new ResizeObserver(place).observe($('.planet',hero));

  // Quick contacts mirror the hero buttons, including language, address and click counting.
  function fillDock(){
    const links=$$('.primary-links>a',hero);
    const signature=links.map(a=>a.href+a.textContent).join('|');
    if(dock.dataset.from===signature)return;
    dock.dataset.from=signature;
    dock.replaceChildren(...links.map(source=>{
      const copy=source.cloneNode(true);
      copy.removeAttribute('style');
      copy.addEventListener('click',event=>{event.preventDefault();source.click()});
      return copy;
    }));
  }

  let custom=false,slides,art;
  // The ribbon repeats the standard catalogue. It hides itself for a customised one.
  const ribbon=make('div','tp-ribbon');ribbon.setAttribute('aria-hidden','true');
  const away=new IntersectionObserver(([e])=>ribbon.toggleAttribute('data-away',!e.isIntersecting));
  function fillRibbon(){
    const services=$('#services',page);
    const titles=$$('.open-service strong',page).map(e=>e.textContent);
    const known=Object.values(slides||{}).find(groups=>titles.every(t=>groups.some(g=>g.title===t)));
    if(!services||!titles.length||!known||custom){ribbon.remove();ribbon.dataset.from='';return}
    if(!ribbon.isConnected){services.before(ribbon);away.observe(ribbon)}
    const signature=titles.join('|');
    if(ribbon.dataset.from===signature)return;
    ribbon.dataset.from=signature;
    const items=titles.map(t=>known.find(g=>g.title===t).items.map(i=>i[0]));
    const row=groups=>{
      const belt=document.createElement('div'),list=document.createElement('ul');
      groups.flat().forEach(name=>{const li=document.createElement('li');li.textContent=name;list.append(li)});
      belt.append(list);
      if(groups.flat().length<10)list.append(...[...list.children].map(e=>e.cloneNode(true)));
      belt.append(list.cloneNode(true));
      belt.style.setProperty('--tp-belt',list.children.length*3.6+'s');
      return belt;
    };
    const half=Math.ceil(items.length/2);
    ribbon.replaceChildren(row(items.slice(0,half)),row(items.length>1?items.slice(half):items));
  }
  const client=new URLSearchParams(location.search).get('client')||'target-pro';
  fetch('/api/'+encodeURIComponent(client)+'/profile').then(r=>r.ok?r.json():null).then(profile=>{
    custom=Object.values(profile?.luxury?.details??{}).some(text=>text?.trim());
    if(custom){fillCards();fillRibbon();fillShow()}
  }).catch(()=>{});

  // Client reviews. Only real ones, from /reviews.json. Without them the block invites the first review.
  const phrases={
    ru:{title:'Отзывы',ask:'Оставьте отзыв о нашей работе',rate:'Ваша оценка',photo:'Добавить фото',change:'Заменить фото',name:'Имя',company:'Компания, необязательно',text:'Ваш отзыв',send:'Отправить отзыв',sending:'Отправляем…',note:'Отправляя отзыв, вы разрешаете показать на сайте имя, фото и текст. Он появится после проверки.',done:'Спасибо! Отзыв отправлен и появится на сайте после проверки.',stars:'Выберите количество звёзд',bad:'Не удалось открыть это фото. Выберите другое.',fail:'Не получилось отправить. Попробуйте ещё раз или',chat:'напишите нам в Telegram',hello:'Здравствуйте! Мой отзыв о TARGET PRO.'},
    en:{title:'Reviews',ask:'Tell us how we did',rate:'Your rating',photo:'Add a photo',change:'Change photo',name:'Name',company:'Company, optional',text:'Your review',send:'Send review',sending:'Sending…',note:'By sending a review you allow us to show your name, photo and text on this site. It appears after a check.',done:'Thank you! Your review was sent and will appear after a check.',stars:'Choose a star rating',bad:'This photo could not be opened. Choose another one.',fail:'The review was not sent. Try again or',chat:'write to us on Telegram',hello:'Hello! My review of TARGET PRO.'},
    uz:{title:'Fikrlar',ask:'Ishimiz haqida fikr qoldiring',rate:'Bahoyingiz',photo:'Rasm qo‘shish',change:'Rasmni almashtirish',name:'Ism',company:'Kompaniya, ixtiyoriy',text:'Fikringiz',send:'Fikrni yuborish',sending:'Yuborilmoqda…',note:'Fikr yuborib, ism, rasm va matnni saytda ko‘rsatishga ruxsat berasiz. U tekshiruvdan keyin chiqadi.',done:'Rahmat! Fikringiz yuborildi va tekshiruvdan keyin saytda chiqadi.',stars:'Yulduzlar sonini tanlang',bad:'Bu rasm ochilmadi. Boshqasini tanlang.',fail:'Yuborilmadi. Qayta urinib ko‘ring yoki',chat:'Telegramda yozing',hello:'Assalomu alaykum! TARGET PRO haqida fikrim.'},
    cy:{title:'Фикрлар',ask:'Ишимиз ҳақида фикр қолдиринг',rate:'Баҳоингиз',photo:'Расм қўшиш',change:'Расмни алмаштириш',name:'Исм',company:'Компания, ихтиёрий',text:'Фикрингиз',send:'Фикрни юбориш',sending:'Юборилмоқда…',note:'Фикр юбориб, исм, расм ва матнни сайтда кўрсатишга рухсат берасиз. У текширувдан кейин чиқади.',done:'Раҳмат! Фикрингиз юборилди ва текширувдан кейин сайтда чиқади.',stars:'Юлдузлар сонини танланг',bad:'Бу расм очилмади. Бошқасини танланг.',fail:'Юборилмади. Қайта уриниб кўринг ёки',chat:'Telegramда ёзинг',hello:'Ассалому алайкум! TARGET PRO ҳақида фикрим.'},
  };
  // One slideshow for services and reviews: the middle card in focus, neighbours turned away.
  function slider(cards,label,words){
    const box=node('div','tp-slider'),stage=node('div','tp-stage'),bar=node('div','tp-controls'),count=node('span','tp-count');
    box.setAttribute('role','region');box.setAttribute('aria-roledescription','carousel');box.setAttribute('aria-label',label);
    let at=0,held=false,seen=false,from=null;
    const total=cards.length;
    cards.forEach((card,i)=>{card.classList.add('tp-slide');card.addEventListener('click',()=>{if(i!==at)go(i)});stage.append(card)});
    function go(next){
      at=(next+total)%total;
      cards.forEach((card,i)=>{
        let gap=i-at;if(gap>total/2)gap-=total;if(gap<-total/2)gap+=total;
        card.style.setProperty('--gap',Math.max(-3,Math.min(3,gap)));card.style.setProperty('--far',Math.min(3,Math.abs(gap)));
        card.toggleAttribute('data-now',!gap);card.toggleAttribute('data-off',Math.abs(gap)>2);card.inert=!!gap&&Math.abs(gap)>2;
        card.setAttribute('aria-hidden',gap?'true':'false');$$('a,button',card).forEach(a=>a.tabIndex=gap?-1:0);
      });
      count.textContent=(at+1)+' / '+total;
      bar.style.setProperty('--done',(at+1)/total);
    }
    const arrow=(text,name,step)=>{const b=node('button','metal disc',text);b.type='button';b.setAttribute('aria-label',name);b.addEventListener('click',()=>go(at+step));return b};
    bar.append(arrow('‹',words[0],-1),count,arrow('›',words[1],1));
    box.append(stage,bar);if(total<2)bar.hidden=true;
    box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')held=true});box.addEventListener('pointerleave',()=>held=false);
    stage.addEventListener('pointerdown',e=>from=e.clientX);
    stage.addEventListener('pointerup',e=>{if(from!==null&&Math.abs(e.clientX-from)>44)go(at+(e.clientX<from?1:-1));from=null});
    stage.addEventListener('pointercancel',()=>from=null);
    new IntersectionObserver(([e])=>seen=e.isIntersecting,{threshold:.35}).observe(box);
    const timer=setInterval(()=>{
      if(!box.isConnected){if(box.dataset.used)clearInterval(timer);return}
      box.dataset.used='1';
      if(seen&&!held&&moving()&&!document.hidden&&!box.contains(document.activeElement)&&!$('dialog[open]'))go(at+1);
    },4200);
    go(0);return box;
  }
  const language=()=>{const code=doc.lang.toLowerCase();return code.startsWith('ru')?'ru':code.startsWith('en')?'en':code.includes('cyrl')?'cy':'uz'};
  const showWords={ru:['Что мы сделаем для вас','Назад','Вперёд'],en:['What we can do for you','Previous','Next'],uz:['Siz uchun nima qilamiz','Orqaga','Oldinga'],cy:['Сиз учун нима қиламиз','Орқага','Олдинга']};
  const pictures=['gold-laptop','gold-megaphone','gold-growth-chart','gold-ai-chip','gold-cinema','gold-map-pin','gold-phone','gold-mail','gold-shop','gold-shield','gold-camera','gold-cap','gold-heart','gold-music','gold-star','gold-rocket','gold-smile','gold-palette','gold-printer','gold-monitor','gold-router'];
  // Shown after the built-in six: first the owner's own list, then the extra directions.
  const extraOrder=[12,13,14,15,16,17,18,19,20,6,7,8,9,10,11];
  const show=make('section','tp-show section shell');
  function fillShow(){
    const services=$('#services',page),lang=language();
    const titles=$$('.open-service strong',page).map(e=>e.textContent);
    if(!slides||!services||custom||!titles.length||!titles.every(t=>slides[lang].some(g=>g.title===t))){show.remove();show.dataset.from='';return}
    if(!show.isConnected)services.after(show);
    const signature=lang+titles.join('|');if(show.dataset.from===signature)return;show.dataset.from=signature;
    const groups=titles.map(t=>slides[lang].findIndex(g=>g.title===t)),cards=[];
    // Take one service from each direction in turn so neighbouring slides differ.
    for(let row=0;row<9;row++)groups.forEach(i=>{
      const item=slides[lang][i].items[row];if(!item)return;
      const card=node('article','');let image;
      if(art?.[i+'-'+row]){
        // Our own static drawings, see tools/slide_art.mjs.
        image=node('div','tp-art');image.innerHTML='<svg viewBox="0 0 240 180" aria-hidden="true">'+art[i+'-'+row]+'</svg>';
      }else{image=node('img','');image.src='./models/'+pictures[i]+'.webp';image.alt='';image.loading='lazy';image.draggable=false}
      card.append(image,node('small','',slides[lang][i].title),node('h3','',item[0]),node('p','',item[1]||''));const more=node('button','tp-more',moreWords[lang][0]);more.type='button';more.addEventListener('click',()=>openDetails(slides[lang][i].title,row));card.append(more);cards.push(card);
    });
    const [title,...arrows]=showWords[lang],heading=node('header','gilt-heading');heading.append(node('h2','',title));
    show.replaceChildren(heading,slider(cards,title,arrows));watch();
  }
  // Added directions: same cards and the same service window as the built-in six, shown only with the standard catalogue.
  const orderWords={ru:['Здравствуйте! Меня интересует','Заказать услугу','Закрыть'],en:['Hello! I’m interested in','Order this service','Close'],uz:['Salom! Meni quyidagi xizmat qiziqtiradi','Xizmatga buyurtma berish','Yopish'],cy:['Салом! Мени қуйидаги хизмат қизиқтиради','Хизматга буюртма бериш','Ёпиш']};
  const icon=(path,size,width=2)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path.split('|').map(d=>'<path d="'+d+'"/>').join('')+'</svg>';
  const upRight='M7 7h10v10|M7 17 17 7';
  let live;
  function fillCards(){
    const grid=$('.model-grid',page),lang=language();if(!grid||!slides)return;
    const own=$$('.tp-added',grid),titles=$$('.exhibit:not(.tp-added) .open-service strong',grid).map(e=>e.textContent);
    const fits=!custom&&titles.length===6&&titles.every((t,i)=>slides[lang].findIndex(g=>g.title===t)===i);
    if(!fits){own.forEach(e=>e.remove());return}
    const groups=extraOrder.map(i=>slides[lang][i]).filter(Boolean);
    if(own.length===groups.length){
      own.forEach((e,i)=>{const s=$('strong',e);if(s.textContent!==groups[i].title)s.textContent=groups[i].title});
      if(own[0].previousElementSibling?.matches(':not(.tp-added)')&&!own.at(-1).nextElementSibling)return;
      grid.append(...own);return;
    }
    own.forEach(e=>e.remove());
    grid.append(...groups.map((group,i)=>{
      const at=slides[lang].indexOf(group),name=pictures[at],card=node('div','exhibit tp-added'),space=node('div','exhibit-space'),slot=node('div','exhibit-canvas-slot'),image=node('img',''),button=node('button','open-service');
      image.src='./models/'+name+'.webp';image.alt='';image.loading='lazy';image.decoding='async';image.width=600;image.height=500;
      slot.setAttribute('aria-hidden','true');slot.append(image);space.append(slot);
      button.type='button';button.setAttribute('aria-haspopup','dialog');
      const number=node('span','',String(7+i).padStart(2,'0'));number.setAttribute('aria-hidden','true');
      button.append(number,node('strong','',group.title));button.insertAdjacentHTML('beforeend',icon(upRight,19));
      button.addEventListener('click',()=>openAdded(at,button));
      card.append(space,button);
      if(self.WebGL2RenderingContext)(live??=import('./premium-3d.js').catch(()=>null)).then(m=>m?.show(slot,name,moving));
      return card;
    }));
  }
  function openAdded(index,button){
    const lang=language(),group=slides[lang][index],[hello,order,shut]=orderWords[lang],chat=$('.primary-links>a',hero);
    const dialog=document.createElement('dialog'),body=node('div','dialog-body'),head=node('header',''),title=node('h2','',group.title),x=node('button','icon-button');
    const details=node('div','service-details'),list=document.createElement('ul');
    dialog.setAttribute('aria-labelledby','dialog-title');title.id='dialog-title';
    x.type='button';x.setAttribute('aria-label',shut);x.innerHTML=icon('M18 6 6 18|m6 6 12 12',22);
    head.append(title,x);
    group.items.forEach(([name,note],i)=>{
      const li=document.createElement('li'),text=document.createElement('div');li.style.setProperty('--row-delay',90+i*65+'ms');
      li.innerHTML=icon('M20 6 9 17l-5-5',17,3);text.append(node('strong','',name),node('p','',note));li.append(text);list.append(li);
    });
    details.append(node('p','',group.lead),list);body.append(head,details);
    if(chat){
      const link=node('a','metal bullion service-contact'),url=new URL(chat.href);url.searchParams.set('text',hello+' '+group.title);
      url.search=url.search.replace(/\+/g,'%20');
      link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';
      link.innerHTML=icon('m22 2-7 20-4-9-9-4Z|M22 2 11 13',17);link.append(order);link.insertAdjacentHTML('beforeend',icon(upRight,16));
      link.addEventListener('click',()=>fetch('/api/'+encodeURIComponent(client)+'/events',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"event":"request"}',keepalive:true}).catch(()=>{}));
      body.append(link);
    }
    dialog.append(body);
    const close=()=>dialog.close();
    x.addEventListener('click',close);dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
    dialog.addEventListener('close',()=>{dialog.remove();button.focus({preventScroll:true})});
    page.append(dialog);dialog.showModal();
  }
  const paints=document.createElement('div');paints.setAttribute('aria-hidden','true');
  paints.innerHTML='<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="tpG" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fff2bd"/><stop offset=".28" stop-color="#ffd046"/><stop offset=".62" stop-color="#eda51c"/><stop offset="1" stop-color="#b46d0c"/></linearGradient><linearGradient id="tpK" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#4a3820"/><stop offset=".4" stop-color="#1d150d"/><stop offset="1" stop-color="#0c0806"/></linearGradient></defs></svg>';
  page.append(paints);
  const json=path=>fetch(path).then(r=>r.ok?r.json():null).catch(()=>null);
  // Service window: every standard item opens into three moving pictures with a description.
  const moreWords={ru:['Подробнее','Свернуть'],en:['More details','Show less'],uz:['Batafsil','Yopish'],cy:['Батафсил','Ёпиш']};
  let extra,wanted=0;
  const loadExtra=()=>extra??=Promise.all([json('./details.json'),json('./detail-art.json'),json('./demos.json'),json('./demo-words.json')]);
  const demoWords={ru:['Как это может выглядеть','Пример: компания и цифры вымышлены','Пример результата'],en:['What it can look like','Example: the company and figures are invented','Example of the result'],uz:['Bu qanday ko‘rinishi mumkin','Namuna: kompaniya va raqamlar o‘ylab topilgan','Natija namunasi'],cy:['Бу қандай кўриниши мумкин','Намуна: компания ва рақамлар ўйлаб топилган','Натижа намунаси']};
  // A live preview replays from the start while its item is open.
  function preview(scene,words,lang,title){
    if(!$('#tp-pics',page)){const pics=document.createElement('div');pics.id='tp-pics';pics.setAttribute('aria-hidden','true');pics.innerHTML=scene.pics;page.append(pics)}
    const box=node('section','tp-demo'),head=node('header',''),stage=node('div','dm');
    head.append(node('strong','',demoWords[lang][0]),node('small','',demoWords[lang][1]));
    stage.setAttribute('role','img');stage.setAttribute('aria-label',demoWords[lang][2]+': '+title);
    // Our own static scenes from tools/demos.mjs; words are plain text from demo-words.json.
    const safe=text=>String(text).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
    stage.innerHTML=scene.html.replace(/\{\{(\w+)\}\}/g,(all,key)=>safe(words[lang][key]??''));
    const scroller=node('div','tp-demo-scroll');scroller.tabIndex=0;scroller.append(stage);box.append(head,scroller);
    const timer=setInterval(()=>{
      if(!box.isConnected){clearInterval(timer);return}
      if(box.offsetParent&&moving()&&!document.hidden)stage.getAnimations({subtree:true}).forEach(a=>{a.cancel();a.play()});
    },11500);
    return box;
  }
  async function enrich(dialog){
    const list=$('.service-details ul',dialog);
    if(!list||dialog.dataset.tpMore||custom||!slides)return;
    dialog.dataset.tpMore='on';
    const [texts,pictures,demos,words]=await loadExtra(),lang=language();
    if(!texts||!pictures||!dialog.isConnected)return;
    const title=$('#dialog-title',dialog)?.textContent,group=slides[lang].findIndex(g=>g.title===title);
    if(group<0)return;
    dialog.classList.add('tp-wide');
    const panels=[];
    [...list.children].forEach(li=>{
      const row=slides[lang][group].items.findIndex(i=>i[0]===$('strong',li)?.textContent),key=group+'-'+row;
      if(row<0||!texts[lang]?.[key])return;
      const host=$('div',li),button=node('button','tp-more'),panel=node('div','tp-panel');
      button.type='button';panel.id='tp-panel-'+key;button.setAttribute('aria-controls',panel.id);
      const toggle=(open,scroll)=>{
        if(open&&!panel.childElementCount&&demos?.scenes[key]&&words)panel.append(preview({pics:demos.pics,html:demos.scenes[key]},words,lang,$('strong',li).textContent));
        if(open&&!$('figure',panel))[art?.[key],...pictures[key]].forEach((scene,i)=>{
          const figure=node('figure',''),image=node('div','tp-art');
          image.innerHTML='<svg viewBox="0 0 240 180" aria-hidden="true">'+(scene||'')+'</svg>';
          figure.append(image,node('figcaption','',texts[lang][key][i]));panel.append(figure);
        });
        panel.hidden=!open;button.setAttribute('aria-expanded',open);button.textContent=moreWords[lang][open?1:0];li.toggleAttribute('data-open',open);
        if(open)panels.forEach(p=>p.panel!==panel&&p.toggle(false));
        if(scroll)requestAnimationFrame(()=>li.scrollIntoView({block:'start',behavior:moving()?'smooth':'instant'}));
      };
      button.addEventListener('click',()=>toggle(panel.hidden,panel.hidden));
      panels.push({panel,toggle,row});host.append(button,panel);
    });
    const first=panels.find(p=>p.row===wanted)??panels[0];
    first?.toggle(true,wanted>0);wanted=0;
  }
  new MutationObserver(()=>$$('dialog',page).forEach(enrich)).observe(page,{childList:true});
  function openDetails(title,row){
    const button=$$('.open-service',page).find(b=>$('strong',b)?.textContent===title);
    if(button){wanted=row;button.click()}
  }

  Promise.all([json('./slides.json'),json('./slide-art.json')]).then(data=>{[slides,art]=data;fillCards();fillRibbon();fillShow()});

  const reviews=make('section','tp-reviews section shell');reviews.id='reviews';
  let list=[];
  // GitHub Pages has no server: there a review opens in Telegram, ready to send. The flag comes from static-api.js.
  const still=!!self.tpStatic;
  if(still)for(const [lang,send,note,done] of [
    ['ru','Отправить в Telegram','Откроется Telegram с готовым текстом, останется нажать «Отправить». Отправляя отзыв, вы разрешаете показать на сайте имя и текст.','Telegram открыт. Нажмите там «Отправить». Если окно не открылось,'],
    ['en','Send via Telegram','Telegram opens with the text ready, just press Send. By sending a review you allow us to show your name and text on this site.','Telegram is open. Press Send there. If nothing opened,'],
    ['uz','Telegram orqali yuborish','Telegram tayyor matn bilan ochiladi, faqat yuborish tugmasini bosing. Fikr yuborib, ism va matnni saytda ko‘rsatishga ruxsat berasiz.','Telegram ochildi. U yerda yuborish tugmasini bosing. Oyna ochilmagan bo‘lsa,'],
    ['cy','Telegram орқали юбориш','Telegram тайёр матн билан очилади, фақат юбориш тугмасини босинг. Фикр юбориб, исм ва матнни сайтда кўрсатишга рухсат берасиз.','Telegram очилди. У ерда юбориш тугмасини босинг. Ойна очилмаган бўлса,'],
  ])Object.assign(phrases[lang],{send,note,fail:done});
  const draft={stars:0,name:'',company:'',text:'',photo:'',website:''};
  const api='/api/'+encodeURIComponent(client)+'/reviews';
  const node=(tag,name,text)=>{const e=make(tag,name);if(text)e.textContent=text;return e};
  const starline=n=>{const e=node('span','tp-stars','★'.repeat(n)+'☆'.repeat(5-n));e.setAttribute('role','img');e.setAttribute('aria-label',n+'/5');return e};
  function fillReviews(){
    const contacts=$('#contacts',page),chat=$('.primary-links>a',hero);
    if(!contacts||!chat)return;
    if(!reviews.isConnected)contacts.before(reviews);
    const lang=language();
    const signature=lang+chat.href+list.length;
    if(reviews.dataset.from===signature)return;
    reviews.dataset.from=signature;
    const t=phrases[lang];
    const heading=node('header','gilt-heading');heading.append(node('h2','',t.title));
    reviews.replaceChildren(heading);
    if(list.length){
      const card=r=>{
        const e=node('article','tp-review'),foot=node('footer','');
        const top=node('div','tp-who'),face=node(r.picture?'img':'span','tp-face',r.picture?'':(r.name||r.company).trim().slice(0,1).toUpperCase());
        if(r.picture){face.src=r.picture;face.alt='';face.loading='lazy'}
        top.append(face);if(r.stars)top.append(starline(r.stars));
        e.append(top,node('p','',r.text));
        let who=node('strong','',r.name||r.company);
        if(/^https:\/\//.test(r.link||'')){who=node('a','',r.name||r.company);who.href=r.link;who.target='_blank';who.rel='noopener noreferrer'}
        foot.append(who,node('small','',[r.name&&r.company,r.country].filter(Boolean).join(', ')));
        e.append(foot);return e;
      };
      reviews.append(slider(list.map(card),t.title,showWords[lang].slice(1)));
    }
    const ask=node('form','tp-ask');ask.noValidate=false;
    // Picture: cropped to a square and shrunk here, which also drops location data from the file.
    const pick=node('label','tp-photo'),frame=node('span','tp-frame'),file=document.createElement('input'),caption=node('span','');
    file.type='file';file.accept='image/*';file.className='sr-only';
    const showPhoto=()=>{frame.style.backgroundImage=draft.photo?'url('+draft.photo+')':'';frame.textContent=draft.photo?'':'+';caption.textContent=draft.photo?t.change:t.photo};
    file.addEventListener('change',async()=>{
      const source=file.files[0];if(!source)return;
      try{
        const image=await createImageBitmap(source),side=Math.min(image.width,image.height),canvas=document.createElement('canvas');
        canvas.width=canvas.height=360;
        const paper=canvas.getContext('2d');paper.fillStyle='#fff';paper.fillRect(0,0,360,360);
        paper.drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,360,360);image.close();
        draft.photo=canvas.toDataURL('image/jpeg',.86);say('');
      }catch{say(t.bad)}
      file.value='';showPhoto();
    });
    pick.append(file,frame,caption);showPhoto();
    const group=node('div','tp-rate');group.setAttribute('role','group');group.setAttribute('aria-label',t.rate);
    const buttons=[1,2,3,4,5].map(n=>{
      const b=node('button','','★');b.type='button';b.setAttribute('aria-label',n+'/5');
      b.addEventListener('click',()=>{draft.stars=n;paint();say('')});
      b.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')light(n)});return b;
    });
    const light=n=>buttons.forEach((b,i)=>b.toggleAttribute('data-lit',i<n));
    const paint=()=>{light(draft.stars);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i+1===draft.stars))};
    group.addEventListener('pointerleave',()=>light(draft.stars));group.append(...buttons);paint();
    const field=(key,label,max,required,tag='input')=>{
      const wrap=node('label','tp-field'),input=document.createElement(tag);
      input.value=draft[key];input.maxLength=max;input.required=required;input.name=key;
      if(key==='name')input.autocomplete='name';if(key==='company')input.autocomplete='organization';
      if(tag==='textarea'){input.rows=4;input.minLength=5}
      input.addEventListener('input',()=>draft[key]=input.value);
      wrap.append(node('span','',label),input);return wrap;
    };
    const trap=field('website','Website',100,false);trap.className='tp-trap';trap.setAttribute('aria-hidden','true');trap.lastChild.tabIndex=-1;trap.lastChild.autocomplete='off';
    const status=node('p','tp-status');status.setAttribute('role','status');
    function say(text,failed){
      status.replaceChildren(text);
      if(!failed)return;
      const link=node('a','',t.chat),url=new URL(chat.href);
      url.searchParams.set('text',[t.hello,'★'.repeat(draft.stars),draft.name+(draft.company?', '+draft.company:''),draft.text].join('\n'));
      url.search=url.search.replace(/\+/g,'%20');
      link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';status.append(' ',link);
    }
    const send=node('button','metal bullion',t.send);send.type='submit';
    ask.addEventListener('submit',async event=>{
      event.preventDefault();
      if(!draft.stars){say(t.stars);buttons[0].focus();return}
      if(still){if(!draft.website){say(t.fail,true);window.open($('a',status).href,'_blank','noopener')}return}
      send.disabled=true;send.textContent=t.sending;say('');
      try{
        const answer=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(draft)});
        if(answer.status!==201&&answer.status!==204)throw Error();
        Object.assign(draft,{stars:0,name:'',company:'',text:'',photo:''});
        $$('input:not([type=file]),textarea',ask).forEach(e=>e.value='');paint();showPhoto();say(t.done);
      }catch{say(t.fail,true)}
      send.disabled=false;send.textContent=t.send;
    });
    const head=node('div','tp-top');head.append(...still?[group]:[pick,group]);
    const pair=node('div','tp-pair');pair.append(field('name',t.name,60,true),field('company',t.company,80,false));
    ask.append(node('h3','',t.ask),head,pair,field('text',t.text,800,true,'textarea'),trap,send,status,node('p','tp-note',t.note));
    reviews.append(ask);watch();
  }
  const load=path=>fetch(path).then(r=>r.ok?r.json():[]).then(data=>Array.isArray(data)?data:[]).catch(()=>[]);
  Promise.all([load(api),client==='target-pro'?load('./reviews.json'):[]]).then(([sent,own])=>{
    list=[...sent.map(r=>({...r,picture:r.photo?api+'/'+r.id+'/photo':''})),...own]
      .filter(r=>r&&typeof r.text==='string'&&r.text.trim()&&(r.company||r.name))
      .map(r=>({...r,stars:Math.max(0,Math.min(5,Math.round(Number(r.stars)||0)))}));
    fillReviews();
  });
  new MutationObserver(fillReviews).observe(doc,{attributes:true,attributeFilter:['lang']});
  new MutationObserver(()=>{fillCards();fillShow();fillReach();fillVisits()}).observe(doc,{attributes:true,attributeFilter:['lang']});

  // City labels follow the turning globe and show the real local time.
  const worldWords={ru:['ждём ваш заказ','Принимаем заказы онлайн из любой страны','Заказывали: ','Услуга: ','В процессе: '],en:['waiting for your order','We take orders online from any country','Ordered: ','Service: ','In progress: '],uz:['buyurtmangizni kutamiz','Istalgan davlatdan onlayn buyurtma qabul qilamiz','Buyurtma: ','Xizmat: ','Jarayonda: '],cy:['буюртмангизни кутамиз','Исталган давлатдан онлайн буюртма қабул қиламиз','Буюртма: ','Хизмат: ','Жараёнда: ']};
  const labels=[-1,1].map(side=>{const e=make('div','tp-city');e.dataset.side=side<0?'left':'right';e.setAttribute('aria-hidden','true');e.append(document.createElement('b'),document.createElement('small'));hero.append(e);return {e,side,place:0,since:0}});
  const reach=make('p','tp-reach');
  function fillReach(){
    const links=$('.primary-links',hero);if(!links)return;
    if(!reach.isConnected)links.after(reach);
    const text=worldWords[language()][1];if(reach.textContent!==text)reach.textContent=text;
  }
  let shownFrame=0;
  // Until there are real orders, labels name one of the services.
  // Real orders entered by the owner on the reviews page: which directions were ordered from which city.
  const ordered=new Map;
  fetch('/api/'+encodeURIComponent(client)+'/orders').then(r=>r.ok?r.json():[]).then(rows=>rows.forEach(({city,service,active})=>{
    const local=places.findIndex(p=>p[4]&&p[3].en===city),i=local>0?local:places.findIndex(p=>p[3].en===city);
    if(i>0&&!ordered.get(i)?.some(o=>o.service===service&&o.active===active))ordered.set(i,[...(ordered.get(i)||[]),{service,active}]);
  })).catch(()=>{});
  onGlobe=(canvas,spots)=>{
    const now=performance.now();if(now-shownFrame<30)return;shownFrame=now;
    const planet=$('.planet',hero);if(!planet||!canvas.isConnected)return;
    const lang=language(),gone=scrollY>hero.offsetHeight*.16;
    labels.forEach((label,n)=>{
      const good=(i,edge)=>i&&spots[i].facing>edge&&spots[i].side*label.side>.42&&labels[1-n].place!==i;
      if(label.place&&(!good(label.place,.02)||(moving()&&now-label.since>5200))){label.last=label.place;label.place=0;label.since=now}
      if(!label.place&&(now-label.since>650||!label.since)){
        let options=spots.map((_,i)=>i).filter(i=>good(i,.16)&&i);
        const real=options.filter(i=>ordered.has(i));if(real.length)options=real;
        // Cities of Uzbekistan sit close together, so they take turns with the rest of the world.
        else{const home=i=>/Samarkand|Tashkent/.test(places[i][2]),want=label.home=!label.home,part=options.filter(i=>home(i)===want);if(part.length)options=part}
        if(options.length>1)options=options.filter(i=>i!==label.last);
        if(options.length){label.place=options[Math.floor(Math.random()*options.length)];label.since=now;label.turn=(label.turn??-1)+1}
      }
      label.e.toggleAttribute('data-on',!!label.place&&!gone);
      if(!label.place)return;
      const place=places[label.place],p=spots[label.place];
      const text=innerWidth<=660&&(ordered.has(label.place)||!ordered.size)?place[3][lang]:place[3][lang]+' '+new Intl.DateTimeFormat('ru',{hour:'2-digit',minute:'2-digit',timeZone:place[2]}).format();
      if(label.e.firstChild.textContent!==text)label.e.firstChild.textContent=text;
      const list=slides&&ordered.get(label.place),order=list?.[label.turn%list.length],name=order&&slides[lang][order.service]?.title;
      const line=name?worldWords[lang][order.active?4:2]+name:!ordered.size&&slides?worldWords[lang][3]+slides[lang][(label.place*5+label.turn)%slides[lang].length].title:'';
      if(label.e.lastChild.textContent!==line){
        const cut=line.indexOf(': ')+1,first=document.createElement('i');first.textContent=line.slice(0,cut);
        label.e.lastChild.replaceChildren(...cut?[first,line.slice(cut)]:[line]);
      }
      label.e.toggleAttribute('data-order',!!line);label.e.toggleAttribute('data-active',!!order?.active);
      // The text starts outside the globe, the thin line grows to reach it.
      const phone=innerWidth<=660,middle=planet.offsetLeft+planet.offsetWidth/2,at=planet.offsetLeft+p.x*planet.offsetWidth,room=(label.side>0?innerWidth-at:at)-(phone?104:200);
      label.e.style.setProperty('--tp-gap',Math.max(phone?14:46,Math.min(room,planet.offsetHeight*(phone?.45:.52)-Math.abs(at-middle)))+'px');
      label.e.style.transform='translate('+(planet.offsetLeft+p.x*planet.offsetWidth).toFixed(1)+'px,'+(planet.offsetTop+p.y*planet.offsetHeight).toFixed(1)+'px)';
    });
  };

  // Scroll reactions, one frame at a time.
  let queued=false;
  function react(){
    queued=false;
    const y=scrollY,max=Math.max(1,doc.scrollHeight-innerHeight),out=Math.min(1,y/Math.max(1,hero.offsetHeight*.85));
    line.style.transform='scaleX('+Math.min(1,y/max)+')';
    if(moving()){hero.style.setProperty('--tp-out',out.toFixed(3));svg.style.setProperty('--tp-spin',(out*46).toFixed(1)+'deg')}
    else{hero.style.removeProperty('--tp-out');svg.style.removeProperty('--tp-spin')}
    const contacts=$('#reviews',page)||$('#contacts',page);
    const near=contacts&&contacts.getBoundingClientRect().top<innerHeight*.72;
    dock.toggleAttribute('data-open',hero.getBoundingClientRect().bottom<innerHeight*.45&&!near);
  }
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(react)}};
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);

  // Headings unveil and cards get one light sweep when first seen.
  const seen=new IntersectionObserver(entries=>entries.forEach(({target:e,isIntersecting})=>{
    if(!isIntersecting)return;
    seen.unobserve(e);
    if(e.matches('.exhibit')){
      const delay=[...e.parentElement.children].indexOf(e)%3*170+120;
      setTimeout(()=>e.setAttribute('data-tp-sweep',''),delay);
      setTimeout(()=>e.removeAttribute('data-tp-sweep'),delay+2000);
    }else{e.removeAttribute('data-tp-wait');e.setAttribute('data-tp-seen','')}
  }),{threshold:.3});
  const near=new IntersectionObserver(entries=>entries.forEach(({target:e,isIntersecting})=>e.toggleAttribute('data-tp-near',isIntersecting)));
  const known=new WeakSet;
  function watch(){
    if(moving())$$('.gilt-heading,.exhibit',main).forEach(e=>{
      if(known.has(e))return;known.add(e);
      if(e.matches('.gilt-heading')){
        if(e.getBoundingClientRect().top<innerHeight)return;
        e.setAttribute('data-tp-wait','');
      }
      seen.observe(e);
    });
    else $$('[data-tp-wait]',main).forEach(e=>e.removeAttribute('data-tp-wait'));
    $$('.contact-layout',main).forEach(e=>{if(!known.has(e)){known.add(e);near.observe(e)}});
  }

  // One light source shared by the whole grid: borders near the pointer glow.
  let pointer,lit=false;
  page.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse'||!moving())return;
    const first=!pointer;pointer=event;
    if(first)requestAnimationFrame(()=>{
      const {clientX:x,clientY:y}=pointer;pointer=null;
      const grid=$('.model-grid',main);if(!grid)return;
      const area=grid.getBoundingClientRect(),inside=x>area.left-140&&x<area.right+140&&y>area.top-140&&y<area.bottom+140;
      if(!inside&&!lit)return;lit=inside;
      $$('.exhibit',grid).forEach(card=>{
        const r=card.getBoundingClientRect();
        card.style.setProperty('--tp-lit',inside?1:0);
        card.style.setProperty('--tp-x',x-r.left+'px');card.style.setProperty('--tp-y',y-r.top+'px');
      });
    });
  },{passive:true});

  // Social names ignore case, so they are shown and linked in small letters. Invite links and channel ids stay as they are.
  function smallNames(){
    $$('a[href]',page).forEach(a=>{
      const link=a.getAttribute('href'),small=link.replace(/^https:\/\/(?:www\.|m\.)?(?:t\.me|instagram\.com|facebook\.com|tiktok\.com|youtube\.com)\/@?[a-z][\w.-]*(?=\/?(?:[?#]|$))/i,m=>/youtube\.com\/[^@]/i.test(m)?m:m.toLowerCase());
      if(small!==link)a.setAttribute('href',small);
    });
  }
  // Real numbers at the bottom: how many people opened the site and how many followed a link from it. One browser counts once.
  const visitWords={ru:['Посмотрели сайт','Перешли по ссылкам'],en:['Viewed the site','Followed a link'],uz:['Saytni ko‘rganlar','Havolaga o‘tganlar'],cy:['Сайтни кўрганлар','Ҳаволага ўтганлар']};
  const visits=make('dl','tp-visits'),base='/api/'+encodeURIComponent(client),shownTotals={people:0,links:0};
  let totals=null;
  function fillVisits(){
    const end=$('.site-end',page);if(!end||!totals)return;
    if(!visits.isConnected)end.before(visits);
    const lang=language(),from=lang+totals.people+'/'+totals.links;
    if(visits.dataset.from===from)return;
    visits.dataset.from=from;
    visits.replaceChildren(...['people','links'].map((key,i)=>{
      const box=make('div',''),name=make('dt',''),value=make('dd','');
      name.textContent=visitWords[lang][i];const to=totals[key],start=shownTotals[key],show=n=>{value.textContent=n.toLocaleString('ru-RU')};
      shownTotals[key]=to;show(to);
      if(to>start&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const began=performance.now();
        requestAnimationFrame(function step(now){const p=Math.min(1,Math.max(0,(now-began)/1200));show(Math.round(start+(to-start)*(1-(1-p)**3)));if(p<1&&value.isConnected)requestAnimationFrame(step)});
      }
      box.append(name,value);return box;
    }));
  }
  const countTotals=()=>fetch(base+'/totals').then(r=>r.ok?r.json():null).then(data=>{
    if(Number.isInteger(data?.people)&&Number.isInteger(data?.links)&&data.people>0){totals=data;fillVisits()}
  }).catch(()=>{});
  const once=event=>{
    const key='tp-'+event+':'+client;
    try{if(localStorage.getItem(key))return Promise.resolve();localStorage.setItem(key,'1')}catch{}
    return fetch(base+'/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event}),keepalive:true}).catch(()=>{});
  };
  if(parent===window)once('visitor').then(countTotals);
  const followed=event=>{
    const link=event.target.closest?.('a[href]');
    if(link&&(link.protocol==='tel:'||/^https?:$/.test(link.protocol)&&link.host!==location.host))once('visitor-link').then(countTotals);
  };
  page.addEventListener('click',followed,true);page.addEventListener('auxclick',event=>{if(event.button===1)followed(event)},true);
  const refresh=()=>{smallNames();fillVisits();fillReach();fillDock();fillCards();fillRibbon();fillShow();fillReviews();watch();queue()};
  let timer;
  new MutationObserver(records=>{
    if(records.every(r=>ribbon.contains(r.target)||dock.contains(r.target)||reviews.contains(r.target)||show.contains(r.target)||reach.contains(r.target)||visits.contains(r.target)||labels.some(l=>l.e.contains(r.target))))return;
    clearTimeout(timer);timer=setTimeout(refresh,60);
  }).observe(main,{childList:true,subtree:true,characterData:true});
  new MutationObserver(()=>{refresh();live?.then(m=>m?.wake())}).observe(page,{attributes:true,attributeFilter:['data-motion']});
  refresh();
}

// React must own the page before anything is added to it.
let tries=0;
(function wait(){
  const page=$('.page.luxury');
  if(page&&Object.keys(page).some(k=>k.startsWith('__reactFiber')))return requestAnimationFrame(()=>start(page));
  if(++tries<600)setTimeout(wait,25);
})();
})();
