(() => {
  'use strict'
  const live = location.hostname === 'mall.kidkids.net'
  if (live && location.pathname !== '/pani/pages/cart.html') return
  const key = 'edulove-budget-2027-hide-day'
  const today = () => new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Seoul'}).format(new Date())
  async function setting(value) {
    try {
      if (live) {
        if (value === undefined) return (await chrome.storage.local.get(key))[key]
        return await chrome.storage.local.set({[key]:value})
      }
      if (value === undefined) return localStorage.getItem(key)
      localStorage.setItem(key, value)
    } catch {
      if (value === undefined) return sessionStorage.getItem(key)
      sessionStorage.setItem(key, value)
    }
  }

  const host = document.createElement('aside')
  host.id = 'edulove-budget-preview'
  host.lang = 'ko'
  host.setAttribute('aria-label','교육사랑연수원 이벤트')
  const shadow = host.attachShadow({mode:'open'})
  shadow.innerHTML = `
  <style>
    :host{all:initial; display:block; position:fixed; z-index:7; width:min(300px,100vw - 24px); right:var(--inset); bottom:var(--base); --inset:24px;--base:24px; pointer-events:none; font:500 15px/1.4 Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif; color:#142952; letter-spacing:-.04em; text-align:left; -webkit-font-smoothing:antialiased}
    *{box-sizing:border-box}
    [hidden]{display:none!important}
    button,a{appearance:none; border:0; background:none; padding:0; text-decoration:none; font:inherit; color:inherit; letter-spacing:inherit; cursor:pointer}
    :focus-visible{outline:3px solid #ee8200; outline-offset:-3px}
    .card,.peek{pointer-events:auto; border-radius:16px; overflow:hidden; background:white; box-shadow:0 12px 34px #1f457229,0 2px 8px #15396912,0 0 0 1px #213e690c}
    .card{position:relative}
    @media(prefers-reduced-motion:no-preference){.card.slide{pointer-events:none}}
    .slide{animation:enter .58s cubic-bezier(.18,.78,.22,1) both}
    @keyframes enter{from{opacity:0;transform:translateY(calc(100% + var(--base)))}to{opacity:1;transform:none}}
    .creative{position:relative; padding:21px 21px 20px;background:radial-gradient(ellipse at 99% 72%,#c8f3fc,transparent 56%),linear-gradient(135deg,#f0f7ff 0%,#daeaff 76%)}
    .brand{display:flex;align-items:center;gap:5px;color:#1f509c;font-weight:750;font-size:14px;line-height:22px}
    .date{margin-left:auto; font-size:12.5px; font-weight:700; background:#fff; color:#1a5ad9; border-radius:16px; padding:1px 10px; letter-spacing:-.02em}
    .intro{margin:19px 0 8px;line-height:1.35;font-size:15px; font-weight:550; color:#354a6b}
    h2{margin:0;font-size:25px;line-height:1.18;font-weight:800;letter-spacing:-.055em;position:relative}
    h2 strong{font-weight:inherit;color:#135fdf;display:block}
    .art{position:absolute;width:108px; right:7px; bottom:63px; filter:drop-shadow(1px 6px 5px #1d5abe20)}
    .cta{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;margin-top:23px;width:100%;height:45px;color:white;background:#155feb;border-radius:9px;font-size:16px;font-weight:700;box-shadow:0 3px 7px #215ac726;transition:background .18s}
    .cta:hover{background:#104ec6}
    .cta svg{transition:transform .2s}
    .cta:hover svg{transform:translateX(3px)}
    footer{display:flex; align-items:center;justify-content:space-between;height:46px;background:#fff}
    footer button{height:100%;padding:0 19px;font-size:13px;display:flex;gap:6px;align-items:center;color:#526078}
    footer button:last-child{color:#242d40}
    footer button:hover{color:#1257cf;text-decoration:underline}
    .peek{position:absolute;right:0;bottom:0;padding:9px 13px;background:#155feb;color:#fff;font-size:14px;font-weight:700}
    :host([folded]) .card{visibility:hidden;pointer-events:none}
    :host(:not([folded])) .peek{display:none}
    @media(max-width:800px){:host{--inset:12px}}
    @media(max-height:620px),(max-width:520px){
      .creative{padding:14px 16px}.intro{margin:10px 0 5px;font-size:14px}
      h2{font-size:23px}.art{width:94px;bottom:47px}.cta{margin-top:12px;height:40px;font-size:15px}footer{height:41px}
    }
    @media (min-width:521px) and (max-width:1699px){
      :host{--inset:12px;width:clamp(240px,30vw - 166px,260px)}
      .card{border-radius:13px}
      .creative{padding:6.6%}
      .brand{line-height:19px}
      .brand img{width:44%;height:auto;aspect-ratio:1000/229}
      .date{font-size:11.5px;padding:1px 8px}
      .intro{margin:14px 0 6px;font-size:13px}
      h2{font-size:clamp(20px,1.48vw,21.5px)}
      .art{width:35%;right:2%;bottom:54px}
      .cta{height:38px;font-size:14px;margin-top:18px;gap:10px;border-radius:8px}
      .cta svg{width:17px}
      footer{height:40px}
      footer button{padding:0 6%;font-size:12px;gap:5px}
      .day svg{width:14px}
      .close svg{width:11px}
    }
    :host([lifted]:not([folded])):has(.slide){clip-path:inset(-50px -50px -12px)}
    @media(max-width:319px){.art{display:none}h2{font-size:21px}.intro{font-size:13px}}
    @media(prefers-reduced-motion:reduce){.slide{animation:none}.cta,.cta svg{transition:none}}
  </style>
  <section class="card">
    <div class="creative">
      <div class="brand">
        <img alt="교육사랑연수원" width="110" height="24" style="object-fit:contain;object-position:left" src="data:image/png;base64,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"><span class="date">2.28까지</span>
      </div>
      <div class="front">
        <p class="intro">아직 남은 학교 예산이 있으신가요?</p>
        <svg class="art" viewBox="0 0 138 142" fill="none" aria-hidden="true">
<defs>
 <linearGradient id="board" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#83baff"/><stop offset=".54" stop-color="#4786ff"/><stop offset="1" stop-color="#2050cf"/></linearGradient>
 <linearGradient id="paper" x2=".22" y2="1"><stop stop-color="#fff"/><stop offset=".74" stop-color="#f0f7ff"/><stop offset="1" stop-color="#d3e6ff"/></linearGradient>
 <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#7494e5"/><stop offset=".4" stop-color="#3258ae"/><stop offset="1" stop-color="#1a419d"/></linearGradient>
 <linearGradient id="gold" x2=".4" y2="1"><stop stop-color="#fff5a2"/><stop offset=".53" stop-color="#ffd541"/><stop offset="1" stop-color="#ff9f15"/></linearGradient>
 <linearGradient id="coin" x2=".8" y2="1"><stop stop-color="#ffad04"/><stop offset=".78" stop-color="#ffda44"/><stop offset="1" stop-color="#ffe678"/></linearGradient>
 <linearGradient id="mint" x2=".5" y2="1"><stop stop-color="#38eacb"/><stop offset="1" stop-color="#00b99f"/></linearGradient>
</defs>
<ellipse cx="74" cy="124" rx="54" ry="6" fill="#377fdf" opacity=".13"/>
<g transform="rotate(12 78 74)">
 <rect x="43" y="20" width="76" height="99" rx="11" fill="#254dc1"/>
 <rect x="40" y="18" width="76" height="99" rx="11" fill="url(#board)" stroke="#90beff"/>
 <rect x="47" y="28" width="62" height="81" rx="6" fill="#143fa8" opacity=".34"/>
 <rect x="47" y="26" width="62" height="80" rx="5" fill="url(#paper)"/>
 <path d="M66 21h24v8H66z" fill="#91b2e6"/>
 <circle cx="78" cy="17" r="6.5" fill="#dceeff" stroke="#4469c1" stroke-width="4"/>
 <rect x="60" y="17" width="36" height="14" rx="5" fill="url(#metal)"/>
 <path d="M65 19h26" stroke="#92ace3" stroke-width="1.6" stroke-linecap="round"/>
 <path d="M57 44h20" stroke="#2d559b" stroke-width="5" stroke-linecap="round"/>
 <path d="M57 56h40M57 67h40M57 78h24" stroke="#c0d7f6" stroke-width="4.5" stroke-linecap="round"/>
 <circle cx="94" cy="88" r="18" fill="#095bb3" opacity=".15"/>
 <circle cx="94" cy="86" r="18" fill="url(#mint)"/>
 <path d="m85 86 6 6 12-13" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<g transform="rotate(-13 39 101)">
 <circle cx="43" cy="101" r="25" fill="#e5800c"/>
 <circle cx="39" cy="100" r="25" fill="url(#gold)" stroke="#ffdc59"/>
 <circle cx="39" cy="100" r="20" fill="url(#coin)" stroke="#f9a01e" stroke-width="1.5"/>
 <path d="m28 92 5 17 6-16 6 16 5-17m-24 7h26" stroke="#d88509" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="m28 91 5 17 6-16 6 16 5-17m-24 7h26" stroke="#fff7c1" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<path d="M23 37q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11Z" fill="#ffbb16"/>
<path d="M117 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Z" fill="#fff"/>
<circle cx="132" cy="77" r="3.4" fill="#69a2ff"/>
</svg>
        <h2>예산소진 <strong>맞춤견적 이벤트</strong></h2>
        <a class="cta more" href="https://www.edulove.co.kr/main/event/2026/remaining-budget-package.asp" target="_blank" rel="noopener noreferrer" aria-label="이벤트 자세히 보기 (새 탭)">이벤트 자세히 보기 <svg width="20" height="18" viewBox="0 0 20 18" aria-label="→"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M2 9h16m-7-7 7 7-7 7"/></svg></a>
      </div>
    </div>
    <footer>
      <button type="button" class="day"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="#a0acbc"/><path d="m4.7 8 2.2 2.3L11.5 6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.3"/></svg>오늘 하루 보지 않기</button>
      <button type="button" class="close">닫기 <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path stroke="currentColor" stroke-linecap="round" d="m2 2 9 9m-9 0 9-9"/></svg></button>
    </footer>
  </section>
  <button type="button" class="peek" aria-label="맞춤견적 이벤트 열기">맞춤견적</button>
  `
  const get = s => shadow.querySelector(s)
  const card = get('.card')
  const peek = get('.peek')
  let frame, expanded = false, returnY = null
  let controls = []
  const watch = new MutationObserver(() => {
    controls = []
    schedule()
  })
  const resize = new ResizeObserver(schedule)
  function arrange() {
    frame = 0
    if (!host.isConnected) return
    const w = document.documentElement.clientWidth
    const h = innerHeight
    const sheet = document.querySelector('#bottomSheet .bottom-sheet-box, .bottom-sheet-box')
    const b = sheet?.getBoundingClientRect()
    const bounds = host.getBoundingClientRect()
    const { left, right } = bounds
    const beside = left >= (b?.width ? b.right : (w + 1150) / 2) + 12
    let base = beside ? 24 : Math.max(12, (b?.height ? h - b.top : (w >= 1024 ? 107 : 84)) + 14)
    const inDialog = document.querySelector('dialog[open], #bottomSheet.bts-active, html.is-dialog-scroll-lock')
    if (!controls.length) controls = [...document.querySelectorAll(
      '.group-checkbox, .group-estimate button, .product-list a, .btn-order, .btn-order-change, .btn-order-delete, .demo-cart button, .demo-cart input, .cartDropdown, main button, main input, [class*="cart-"] button, [class*="cart-"] input, [class*="cart-"] a'
    )].filter(el => !el.closest('#bottomSheet,dialog,header'))
    const obstacles = []
    const compact = innerWidth >= 521 && !beside
    const member = compact && document.querySelector('.sample-member, .mybox')?.getBoundingClientRect()
    const inColumn = r => r && r.width && r.height && r.right > left - 5 && r.left < right + 5
    if (!beside) {
      for (const el of controls) {
        const r = el.getBoundingClientRect()
        if (inColumn(r)) obstacles.push(r)
      }
      if (compact) {
        if (inColumn(member)) obstacles.push(member)
        for (const el of document.querySelectorAll('.demo-cart .manage, .sample-row, .sample-total, .tr-cart')) {
          const r = el.getBoundingClientRect()
          if (inColumn(r)) obstacles.push(r)
        }
      }
    }
    const intersects = (r, bottom) => r.bottom > bottom - bounds.height - 6 && r.top < bottom + 6
    const hits = obstacles.filter(r => intersects(r, h - base))
    let folded = hits.length > 0 && (compact || !expanded)
    // Select the lowest clear space above the order strip, keeping member data readable.
    const lift = hits.length && (scrollY < 2 || (compact && (hits.includes(member) || expanded)))
    if (lift) {
      let bottom = h - base
      for (const r of obstacles.sort((a,b) => b.bottom - a.bottom)) {
        if (intersects(r, bottom)) bottom = r.top - (compact ? 16 : 12)
      }
      if (bottom - bounds.height >= (expanded ? 10 : 62)) {
        base = h - bottom
        folded = false
      }
    }
    const top = h - base - bounds.height
    host.toggleAttribute('lifted',compact && base > 24)
    host.toggleAttribute('folded',folded)
    host.style.setProperty('--base',base + 'px')
    let shift = 0
    if (folded) {
      for (const r of obstacles.sort((a,b) => b.bottom - a.bottom)) {
        const bottom = h - base - shift
        if (r.right > right - peek.offsetWidth - 6 && r.top < bottom + 6 && r.bottom > bottom - peek.offsetHeight - 6)
          shift = h - base - r.top + 6
      }
      peek.style.bottom = shift + 'px'
    }
    host.style.visibility = inDialog || (folded ? h - base - shift < peek.offsetHeight + 8 : top < 6) ? 'hidden' : 'visible'
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(arrange)
  }
  function scroll() {
    if (scrollY > 0) returnY = null
    expanded = false
    schedule()
  }
  function close() {
    watch.disconnect()
    resize.disconnect()
    removeEventListener('scroll',scroll,true)
    removeEventListener('resize',scroll)
    removeEventListener('keydown',escape)
    cancelAnimationFrame(frame)
    frame = 0
    host.remove()
    if (returnY !== null && scrollY === 0) window.scrollTo({top:returnY,behavior:'instant'})
    returnY = null
  }
  function escape(e) {
    if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('dialog[open]')) close()
  }
  function show() {
    close()
    expanded = false
    controls = []
    host.style.visibility = 'visible'
    document.body.append(host)
    arrange()
    card.classList.add('slide')
    card.onanimationend = () => card.classList.remove('slide')
    watch.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','open']})
    resize.observe(card)
    resize.observe(document.body)
    addEventListener('scroll',scroll,true)
    addEventListener('resize',scroll)
    addEventListener('keydown',escape)
  }
  get('.close').onclick = close
  get('.day').onclick = () => { close(); setting(today()) }
  peek.onclick = () => {
    expanded = true
    arrange()
    // Only on a manual reopen with no free space, use the clear area at the top.
    if (host.hasAttribute('folded') && scrollY > 0) {
      returnY = scrollY
      window.scrollTo({top:0,behavior:'instant'})
      arrange()
    }
    get('.more').focus({preventScroll:true})
  }
  function replay() {
    setting('')
    show()
  }
  if (live) {
    chrome.runtime.onMessage.addListener(msg => { if (msg.type === 'preview-again') replay() })
  } else {
    document.addEventListener('preview-again',replay)
  }
  setting().then(day => {
    if (day !== today()) show()
  }).catch(show)
})()
