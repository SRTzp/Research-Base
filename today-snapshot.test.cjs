const assert=require('node:assert/strict');
const source=require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const fn=source.slice(source.indexOf('function todayResearchSnapshot('),source.indexOf('function watchTradingTabs('));
const frame={},today='2026-12-30',pages=['Brief','Macro','People','Links','Stocks'];
const data={date:today,saved:true,...Object.fromEntries(pages.map(k=>[k,{facts:'ok'}]))};
const sig={id:'test',level:'material',date:today,effect:'changed',url:'https://example.org'};
const engine={signals:[sig,{...sig,id:'earlier',date:'2026-12-29'}],history:[{day:today,id:sig.id,body:'changed'}]};
const evidence=new WeakMap([[data.Brief,{delta:{to:'2026-12-29'},quality:['Moderate']}],[data.People,{delta:{to:today},quality:['Limited']}]]);
const snapshot=new Function('desk','data','reportFeeds','readerEvidence','engineData','pages','flowLedger','flowMarkets','issue','loading',fn+';return todayResearchSnapshot')(
 {querySelector:()=>({contentWindow:frame})},data,()=>[{symbol:'TH:ABC'}],evidence,()=>engine,pages,()=>({flowHistory:{}}),[],'',false);
assert.equal(snapshot({}),null);
assert.deepEqual(snapshot(frame),{date:today,complete:true,feed:['TH:ABC'],changes:['delta:Brief:2026-12-29','signal:test']});
data.Links=null;
assert.equal(snapshot(frame).complete,false);
data.fallback=true;
assert.equal(snapshot(frame),null);
console.log('PASS embedded workspace only, bounded evidence, incomplete and fallback reporting');
