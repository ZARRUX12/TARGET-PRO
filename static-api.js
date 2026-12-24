/* GitHub Pages serves files only. This answers the few server requests of the site from those files. */
(()=>{
  self.tpStatic=true;
  const base=document.currentScript.src.replace(/static-api\.js.*$/,''),real=self.fetch.bind(self);
  const reply=(body,status)=>new Response(body,{status,headers:{'Content-Type':'application/json'}});
  // Visitors are counted by a free public counter: it gets no names, only "plus one". Tests on the own computer are not counted.
  const counter='https://abacus.jasoncameron.dev/',place='target-pro-zarrux/',keys={visitor:'people','visitor-link':'links'};
  const home=/^(localhost|127\.|\[::1\]|192\.168\.|10\.)/.test(location.hostname);
  const number=async key=>{const r=await real(counter+'get/'+place+key);if(r.status===404)return 0;if(!r.ok)throw Error(r.status);return (await r.json()).value};
  self.fetch=async(input,options)=>{
    const address=typeof input==='string'?input:input?.url??String(input),call=/^\/api\/[a-z0-9-]{1,64}\/([a-z]+)/.exec(address);
    if(!call)return real(input,options);
    if((options?.method??'GET').toUpperCase()!=='GET'){
      if(call[1]!=='events')return reply('{}',501);
      let key;try{key=keys[JSON.parse(options.body).event]}catch{}
      if(key&&!home)await real(counter+'hit/'+place+key,{keepalive:true}).catch(()=>{});
      return new Response(null,{status:204});
    }
    if(call[1]==='orders')return real(base+'orders.json');
    if(call[1]==='totals')try{const [people,links]=await Promise.all([number('people'),number('links')]);return reply(JSON.stringify({people,links}),200)}catch{return reply('null',200)}
    return reply(call[1]==='profile'?'null':'[]',200);
  };
})();
