// Bound the bytes read even when the request lacks a declared length.
export async function boundedText(request,limit){
 if(Number(request.headers.get('content-length'))>limit)return null
 if(!request.body)return ''
 const reader=request.body.getReader(),buffer=new Uint8Array(limit)
 let used=0
 try{
  for(;;){
   const {value,done}=await reader.read()
   if(done)break
   if(used+value.byteLength>limit){reader.cancel().catch(()=>{});return null}
   buffer.set(value,used);used+=value.byteLength
  }
  return new TextDecoder().decode(buffer.subarray(0,used))
 }finally{reader.releaseLock()}
}
