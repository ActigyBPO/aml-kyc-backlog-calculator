import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

// Run the actual calculator engine offline. No duplicated implementation or build step.
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const source = read('calculator.html').match(/<script id="model">([\s\S]*?)<\/script>/)[1]
const {run, defaults, csvFor} = runInNewContext(source + '\n;({run,defaults,csvFor})')
const calc = (changes={}) => run({...defaults,...changes})
// The published CSV snapshot uses unquoted fields with no embedded commas.
const [headers,...lines] = read('backlog-observations.csv').trimEnd().split(/\r?\n/).map(s=>s.split(','))
const rows = lines.map(r=>{
  assert.equal(r.length,headers.length)
  return Object.fromEntries(headers.map((name,i)=>[name,r[i]]))
})
test('CSV export includes the methodology and version',()=>{
  const text = csvFor(calc())
  assert.ok(text.includes('https://actigy.com/resources/'))
  assert.ok(text.includes('1.0.0'))
})
test('negative, empty and nonfinite numeric inputs are rejected',()=>{
  for(const n of [-1,'',Infinity,NaN]) assert.throws(()=>calc({openA:n}))
})

test('two-queue example from Actigy BPO and daily planning extension',()=>{
  const r=calc().out
  assert.equal(r.queue_a,243)
  assert.equal(r.queue_b,144)
  assert.equal(r.open_items,387)
  assert.equal(r.completions_needed_per_day,92)
  assert.equal(r.days_to_clear,30)
  assert.equal(r.projected_open_items,127)
})
test('paired internal transfers conserve total inventory',()=>{
  for(let n=0;n<200;n++) assert.equal(calc({ab:n,ba:n%43}).out.open_items,387)
})
test('unreachable target and zero stock',()=>{
  assert.equal(calc({capacity:72}).out.days_to_clear,'unreachable')
  assert.equal(calc({capacity:71}).out.projected_open_items,407)
  assert.equal(calc({closeA:303,closeB:169}).out.days_to_clear,0)
})
test('no negative queues, fractional items or zero planning period',()=>{
  for(const x of [{ab:294},{openA:1.5},{days:0},{closeB:170}]) assert.throws(()=>calc(x))
})
test('observation units, qualifiers and source coverage',()=>{
  assert.equal(rows.length,13)
  assert.equal(new Set(rows.map(r=>r.institution)).size,8)
  assert.equal(new Set(rows.map(r=>r.source_url)).size,9)
  assert.deepEqual(['alert','case','customer'].map(v=>rows.filter(r=>r.unit===v).length),[10,2,1])
  assert.deepEqual(['gt','approx','reported'].map(v=>rows.filter(r=>r.qualifier===v).length),[8,2,3])
})
