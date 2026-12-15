(() => {
  if (window.__logicCircuitProLoaded) return;
  window.__logicCircuitProLoaded = true;

  const root = document.createElement('div');
  root.id = 'logic-circuit-pro-root';
  root.innerHTML = `
    <button id="lcp-launch" type="button" aria-label="논리 회로 PRO 열기">회로 PRO</button>
    <section id="lcp-panel" hidden>
      <header><div><b>논리 회로 PRO</b><small>엔트리용 회로 실험 도구</small></div><button id="lcp-close" aria-label="닫기">×</button></header>
      <div class="lcp-tabs"><button class="active" data-tab="gates">논리 게이트</button><button data-tab="flip">플립플롭</button></div>
      <div class="lcp-page" id="lcp-gates">
        <p class="lcp-note">입력 스위치를 바꾸면 출력이 즉시 계산돼.</p>
        <div class="lcp-switches"><label>A <input id="lcp-a" type="checkbox"></label><label>B <input id="lcp-b" type="checkbox"></label></div>
        <div class="lcp-grid">
          <div>AND <output id="lcp-and">0</output></div><div>OR <output id="lcp-or">0</output></div>
          <div>NOT A <output id="lcp-not">1</output></div><div>NAND <output id="lcp-nand">1</output></div>
          <div>NOR <output id="lcp-nor">1</output></div><div>XOR <output id="lcp-xor">0</output></div>
          <div>XNOR <output id="lcp-xnor">1</output></div>
        </div>
      </div>
      <div class="lcp-page" id="lcp-flip" hidden>
        <p class="lcp-note">T: 클록을 누를 때 T=1이면 반전, T=0이면 유지.</p>
        <div class="lcp-switches"><label>T <input id="lcp-t" type="checkbox"></label><label>D <input id="lcp-d" type="checkbox"></label></div>
        <div class="lcp-actions"><button id="lcp-clock">↑ 클록 펄스</button><button id="lcp-reset">초기화</button></div>
        <div class="lcp-grid"><div>T 플립플롭 Q <output id="lcp-tq">0</output></div><div>T 플립플롭 Q̅ <output id="lcp-tqb">1</output></div><div>D 플립플롭 Q <output id="lcp-dq">0</output></div><div>D 플립플롭 Q̅ <output id="lcp-dqb">1</output></div></div>
        <p class="lcp-note">D 플립플롭은 클록 상승 시점의 D 값을 저장해.</p>
      </div>
      <footer>이 패널은 별도 실험 도구이며, 아직 엔트리 기본 블록 팔레트에 블록을 삽입하지는 않아.</footer>
    </section>`;
  document.documentElement.appendChild(root);

  const $ = id => root.querySelector('#' + id);
  let tq = false, dq = false;
  function render() {
    const a = $('lcp-a').checked, b = $('lcp-b').checked;
    const vals = {and:a&&b,or:a||b,not:!a,nand:!(a&&b),nor:!(a||b),xor:a!==b,xnor:a===b};
    Object.entries(vals).forEach(([k,v]) => $('lcp-'+k).textContent = v ? '1' : '0');
    $('lcp-tq').textContent = tq ? '1' : '0'; $('lcp-tqb').textContent = tq ? '0' : '1';
    $('lcp-dq').textContent = dq ? '1' : '0'; $('lcp-dqb').textContent = dq ? '0' : '1';
  }
  ['lcp-a','lcp-b'].forEach(id => $(id).addEventListener('change', render));
  $('lcp-clock').addEventListener('click', () => { if ($('lcp-t').checked) tq = !tq; dq = $('lcp-d').checked; render(); });
  $('lcp-reset').addEventListener('click', () => { tq=false; dq=false; $('lcp-t').checked=false; $('lcp-d').checked=false; render(); });
  $('lcp-launch').addEventListener('click', () => { $('lcp-panel').hidden = !$('lcp-panel').hidden; });
  $('lcp-close').addEventListener('click', () => { $('lcp-panel').hidden = true; });
  root.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => {
    root.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===btn));
    $('lcp-gates').hidden = btn.dataset.tab !== 'gates';
    $('lcp-flip').hidden = btn.dataset.tab !== 'flip';
  }));
  render();
})();