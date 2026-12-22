const key=({n,i})=>n+'.'+(i+1)
const street=['street',.487,.154,.839,.227,19,-3,0]
const main=(name,rx=18,ry=0,rz=0,w=.863,h=.409,x=.489,y=.502)=>[name,x,y,w,h,rx,ry,rz]
const pair=(a,b,s,rx=8)=>[
 [a,s===1?.319:s===2?.212:.268,.49,s===1?.507:s===2?.287:.4,s===1?.414:.365,rx,5,-4],
 [b,s===2?.671:s===1?.777:.719,.482,s===2?.508:s===1?.288:.401,s===2?.414:.365,rx,-5,4]
]
function reading(p,s,shots){
 if(shots.records){
  const n=shots.recordStep??s
  switch(p.n){
   case 1:return [main('printer',n?16:22,n===1?9:n===2?-9:0,0,.881,.414)]
   case 2:return [main('studio',n?9:16,n===1?10:n===2?-10:0)]
   case 3:return [main('trays',24,n===1?9:n===2?-9:0)]
   case 4:return pair('serverA','serverB',n,15)
   case 5:return [main('records',13,n===1?6:n===2?-6:0)]
   case 6:return [main('caseCards',18,n===1?8:n===2?-8:0)]
   case 7:return [main('stampBoard',10,n===1?8:n===2?-8:0)]
   case 8:return [main('frontPages',18,n===1?8:n===2?-8:0)]
  }
 }
 switch(key(p)){
  case '1.1':return [
   ['phone',s?.173:.215,.495,s?.183:.226,.369,4,4,-6],
   ['printer',s?.605:.631,.493,s?.624:.526,.403,20,s===1?11:s===2?-9:-3,0]]
  case '1.2':{
   if(s===3)return pair('verification','duplicate',0,4)
   const front=s===1||s===0
   return [
    ['phone',front?.231:.184,.496,front?.294:.212,front?.39:.342,3,5,-7],
    ['ledger',front?.683:.636,.493,front?.431:.556,.41,6,-3,3]]
  }
  case '1.3':return [main('packet',s===2?5:s===1?9:18,s===2?-22:s===1?-8:4)]
  case '1.4':return s>=2?[
   ['register',.261,.487,.383,.378,20,7,0],
   ['printer',.694,.492,.449,.403,21,s===3?9:-6,0]]:[main('register',s?29:21,s?-10:10)]
  case '1.5':return [
   ['phone',s>=2?.185:.286,.496,s>=2?.185:.313,.423,3,s>=2?12:4,-6],
   ['printer',s>=2?.626:.669,.5,s>=2?.622:.445,.399,s>=2?22:36,-7,0]]
  case '2.1':return [
   ['tape',s===2?.329:.377,.498,s===2?.535:.603,.398,24,5,-2],
   ['microphone',.798,.481,.229,s===2?.405:.349,19,-15,0]]
  case '2.2':return [main('library',s?16:25,s===1?8:s===2?-8:0)]
  case '2.3':case '2.4':return [main('studio',s===3?15:11,s===1?10:s===2?-10:0)]
  case '3.1':return [main('catalogue',s===2?11:19,s===1?5:-3)]
  case '3.2':case '3.3':case '3.4':return [main('trays',s?23:29,s===1?8:s===2?-8:0)]
  case '3.5':return [main('entryway',s===2?26:17,s===1?9:s===2?-12:0)]
  case '4.1':return [['history',.51,.416,.613,.277,13,-4,0],['timeline',.485,.613,.799,.164,25,0,0]]
  case '4.2':return [['history',.336,.478,.502,.365,14,5,0],['bays',.767,.481,.347,.394,26,-8,0]]
  case '4.3':return [main('printer',s?8:13,s===1?5:s===2?-5:0)]
  case '4.4':return [main('transfer',s?15:20,s===1?8:s===2?-8:0)]
  case '5.1':return [main('routeTable',s?31:38,s===1?8:-4)]
  case '5.2':return [main('discussion',s?10:14,s===1?6:-3)]
  case '5.3':return [main('newsstand',s?6:10,s===1?7:s===2?-7:0)]
  case '5.4':return [main('peron',s?28:27,s===2?3:6)]
  case '6.1':return [main('shops',s?19:16,s===2?-5:4)]
  case '6.2':return [main('shelves',s?16:22,s===1?10:s===2?-10:0)]
  case '6.3':return [main('platforms',s?22:27,s===1?-9:s===2?8:0)]
  case '6.4':return [main('cashDesk',s?23:26,s===1?7:s===2?-7:0)]
  case '7.1':return [main('desk',s?21:27,s===1?12:s===2?-12:0)]
  case '7.2':return [main('threads',s?13:18,s===6?0:s*2-4)]
  case '7.3':return [main('exam',s?12:17,s===1?9:s===2?-9:0)]
  case '7.4':return [main('judge',s?17:25,s===1?11:-7)]
  case '7.5':return [main('boxes',s?17:22,s===1?8:s===2?-8:0)]
  case '8.1':return [main('press',s?18:24,s===1?7:s===2?-7:0)]
  case '8.2':return [main('vault',s?20:23,s===1?10:s===2?-10:0)]
  case '8.3':return [main('ads',s?21:27,s===1?7:s===2?-7:0)]
  case '8.4':return [main('office',s?23:30,s===1?8:s===2?-8:0)]
  case '8.5':return [main('audience',s?17:24,s===1?7:s===2?-7:0)]
  case '8.6':return [main('profile',s?16:21,s===1?7:s===2?-7:0)]
 }
}
export function plan(p,s,shots){
 if(p.k===2)return [
  ['tram',.474,.136,.681,.189,13,-8,0],
  ['puncher',.506,.469,.828,.481,s?16:24,s?-1:-5,0]]
 return [street,...reading(p,s,shots)]
}
export function endpoint(p,s,shots){
 if(shots.records){
  const index=(shots.recordStep??s)-1
  if(index<0)return
  const [a,b,y]=[
   ['ticketA','ticketB',.642],['broadcastA','broadcastB',.798],
   ['fileL','fileR',.687],['systemA','systemB',.798],
   ['signA','signB',.798],['stallA','stallB',.798],
   ['caseA','caseB',.798],['newsA','newsB',.798]
  ][p.n-1]
  return [index===0?a:b,.962,y]
 }
 if(p.k===2)return [s?'ticketHint':'ticketFront',.961,s?.782:.853]
 switch(key(p)){
  case '1.1':return ['ticket'+(s===2?'B':'A'),.947,.54]
  case '1.2':
   if(s===3)return ['copySeal',.807,.577]
   if(s===1||s===0)return ['phone',.934,.656]
   return ['journal',.967,s===2?.616:.801]
  case '1.3':return s===2?['parcelB',.96,.398]:['parcelA',.961,.614]
  case '1.4':return s>=3?[s===3?'ticketA':'ticketB',.96,.541]:['bill',.969,.838]
  case '2.1':return ['deck',.968,.712]
  case '2.2':return [s>=2?'archiveB':'archiveA',.972,.689]
  case '2.3':return ['broadcastB',.948,s?.85:.656]
  case '2.4':return ['broadcastB',.958,s?.73:.452]
  case '3.1':return [s===2||s===3?'person1':'count',.958,s===2?.877:s===3?.255:.521]
  case '3.2':case '3.3':case '3.4':return [s===2?'fileR':'fileL',.969,.802]
  case '3.5':return ['entrance',.954,s>=3?.604:s===1?.721:.448]
  case '4.1':return ['historyScreen',.941,s?.417:.791]
  case '4.2':return ['historyScreen',.97,s===2?.749:.49]
  case '4.3':return [s>=2?'noticeB':'noticeA',.954,s===3?.76:s===2?.432:.361]
  case '4.4':return [s===2?'regionB':'route',.962,s===2?.707:.505]
  case '5.1':return ['journey',.95,.802]
  case '5.2':return ['attendance',.906,.635]
  case '5.3':return ['interest',.967,.659]
  case '5.4':return ['counter',.962,s?.818:.541]
  case '6.1':return s===1?['buyer2',.146,.816,.036]:['shops',2.241,s===2?2.923:1.475,1.383]
  case '6.2':return ['tag'+s,.981,s===1?.757:.294]
  case '6.3':return [s?'reviewsB':'reviewsA',.933,.507]
  case '6.4':return [s?'amount0':'fee',.967,s?.636:.392]
  case '7.1':return s===2?['official',.96,.498]:['group',.962,.772]
  case '7.2':return s&&s<6?['post'+(s-1),.94,.839]:['origin',.962,s?.817:.511]
  case '7.3':return s===3?['roomTag',.763,0,0]:s===2?['official',.961,.762]:['group',.966,.448]
  case '7.4':return ['decision',.967,s?.731:.596]
  case '7.5':return ['correction',.968,.515]
  case '8.1':return ['storyCard'+(s===1?1:0),.972,.735]
  case '8.2':return [s?'vaultScreenB':'vaultScreenA',.956,s===2?.803:.483]
  case '8.3':return s===1?['winner',.911,0,.074]:['adPage',.962,.591]
  case '8.4':return s===1?['priceA',.967,.681]:['difference',.953,.516]
  case '8.5':return ['access',.965,.523]
  case '8.6':return s?[s===1?'effectA':'effectB',.961,.81]:['readerVisit',.946,.778]
  case '1.5':return s>=2?['ticketB',.96,.543]:['phone',.965,.603]
 }
}
