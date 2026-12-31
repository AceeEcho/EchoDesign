// Keep the last row warm for reversals. A focused frame must survive keyboard navigation.
export function previews(createFrame, dialog) {
 const cards = new Map()
 const pending = new Set()
 const parked = new Set()
 let batch, scrolling
 const active = () => !dialog.open && !document.hidden

 function signal(card) {
   // Sandboxed frames have opaque origins. Send only a visibility flag.
   card.frame?.contentWindow?.postMessage({echoVisible: active() && card.visible}, '*')
 }
 function mount(card) {
   pending.delete(card)
   const frame = createFrame(card.item)
   card.frame = frame
   frame.onload = () => {
     if (frame !== card.frame) return
     card.pic.removeAttribute('aria-busy')
     signal(card)
   }
   card.pic.prepend(frame)
 }
 function schedule() {
   if (batch || scrolling || !active() || !pending.size) return
   batch = requestAnimationFrame(() => {
     batch = null
     if (!active() || scrolling) return
     // Spread document creation across frames, including on tall list layouts.
     let remaining = 2
     for (const card of pending) {
       mount(card)
       if (!--remaining) break
     }
     schedule()
   })
 }
 function trim() {
   for (const card of parked) {
     if (parked.size <= 3) break
     if (card.frame === document.activeElement) continue
     parked.delete(card)
     card.frame.remove()
     card.frame = null
     card.pic.setAttribute('aria-busy','true')
   }
 }
 const observer = new IntersectionObserver(entries => {
   for (const {target,isIntersecting} of entries) {
     const card = cards.get(target)
     if (!card) continue
     card.visible = isIntersecting
     if (isIntersecting) {
       parked.delete(card)
       if (!card.frame) pending.add(card)
     } else {
       pending.delete(card)
       if (card.frame) parked.add(card)
     }
     signal(card)
   }
   trim()
   schedule()
 })
 // Keep loading during slow reading scrolls. Skip cards flying past in a fling.
 let lastY = 0, lastTime = 0
 document.addEventListener('scroll', () => {
   const now = performance.now()
   const fast = Math.abs(scrollY-lastY) > innerHeight * Math.min(50,now-lastTime) / 500
   lastTime = now
   lastY = scrollY
   if (!fast) return
   clearTimeout(scrolling)
   scrolling = setTimeout(() => { scrolling = null; schedule() }, 80)
 }, {passive:true})
 function refresh() {
   for (const card of cards.values()) if (card.visible) signal(card)
   schedule()
 }
 document.addEventListener('visibilitychange', refresh)
 return {
   refresh,
   watch(pic,item) {
     pic.setAttribute('aria-busy','true')
     cards.set(pic,{pic,item,visible:false})
     observer.observe(pic)
   },
   forget(pic) {
     const card = cards.get(pic)
     if (!card) return
     observer.unobserve(pic)
     parked.delete(card)
     pending.delete(card)
     cards.delete(pic)
     if (card.frame) {
       card.frame.onload = null
       card.frame.remove()
     }
     if (!pending.size) {
       cancelAnimationFrame(batch)
       batch = null
     }
   }
 }
}
