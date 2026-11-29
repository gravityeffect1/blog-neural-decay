const ORIGIN = 'https://gravityeffect1.github.io';
const HOST = 'gravityeffect1.github.io';
const postPattern = /^[a-z0-9][a-z0-9-]{0,119}$/;
function json(data, status=200) {
  return new Response(JSON.stringify(data), {status, headers: {
    'Content-Type':'application/json; charset=utf-8',
    'Access-Control-Allow-Origin':ORIGIN,
    'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers':'Content-Type',
    'Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff'
  }});
}
async function limitedJson(request) {
  const reader = request.body?.getReader();
  if (!reader) throw Error('Missing body');
  const chunks=[]; let bytes=0;
  while(true) {
    const {done,value}=await reader.read();
    if(done) break;
    bytes+=value.byteLength;
    if(bytes>12000){await reader.cancel(); throw Error('Too large');}
    chunks.push(value);
  }
  const joined=new Uint8Array(bytes); let offset=0;
  for(const chunk of chunks){joined.set(chunk,offset);offset+=chunk.length;}
  return JSON.parse(new TextDecoder().decode(joined));
}
export default {
  async fetch(request, env) {
    const url=new URL(request.url);
    if(url.pathname!='/comments') return json({error:'Not found'},404);
    const origin=request.headers.get('Origin');
    if(origin && origin!==ORIGIN) return json({error:'Origin not allowed'},403);
    if(request.method==='OPTIONS') return new Response(null,{status:204,headers:{
      'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'
    }});
    try {
      if(request.method==='GET'){
        const post=url.searchParams.get('post')||'';
        if(!postPattern.test(post)) return json({error:'Invalid post'},400);
        const {results}=await env.DB.prepare(
          'SELECT id,author,body,created_at FROM comments WHERE post_id=? AND approved=1 ORDER BY created_at DESC LIMIT 100'
        ).bind(post).all();
        return json({comments:results});
      }
      if(request.method!=='POST') return json({error:'Method not allowed'},405);
      if(origin!==ORIGIN) return json({error:'Origin not allowed'},403);
      if(!(request.headers.get('Content-Type')||'').startsWith('application/json')) return json({error:'JSON required'},415);
      let input;
      try{input=await limitedJson(request);}catch{return json({error:'Invalid request'},400);}
      if(!input || typeof input!=='object') return json({error:'Invalid request'},400);
      const post=typeof input.post==='string'?input.post:'';
      const author=typeof input.author==='string'?input.author.trim():'';
      const body=typeof input.body==='string'?input.body.trim():'';
      const token=typeof input.token==='string'?input.token:'';
      if(!postPattern.test(post)||author.length<1||author.length>60||body.length<1||body.length>2000||token.length<1||token.length>2048)
        return json({error:'Check the name, comment and verification.'},400);
      if(!env.TURNSTILE_SECRET) return json({error:'Comments are not configured'},503);
      const params=new URLSearchParams({secret:env.TURNSTILE_SECRET,response:token});
      const verification=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:params});
      const verified=await verification.json();
      if(!verified.success||verified.hostname!==HOST||verified.action!=='comment')
        return json({error:'Verification failed. Please try again.'},400);
      await env.DB.prepare('INSERT INTO comments(id,post_id,author,body) VALUES(?,?,?,?)')
        .bind(crypto.randomUUID(),post,author,body).run();
      return json({status:'pending'},201);
    } catch {
      return json({error:'Comments temporarily unavailable. Please try again.'},503);
    }
  }
};
