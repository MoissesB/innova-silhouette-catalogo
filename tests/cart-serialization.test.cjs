const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const file='assets/index-CyP19hpz-cart20261209-globalmin20261209.js';const js=fs.readFileSync(file,'utf8');const start=js.indexOf('function hl(o,a){'),end=js.indexOf('const Oa=',start);const fn=js.slice(start,end);
const posted=[];const receiver={postMessage(payload){posted.push(structuredClone(payload))}};
const context={window:{parent:receiver,location:{href:'https://example.test/'}},je:'https://innova-boutique.com',ve:x=>x,gl:()=>({dataset:{ready:'true'},contentWindow:receiver})};
vm.runInNewContext(fn+'this.send=hl',context);
const client=new Proxy({name:'Élodie García',company:'QA'},{get:Reflect.get});
assert.throws(()=>structuredClone(client),{name:'DataCloneError'});
context.send([{sku:'L024-l024-3580',quantity:1,productId:'L024'}],client);
assert.equal(posted.length,2);assert.equal(posted[0].client.name,'Élodie García');assert.equal(posted[0].items[0].key,'silhouette:L024-l024-3580');console.log('PASS reactive client serialization to parent and bridge');
