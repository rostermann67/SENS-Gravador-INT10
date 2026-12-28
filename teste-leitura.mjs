import {SensImprov} from './sens-improv.js';
import assert from 'node:assert/strict';
for(const n of [100,252,253,254,255]){
 const client=new SensImprov(null);
 const texto='project=Teste;location=Laboratorio;role=NORMAL;url=LOCAL;'.padEnd(n,'a');
 const f=[...Buffer.from('IMPROV'),1,4,(n+3)&255,32,(n+1)&255,n,...Buffer.from(texto)];
 f.push(client.checksum(f));
 const bad=f.slice();bad[bad.length-1]^=1;
 const bytes=[10,...bad,10,...f,10];let got;
 client.running=true;client.pending={command:32,resolve:x=>got=x};
 client.reader={read:async()=>bytes.length?{value:bytes.splice(0,7)}:{done:true}};
 await client.readLoop();assert.deepEqual(got,[texto]);
}
