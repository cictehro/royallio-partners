const INTERESTS=['Get discovered and chosen','Turn interest into customers','Keep growth moving','Not sure yet'];
const TIMES=['','As soon as possible','Within 3 months','Within 6 months','Just exploring'];
const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits=new Map();
export async function handleContact({body,ip,origin,host,env,fetchImpl=fetch}){
if(origin){try{if(new URL(origin).host!==host)return{status:403,json:{ok:false,error:'forbidden'}}}catch{return{status:403,json:{ok:false,error:'forbidden'}}}}
const b=body&&typeof body==='object'?body:{};
const s=k=>String(b[k]??'').trim();
if(s('website_url'))return{status:200,json:{ok:true}};
const age=Date.now()-Number(b.ts);
if(!(age>=3000&&age<86400000))return{status:400,json:{ok:false,error:'spam'}};
const interests=Array.isArray(b.interests)?b.interests.map(x=>String(x)):[];
const errors={};
if(s('name').length<2||s('name').length>100)errors.name='Enter your name.';
if(!EMAIL.test(s('email'))||s('email').length>200)errors.email='Enter a valid email address.';
if(s('business').length<2||s('business').length>200)errors.business='Tell us who you are and the business you represent.';
if(s('site').length>200)errors.site='Keep this under 200 characters.';
if(s('goal').length<10)errors.goal='Tell us a little more, at least 10 characters.';
if(s('goal').length>4000)errors.goal='Keep this under 4,000 characters.';
if(s('blocker').length>4000)errors.blocker='Keep this under 4,000 characters.';
if(s('tried').length>4000)errors.tried='Keep this under 4,000 characters.';
if(!TIMES.includes(s('timeframe')))errors.timeframe='Choose an option.';
if(interests.length>4||interests.some(x=>!INTERESTS.includes(x)))errors.interests='Choose from the options shown.';
if(s('consent')!=='yes')errors.consent='Please confirm to continue.';
if(Object.keys(errors).length)return{status:422,json:{ok:false,errors}};
const now=Date.now();
const recent=(hits.get(ip)||[]).filter(t=>now-t<3600000);
if(recent.length>=5)return{status:429,json:{ok:false,error:'rate_limited'}};
recent.push(now);hits.set(ip,recent);
if(!env.RESEND_API_KEY||!env.CONTACT_TO||!env.CONTACT_FROM)return{status:503,json:{ok:false,error:'not_configured'}};
const subject=`New enquiry from ${s('name').replace(/[\r\n]+/g,' ')} (${s('business').replace(/[\r\n]+/g,' ').slice(0,60)})`;
const text=[`Name: ${s('name')}`,`Email: ${s('email')}`,`Business: ${s('business')}`,`Website or main digital presence: ${s('site')||'-'}`,`Timeframe: ${s('timeframe')||'-'}`,`Areas of interest: ${interests.join(', ')||'-'}`,'','What they want to achieve:',s('goal'),'','What is preventing that progress:',s('blocker')||'-','','What they have already tried:',s('tried')||'-'].join('\n');
try{
const r=await fetchImpl(env.MAIL_API_URL||'https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:env.CONTACT_FROM,to:[env.CONTACT_TO],reply_to:s('email'),subject,text})});
if(!r.ok)return{status:502,json:{ok:false,error:'delivery_failed'}};
return{status:200,json:{ok:true}};
}catch{return{status:502,json:{ok:false,error:'delivery_failed'}}}
}
