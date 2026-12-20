const SERVICES=['Growth & Marketing','Digital Experiences','Technology & Automation','Free audit','Not sure yet'];
const BUDGETS=['','Under $2,000','$2,000 to $5,000','$5,000 to $15,000','$15,000 or more'];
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
const errors={};
if(s('name').length<2||s('name').length>100)errors.name='Enter your name.';
if(!EMAIL.test(s('email'))||s('email').length>200)errors.email='Enter a valid email address.';
if(s('company').length>200)errors.company='Keep this under 200 characters.';
if(!SERVICES.includes(s('service')))errors.service='Choose a service.';
if(s('message').length<10)errors.message='Tell us a little more, at least 10 characters.';
if(s('message').length>4000)errors.message='Keep this under 4,000 characters.';
if(!BUDGETS.includes(s('budget')))errors.budget='Choose an option.';
if(!TIMES.includes(s('timeframe')))errors.timeframe='Choose an option.';
if(s('consent')!=='yes')errors.consent='Please confirm to continue.';
if(Object.keys(errors).length)return{status:422,json:{ok:false,errors}};
const now=Date.now();
const recent=(hits.get(ip)||[]).filter(t=>now-t<3600000);
if(recent.length>=5)return{status:429,json:{ok:false,error:'rate_limited'}};
recent.push(now);hits.set(ip,recent);
if(!env.RESEND_API_KEY||!env.CONTACT_TO||!env.CONTACT_FROM)return{status:503,json:{ok:false,error:'not_configured'}};
const subject=`New enquiry: ${s('service')} (${s('name').replace(/[\r\n]+/g,' ')})`;
const text=[`Name: ${s('name')}`,`Email: ${s('email')}`,`Company or website: ${s('company')||'-'}`,`Service: ${s('service')}`,`Budget: ${s('budget')||'-'}`,`Timeframe: ${s('timeframe')||'-'}`,'',s('message')].join('\n');
try{
const r=await fetchImpl(env.MAIL_API_URL||'https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:env.CONTACT_FROM,to:[env.CONTACT_TO],reply_to:s('email'),subject,text})});
if(!r.ok)return{status:502,json:{ok:false,error:'delivery_failed'}};
return{status:200,json:{ok:true}};
}catch{return{status:502,json:{ok:false,error:'delivery_failed'}}}
}
