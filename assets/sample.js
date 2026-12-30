(() => {
  const one = s => document.querySelector(s)
  const all = s => [...document.querySelectorAll(s)]
  const money = amount => amount.toLocaleString('ko-KR') + '원'
  let count = 42, picked = true, removed = false, timer
  function notify(text) {
    clearTimeout(timer)
    one('#notice').textContent = text
    one('#notice').hidden = false
    timer = setTimeout(() => one('#notice').hidden = true, 2300)
  }
  const summary = document.createElement('div')
  summary.id = 'breakdown'
  summary.hidden = true
  one('#bottomSheet .cart-item.ek-relative').append(summary)
  const toggle = one('#bottomSheet .btn-toggle')
  function render(){
    const subtotal = picked && !removed ? 1500 * count : 0
    const shipping = subtotal && subtotal < 50000 ? 3000 : 0
    const total = subtotal + shipping
    one('#sample-item').hidden = removed
    one('#empty').hidden = !removed
    one('#qty').textContent = count
    all('.demo-cart input').forEach(el => {
      el.checked = picked && !removed
      el.disabled = removed
    })
    all('.goods').forEach(el=>el.textContent = money(subtotal))
    one('#delivery').textContent = money(shipping)
    one('.sum').textContent = money(total)
    one('.kk-gnb-cart-number').textContent = removed ? '' : '1'
    one('#bottomSheet .page-title').firstChild.nodeValue = total.toLocaleString('ko-KR')
    one('#bottomSheet .badge-primary').textContent = subtotal ? 1 : 0
    all('.ship').forEach(el=>{
      el.style.setProperty('--pct',Math.min(100,subtotal/1000)+'%')
      el.innerHTML = '<i></i>10만원 이상 무료배송 (배송비 제외)<svg width="25" height="17" viewBox="0 0 25 17" fill="white" aria-hidden="true"><path d="M1 2h14v11H4v-2H1V9h6V8H3V6H0V5h5V4H1zM16 5h5l4 5v3h-9z"/><circle cx="8" cy="13" r="3" stroke="#2493fa"/><circle cx="20" cy="13" r="3" stroke="#2493fa"/></svg>'
    })
    summary.innerHTML = '상품금액　' + money(subtotal) + '<br>배송비　' + money(shipping) + '<br><b>총 합계　' + money(total) + '</b>'
  }
  all('.demo-cart input').forEach(el=>el.onchange=()=>{picked=el.checked;render()})
  one('#minus').onclick=()=>{count=Math.max(1,count-1);render()}
  one('#plus').onclick=()=>{count++;render()}
  all('.delete-item').forEach(el=>el.onclick=()=>{
    if (!picked && !el.closest('.actions')) return notify('삭제할 상품을 선택해 주세요.')
    removed = true
    render()
  })
  one('#empty button').onclick=()=>{removed=false;picked=true;render()}
  toggle.onclick=()=>{
    summary.hidden = !summary.hidden
    toggle.setAttribute('aria-expanded',!summary.hidden)
    one('#bottomSheet').classList.toggle('bts-active',!summary.hidden)
  }
  all('.buy,#bottomSheet .btn-order').forEach(el=>el.onclick=()=>notify(removed||!picked?'선택된 상품이 없습니다.':'검토용 시안에서는 실제 주문이 진행되지 않습니다.'))
  document.addEventListener('submit',e=>e.preventDefault())
  document.addEventListener('click',e=>{
    if(e.target.closest('a,button,area') && !e.target.closest('.demo-cart,#bottomSheet,#sample-replay'))
      notify('검토용 시안입니다. 전체 기능은 실제 장바구니에서 확인할 수 있습니다.')
  })
  const replay = document.createElement('button')
  replay.id = 'sample-replay'
  replay.textContent = '시안 팝업 다시 보기'
  replay.onclick = () => {
    if(!summary.hidden) toggle.click()
    window.scrollTo(0,0)
    document.dispatchEvent(new Event('preview-again'))
  }
  one('.kk-mall-footer .kk-nav-container').append(replay)
  render()
})()