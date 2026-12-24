/* GitHub Pages serves files only. This answers the few server requests of the site from those files. */
(()=>{
  self.tpStatic=true;
  const base=document.currentScript.src.replace(/static-api\.js.*$/,''),real=self.fetch.bind(self);
  const reply=(body,status)=>new Response(body,{status,headers:{'Content-Type':'application/json'}});
  self.fetch=async(input,options)=>{
    const address=typeof input==='string'?input:input?.url??String(input),call=/^\/api\/[a-z0-9-]{1,64}\/([a-z]+)/.exec(address);
    if(!call)return real(input,options);
    if((options?.method??'GET').toUpperCase()!=='GET')return call[1]==='events'?new Response(null,{status:204}):reply('{}',501);
    if(call[1]==='orders')return real(base+'orders.json');
    return reply(call[1]==='profile'?'null':'[]',200);
  };
})();
