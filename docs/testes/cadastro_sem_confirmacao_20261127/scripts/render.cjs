const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const out=path.join(__dirname,'outputs/Cadastro-Sem-Confirmacao-2026-11-27');fs.mkdirSync(out,{recursive:true});
const api='https://campusfacil-tcc-api.onrender.com/api',trace=[];
async function request(method,route,data,token){const start=performance.now();const r=await fetch(api+route,{method,headers:{...(data?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(65000)});const text=await r.text();const body=text?JSON.parse(text):null;trace.push({method,route,status:r.status,durationMs:Math.round(performance.now()-start)});return{status:r.status,data:body};}
(async()=>{const suffix=crypto.randomBytes(6).toString('hex'),password=crypto.randomBytes(24).toString('base64url'),email='validacao.tecnica.'+suffix+'@aluno.ifce.edu.br',name='Validação técnica (perfil fictício)';let accountCreated=false,token;
try{for(const domain of ['gmail.com','ifce.edu.br','aluno.ifce.edu.br.exemplo.com']){const r=await request('POST','/users',{name,email:'validacao.'+suffix+'@'+domain,password});assert.equal(r.status,400);}
const signup=await request('POST','/users',{name,email,password});assert.equal(signup.status,201);accountCreated=true;assert.equal(signup.data.requiresEmailVerification,false);
const session=await request('POST','/sessions',{email,password});assert.equal(session.status,200);assert.ok(session.data.token);token=session.data.token;
const me=await request('GET','/me',undefined,token);assert.equal(me.status,200);assert.equal(me.data.email,email);
assert.equal((await request('GET','/dashboard/stats',undefined,token)).status,200);
assert.equal((await request('GET','/notifications/user',undefined,token)).status,200);
assert.equal((await request('POST','/sessions',{email,password:password+'incorreta'})).status,400);
assert.equal((await request('POST','/users',{name,email,password})).status,409);
assert.equal((await request('POST','/sessions/logout',undefined,token)).status,204);
assert.equal((await request('GET','/me',undefined,token)).status,401);token=undefined;
const result={testedAt:new Date().toISOString(),status:'APROVADO',environment:'Render real',account:{name,email,created:true,purpose:'Única conta técnica fictícia para validar a solicitação; nenhuma mensagem de e-mail enviada.'},requiresEmailVerification:false,trace};fs.writeFileSync(out+'/render-resultados.json',JSON.stringify(result,null,2));console.log(JSON.stringify({status:result.status,requests:trace.length,accountCreated,checks:'Cadastro 201; login e perfil 200; painel e notificações 200; senha incorreta e outros domínios rejeitados; duplicidade 409; logout e revogação verificados.'}));
}catch(e){fs.writeFileSync(out+'/render-resultados.json',JSON.stringify({testedAt:new Date().toISOString(),status:'REPROVADO',accountCreated,error:e.message,trace},null,2));throw e;}finally{if(token)await request('POST','/sessions/logout',undefined,token).catch(()=>{});}})().catch(e=>{console.error(e.message);process.exitCode=1;});

