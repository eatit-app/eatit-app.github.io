// Charge le script de index.html dans un faux navigateur, sans dépendance.
const fs=require("fs"),vm=require("vm"),path=require("path");
module.exports=function(saved,file,session){
  const html=fs.readFileSync(file||path.join(__dirname,"..","index.html"),"utf8");
  const code=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join("\n");
  const store=Object.assign({},saved?{rf3:JSON.stringify(saved)}:{}),els={},ses=session||{};
  const el=id=>els[id]=els[id]||{id,style:{},innerHTML:"",value:"",textContent:"",classList:{add(){},remove(){}},setAttribute(){},focus(){},querySelectorAll:()=>[]};
  const ctx={console,Math,Date,JSON,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},scrollTo(){},navigator:{},
    atob:s=>Buffer.from(s,"base64").toString("latin1"),btoa:s=>Buffer.from(s,"latin1").toString("base64"),
    localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
    sessionStorage:{getItem:k=>k in ses?ses[k]:null,setItem:(k,v)=>{ses[k]=String(v)},removeItem:k=>{delete ses[k]}},ses,
    location:{search:"",pathname:"/",protocol:"file:",reload(){ctx.reloaded=1}},history:{replaceState(){}},
    document:{getElementById:el,addEventListener(){},querySelectorAll:()=>[],createElement:()=>el("x"),head:{appendChild(){}},body:{appendChild(){}},activeElement:null},addEventListener(){},store,els};
  ctx.window=ctx;vm.createContext(ctx);vm.runInContext(code,ctx);
  ctx.run=s=>vm.runInContext(s,ctx);return ctx};
