import germanDesk from './desk-de.html?raw'
import {dashboard} from './dashboard.js'
import screen from './desk.html?raw'
import {api} from './api.js'
const pages=import.meta.glob('../public/**/index.html',{eager:true,query:'?raw',import:'default'})
export default {
 async fetch(request:Request,env:any){
 const url=new URL(request.url)
 if(['/mani','/mani/','/api/mani'].includes(url.pathname)){try{return await dashboard(request,env,url.searchParams.get('lang')==='de'?germanDesk:screen)}catch{return new Response('Dashboard temporarily unavailable',{status:503,headers:{'Cache-Control':'no-store'}})}}
 if(url.pathname.startsWith('/api/')){
  try{return await api(request,env)}catch{return Response.json({result:'error'},{status:503,headers:{'cache-control':'no-store'}})}
 }
 const key='../public'+url.pathname.replace(/(\/index\.html|\/)$/,'')+'/index.html'
 if(typeof pages[key]==='string'&&url.pathname.endsWith('/index.html')){
  url.pathname=url.pathname.slice(0,-10)
  return Response.redirect(url.toString(),301)
 }
 if(typeof pages[key]==='string')return new Response(pages[key] as string,{headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-cache, must-revalidate','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"base-uri 'none'; object-src 'none'; form-action 'self'; script-src 'self'" }})
 return new Response('Not found',{status:404})
 }
}
