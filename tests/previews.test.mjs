import test from 'node:test'
import assert from 'node:assert/strict'
import {previews} from '../gallery/previews.js'

test('previews mount in batches, suspend, reuse and discard stale work', t => {
  const frames = new Map()
  let id = 0, intersect
  const observed = new Set()
  const dialog = {open:false}
  const document = new EventTarget()
  const globals = {
    document,
    IntersectionObserver: class {
      constructor(callback) { intersect = callback }
      observe(pic) { observed.add(pic) }
      unobserve(pic) { observed.delete(pic) }
    },
    requestAnimationFrame(callback) { frames.set(++id,callback); return id },
    cancelAnimationFrame(key) { frames.delete(key) }
  }
  for (const [name,value] of Object.entries(globals)) {
    const previous = globalThis[name]
    globalThis[name] = value
    t.after(()=>{if(previous===undefined)delete globalThis[name];else globalThis[name]=previous})
  }
  function step() {
    for (const [key,run] of [...frames]) {
      frames.delete(key)
      run()
    }
  }
  const mounted = new Set()
  const controller = previews(item=>({
    contentWindow:{postMessage({echoVisible}) { item.active=echoVisible }},
    remove() { mounted.delete(item) }
  }),dialog)
  const pics = Array.from({length:44},()=>({
    setAttribute(){}, removeAttribute(){},
    prepend(frame) { mounted.add(this); this.frame=frame; frame.onload() }
  }))
  const show = (list,isIntersecting=true)=>intersect(list.map(target=>({target,isIntersecting})))
  for (const pic of pics) controller.watch(pic,pic)
  step()
  assert.equal(mounted.size,0)
  show(pics.slice(0,6))
  step()
  assert.equal(mounted.size,2)
  const first = pics[0].frame
  dialog.open = true
  controller.refresh()
  step()
  assert.equal(mounted.size,2)
  assert.equal(pics[0].active,false)
  dialog.open = false
  controller.refresh()
  step()
  step()
  assert.equal(mounted.size,6)
  show(pics.slice(0,2),false)
  assert.equal(pics[0].active,false)
  show([pics[0]])
  assert.equal(pics[0].frame,first)
  assert.equal(pics[0].active,true)
  document.activeElement = first
  show(pics.slice(0,6),false)
  assert.equal(mounted.size,3)
  assert.ok(mounted.has(pics[0]))
  show(pics.slice(6))
  for (const pic of pics) controller.forget(pic)
  show(pics) // queued observer notification from a previous search
  step()
  assert.equal(mounted.size,0)
  assert.equal(observed.size,0)
  assert.equal(frames.size,0)
})
