import {test} from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {spawn} from 'node:child_process';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {hashCode} from './codes.mjs';

test('queued inference requests cannot spend the same final monthly allowance',async()=>{
  const dir=await mkdtemp(path.join(tmpdir(),'mindveto-limit-'));
  const code='SYNTHETIC-TEST-CODE';
  await writeFile(path.join(dir,'codes.json'),JSON.stringify({[hashCode(code)]:{plan:'free',month:new Date().toISOString().slice(0,7),used:0}}));
  let calls=0;
  const model=http.createServer(async(req,res)=>{
    calls++;
    let body='';for await(const c of req)body+=c;
    assert.equal(JSON.parse(body).options.num_predict,768);
    // Keep the first call pending long enough for the second to enter the queue.
    await new Promise(r=>setTimeout(r,150));
    res.setHeader('Content-Type','application/json');
    res.end(JSON.stringify({message:{content:JSON.stringify({questions:[1,2,3,4,5].map(n=>({q:'Why did you choose this example '+n+'?',about:'sample text'}))})}}));
  });
  await new Promise(r=>model.listen(0,'127.0.0.1',r));
  const portServer=http.createServer();await new Promise(r=>portServer.listen(0,'127.0.0.1',r));
  const port=portServer.address().port;await new Promise(r=>portServer.close(r));
  const child=spawn(process.execPath,[new URL('./server.mjs',import.meta.url).pathname],{env:{...process.env,PORT:String(port),DATA_DIR:dir,FREE_LIMIT:'1',MIN_CHARS:'10',OLLAMA_URL:'http://127.0.0.1:'+model.address().port},stdio:['ignore','pipe','pipe']});
  try{
    await new Promise((resolve,reject)=>{child.stdout.once('data',resolve);child.once('exit',reject);setTimeout(()=>reject(Error('Server did not start')),5000).unref();});
    const request=()=>fetch('http://127.0.0.1:'+port+'/v1/questions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,text:'My sample text has enough detail for questions.',lang:'en'})});
    const results=await Promise.all([request(),request()]);
    assert.deepEqual(results.map(r=>r.status).sort(),[200,402]);assert.equal(calls,1);
  }finally{child.kill();await new Promise(r=>model.close(r));await rm(dir,{recursive:true,force:true});}
});
