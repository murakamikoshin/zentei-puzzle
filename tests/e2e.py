"""ブラウザで実際に操作する検査。 使い方: python3 tests/e2e.py  (playwright と Chrome が必要)"""
import json, sys
from playwright.sync_api import sync_playwright
import pathlib
URL = (pathlib.Path(__file__).resolve().parent.parent / 'web' / 'index.html').as_uri() + '#all'   # このリポジトリの index.html
fails = []
def check(name, cond, info=''):
    print(('ok  ' if cond else 'FAIL'), name, info if not cond else '')
    if not cond: fails.append(name)
SCAN = """(()=>{const out=[];const R=e=>e.getBoundingClientRect();
for(const L of Object.keys(TXT))for(const lg of [false,true]){P.lang=L;P.large=lg;let minS=1;
 for(let n=1;n<=300;n++)for(const state of ['init','wrong','win']){
  start('stage',n);const c=V.cur,p=c.p;
  if(state!=='init'&&p.t==='fill'){c.sel={c:p.ans[0],e:p.ans[1]};}
  if(state==='wrong'){c.msg=p.eqs?explain(p.eqs[p.eqs.length-1][0],p.t==='fill'?[p.hand.find(h=>h[0]==='c').slice(2),p.hand.find(h=>h[0]==='e').slice(2)]:p.choices[0]):t().firstStep('12+34 → 46',t().rule(2));c.bad={i:0,v:1};}
  if(state==='win'){c.won=true;V.sheet='win';P.stars[n]=3;}
  render();delete P.stars[n];
  const main=document.querySelector('main'),b=document.querySelector('.board'),inner=b.firstElementChild,ask=document.querySelector('.ask'),msg=document.querySelector('.msg'),ans=document.querySelector('.answer'),sheet=document.querySelector('.sheet');
  const s=parseFloat(b.style.getPropertyValue('--s'));minS=Math.min(minS,s);
  const bad=[];const ri=R(inner),rb=R(b),ra=R(ask),low=sheet||ans,rm=sheet?R(sheet):R(msg),rn=R(low);
  if(ri.top<rb.top-1||ri.bottom>rb.bottom+1||ri.left<rb.left-1||ri.right>rb.right+1)bad.push('inner>board');
  if(ra.bottom>rb.top+1)bad.push('ask/board');if(rb.bottom>rm.top+1)bad.push('board/msg');if(!sheet&&rm.bottom>rn.top+1)bad.push('msg/answer');
  if(rn.bottom>innerHeight+1||main.scrollHeight>innerHeight+1)bad.push('below screen');
  if(sheet){const rs=R(sheet);if(rs.top<ri.bottom-1)bad.push('sheet covers eqs');if(rs.top<0)bad.push('sheet too tall');for(const e of sheet.querySelectorAll('p,strong,button')){if(e.scrollWidth>e.clientWidth+1)bad.push('sheet text wide');}}
  for(const e of document.querySelectorAll('.eq,.word,.slot,.choice,.rule,.opt,.go,.hintb,.back,.where')){const r=R(e);if(r.left<-0.5||r.right>innerWidth+0.5||e.scrollWidth>e.clientWidth+1)bad.push('wide:'+e.className.split(' ')[0]);}
  for(const e of document.querySelectorAll('.word,.slot,.choice,.rule')){if(e.scrollHeight>e.clientHeight+3)bad.push('tall:'+e.className.split(' ')[0]);}
  if(s<0.48)bad.push('eq shrunk to '+s.toFixed(2));
  if(bad.length)out.push(L+(lg?'L':'')+n+' '+state+': '+[...new Set(bad)].join(','));
 }
 out.push('minScale '+L+(lg?'L':'')+' '+minS.toFixed(2));
}P.large=false;P.lang='ja';return out})()"""
with sync_playwright() as pw:
    CHROME = next((c for c in ['/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'] if pathlib.Path(c).exists()), None)   # Linux / Mac
    b = pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
    def page(w=375, h=667, **kw):
        ctx = b.new_context(viewport={'width': w, 'height': h}, locale=kw.get('locale', 'ja-JP'), has_touch=True, offline=kw.get('offline', False), reduced_motion='reduce')
        pg = ctx.new_page(); pg.errs = []; pg.reqs = []
        pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.on('request', lambda r: pg.reqs.append(r.url))
        pg.goto(URL, wait_until='domcontentloaded'); pg.wait_for_timeout(300); return pg
    J = lambda pg, s: pg.evaluate(s)
    def tap(pg, sel, **kw):
        # 二度押し防止(シート直後0.6秒・問題の始め0.5秒・ヒント0.5秒)はここでは外す。防止そのものは別に検査する
        pg.evaluate("sheetAt=0;V.readyAt=0;V.hintAt=0"); pg.click(sel, **kw)
    def solve(pg):
        p = J(pg, 'V.cur.p')
        if p['t'] == 'fill':
            for sel in (f'.word[data-v="c:{p["ans"][0]}"]', f'.word[data-v="e:{p["ans"][1]}"]'):
                if not pg.locator(sel).is_disabled(): tap(pg, sel)
            tap(pg, '[data-a=decide]')
        elif p['t'] == 'pick': tap(pg, f'.choice[data-v="{p["ans"]}"]')
        else: tap(pg, f'.opt[data-v="{p["ans"]}"]')
    # 1. 通信なしで即表示
    pg = page(offline=True)
    check('通信なしで表示される', J(pg, "!!document.querySelector('.logo')")); check('外部への通信がない', all(u.startswith('file:') or u.startswith('data:') for u in pg.reqs), pg.reqs)
    # 2. 入口
    check('初回はステージが主ボタン', J(pg, "document.querySelector('.big.primary').dataset.a") == 'stages')
    check('初回は今日の1問が押せない', J(pg, "document.querySelector('[data-a=daily]').disabled"))
    # 3. 最初の3問、まちがい→説明→入り直しても回数が残る
    tap(pg, '[data-a=stages]'); solve(pg); check('1問目クリアで星3', J(pg, 'P.stars[1]') == 3); tap(pg, '[data-a=next]')
    tap(pg, '.word[data-v="c:any"]'); tap(pg, '.word[data-v="e:dbl"]'); tap(pg, '[data-a=decide]')
    check('まちがいの説明が出る', '8' in J(pg, 'V.cur.msg'), J(pg, 'V.cur.msg'))
    tap(pg, '[data-a=home]'); tap(pg, '[data-a=stages]'); solve(pg); check('入り直しても星は2', J(pg, 'P.stars[2]') == 2)
    tap(pg, '[data-a=next]'); tap(pg, '.word[data-v="c:same"]'); tap(pg, '.word[data-v="e:dbl"]'); tap(pg, '[data-a=decide]')
    check('当てはまるが値がちがう説明', J(pg, 'V.cur.msg') != ''); solve(pg)
    tap(pg, '[data-a=home]'); check('3問クリアで今日の1問が目立つ', J(pg, "!!document.querySelector('.tcard.due')"))
    # 4. 当てはまらない理由の説明
    J(pg, "start('stage',2);V.cur.sel={c:'same',e:'dbl'};render()")
    msg = J(pg, "explain([1,3],['same','dbl'])"); check('「〜ではないので」の説明', 'ではないので' in msg, msg)
    # 5. ヒント: 空振りしない
    J(pg, "P.hints=5;(()=>{for(let n=61;n<=200;n++){const p=stage(n);if(p.t==='fill'&&p.hand.filter(h=>h[0]==='e').length>=3){start('stage',n);return}}})();render()"); p = J(pg, 'V.cur.p')   # 効果カードが3枚以上ある問題で
    tap(pg, f'.word[data-v="c:{p["ans"][0]}"]'); tap(pg, '[data-a=hint]')
    check('正しい条件を置いた後のヒントは効果カードを消す', len(J(pg, 'V.cur.gone')) == 1 and J(pg, 'P.hints') == 4)
    while J(pg, 'hintOk(V.cur)'): tap(pg, '[data-a=hint]')
    check('最後のヒントで正解の組になる(ステージ)', J(pg, "V.cur.sel.c===V.cur.p.ans[0]&&V.cur.sel.e===V.cur.p.ans[1]"))
    h = J(pg, 'P.hints'); tap(pg, '[data-a=hint]'); check('出せるヒントがないときは減らず、理由を出す', J(pg, 'P.hints') == h and J(pg, 'V.cur.msg') != '')
    J(pg, "P.hints=5;start('stage',1);render()"); tap(pg, '[data-a=hint]'); check('条件カードが1枚だけならヒントは減らない', J(pg, 'P.hints') == 5 and J(pg, "V.cur.sel.c") == 'same')
    tap(pg, '.slot.full.c'); check('ヒントで入れたカードを押すと理由を出す', J(pg, "V.cur.sel.c") == 'same' and J(pg, 'V.cur.msg') != '')
    J(pg, "start('stage',2);render()"); tap(pg, '.slot.e'); check('空の枠を押すと案内を出す', J(pg, 'V.cur.msg') != '')
    # 6. ドラッグ直後でも決定が押せる / 外へドラッグで外れる
    J(pg, "start('stage',1);render()")
    def drag(src, dst=None, xy=None):
        a = pg.locator(src).bounding_box(); pg.mouse.move(a['x'] + a['width'] / 2, a['y'] + a['height'] / 2); pg.mouse.down()
        if dst: d = pg.locator(dst).bounding_box(); xy = (d['x'] + d['width'] / 2, d['y'] + d['height'] / 2)
        pg.mouse.move(xy[0], xy[1], steps=5); pg.mouse.up()
    drag('.word.c', '.slot.c'); drag('.word.e', '.slot.e'); tap(pg, '[data-a=decide]')
    check('ドラッグ直後に決定が効く', J(pg, 'V.cur.won'))
    J(pg, "start('stage',1);render()"); drag('.word.c', '.slot.c'); drag('.slot.full.c', xy=(180, 150)); check('枠の外へドラッグで外れる', J(pg, 'V.cur.sel.c') is None)
    check('ドラッグの影が残らない', J(pg, "document.querySelectorAll('.ghost-card').length") == 0)
    # 7. エンドレス: まちがえたら止まる、続行は1回
    J(pg, "for(let n=1;n<=30;n++)P.stars[n]=3;start('endless',0);render()")
    for _ in range(3): solve(pg); tap(pg, '[data-a=next]')
    p = J(pg, 'V.cur.p'); n0 = J(pg, 'V.cur.n')
    J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;(()=>{const c=V.cur,p=c.p;const el=p.t==='fill'?null:document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+((p.ans+1)%4)+'\"]');if(el)el.click();else{const cs=p.hand.filter(h=>h[0]==='c'),es=p.hand.filter(h=>h[0]==='e');for(const a of cs)for(const b of es)if(a.slice(2)!==p.ans[0]||b.slice(2)!==p.ans[1]){c.sel={c:a.slice(2),e:b.slice(2)};render();document.querySelector('[data-a=decide]').click();return;}}})()")
    check('エンドレスはまちがいで終了', J(pg, 'V.cur.over') and J(pg, 'V.sheet') == 'over')
    J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;document.querySelectorAll('.choice,.opt,.word,[data-a=decide],[data-a=hint]').forEach(e=>e.click())")
    check('終了後は裏のボタンが効かない', J(pg, 'V.cur.n') == n0 and not J(pg, 'V.cur.won'))
    tap(pg, '[data-a=continue]'); check('続行で同じ連続数から再開', J(pg, 'V.cur.n') == n0 and J(pg, 'V.cur.contUsed') and not J(pg, 'V.cur.over'))
    # 8. 今日の1問: 解く→入り直すと結果、日付またぎ
    J(pg, "V.view='home';render()"); tap(pg, '[data-a=daily]'); check('今日の1問はカード形式', J(pg, 'V.cur.p.t') == 'fill'); solve(pg)
    d = J(pg, 'today()'); check('解いた日が記録される', J(pg, f"P.daily['{d}']") == 1)
    tap(pg, '[data-a=home]'); tap(pg, '[data-a=daily]'); check('入り直すと結果が出る', J(pg, 'V.cur.won') and J(pg, 'V.sheet') == 'win')
    J(pg, "delete P.daily[today()];start('daily',0);V.cur.date='2026-01-05';render()"); solve(pg)
    check('開いた日の問題として記録される', J(pg, "P.daily['2026-01-05']") == 1 and J(pg, f"P.daily['{d}']") is None)
    txt = J(pg, "(()=>{const c=V.cur;return t().shareText(dailyNo(c.date),'1 + 1 = 4','🟩',1,false,streak())})()"); check('シェア文に式が入る', '1 + 1 = 4' in txt and 'undefined' not in txt, txt)
    # 9. こわれた保存データでも起動する
    for bad in ['{bad', 'null', '[1]', '{"stars":null}', '{"daily":null}', '{"lang":"fr"}', '{"stars":{"1":-1,"2":1e9,"x":3}}', '{"hints":"<img src=x onerror=alert(1)>","best":"<b>"}']:
        pg2 = b.new_context(viewport={'width': 375, 'height': 667}).new_page(); errs = []
        pg2.on('pageerror', lambda e: errs.append(str(e))); pg2.add_init_script(f"try{{localStorage.setItem('zentei-v2',{json.dumps(bad)})}}catch(e){{}}")
        pg2.goto(URL, wait_until='domcontentloaded'); pg2.wait_for_timeout(150)
        ok = pg2.evaluate("!!document.querySelector('.logo')") and not errs
        if ok: pg2.click('[data-a=list]'); ok = pg2.evaluate("!!document.querySelector('.chrow')") and not errs
        check('こわれた保存: ' + bad[:24], ok, errs); pg2.close()
    # 12. エンドレスで終わったあと、ホームの「ステージ」はステージに行く(動画を頼まない)
    J(pg, "for(let n=1;n<=40;n++)P.stars[n]=3;start('endless',0);V.cur.over=true;V.sheet='over';render();V.view='home';render()")
    tap(pg, '[data-a=stages]'); check('終了後のステージボタンはステージへ', J(pg, "V.cur.mode") == 'stage' and J(pg, "V.cur.n") == 41)
    check('JSエラーなし', not pg.errs, pg.errs); pg.close()
    # 13. アプリ版(ネイティブを模擬): 動画広告・購入・広告中・レビュー依頼
    pg = page()
    J(pg, """window.__sent=[];window.webkit={messageHandlers:{native:{postMessage:m=>window.__sent.push(m)}}};P.hints=0;for(let n=1;n<=30;n++)P.stars[n]=3;start('stage',70);render()""")
    sent = lambda: J(pg, "window.__sent.map(m=>m.type+(m.for?':'+m.for:''))")
    tap(pg, '[data-a=hint]'); tap(pg, '[data-a=gethint]')
    check('ヒント補充で動画を頼む', 'rewarded:hint' in sent() and J(pg, 'P.hints') == 0)
    check('待っている間はボタンが押せない', J(pg, "document.querySelector('[data-a=gethint]').disabled"))
    J(pg, "window.onNative({type:'rewarded',ok:false,reason:'noad'})")
    check('在庫がないと知らせる・ヒントは増えない', J(pg, 'P.hints') == 0 and J(pg, 'V.notice') != '' and not J(pg, "document.querySelector('[data-a=gethint]').disabled"))
    tap(pg, '[data-a=gethint]'); J(pg, "window.onNative({type:'rewarded',ok:true})"); J(pg, "window.onNative({type:'rewarded',ok:true})")
    check('見終わったらヒント+3(二重の返事は無視)', J(pg, 'P.hints') == 3)
    J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;window.onNative({type:'pause'})"); n0 = len(sent()); J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;document.querySelectorAll('[data-a]').forEach(e=>e.click())")
    check('広告中はタップを無視', len(sent()) == n0 and J(pg, 'V.adOn')); J(pg, "window.onNative({type:'resume'})"); check('広告が閉じたら戻る', not J(pg, 'V.adOn'))
    J(pg, "V.view='set';render()"); tap(pg, '[data-a=buy]'); tap(pg, '[data-a=buy]', force=True)
    check('購入は二度送らない', sent().count('purchase') == 1)
    J(pg, "window.onNative({type:'product',price:'¥480'});window.onNative({type:'purchaseEnd'})")
    check('値段を表示する', '¥480' in J(pg, "document.querySelector('[data-a=buy]').textContent"))
    J(pg, "window.onNative({type:'premium',on:true})"); check('購入でヒント使い放題', J(pg, 'P.premium') and '∞' in (J(pg, "start('stage',70);render();document.querySelector('.hintb').textContent")))
    J(pg, "window.onNative({type:'premium',on:false})"); check('取り消されたら戻る', not J(pg, 'P.premium'))
    J(pg, "P.asked=[];P.lastAsk=0;for(let n=1;n<=59;n++)P.stars[n]=3;window.__sent=[];start('stage',60);render()")
    p = J(pg, 'V.cur.p')
    J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;(()=>{const p=V.cur.p;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+p.ans+'\"]').click()})()")
    pg.wait_for_timeout(1100); check('章の最後を一発で解くとレビューを頼む', 'review' in sent(), sent())
    J(pg, "window.__sent=[];P.stars={};for(let n=1;n<=89;n++)P.stars[n]=3;P.lastAsk=Date.now();start('stage',90);render()")
    J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;(()=>{const p=V.cur.p;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+p.ans+'\"]').click()})()")
    pg.wait_for_timeout(1100); check('30日以内は頼まない', 'review' not in sent(), sent())
    # QA追加: 広告中に20秒タイマーが止まり、あとから届いた ok を受け取る
    J(pg, "P.premium=false;P.hints=0;start('stage',70);V.sheet='nohint';render();window.__sent=[]")
    tap(pg, '[data-a=gethint]'); J(pg, "window.onNative({type:'pause'})"); pg.wait_for_timeout(100)
    J(pg, "window.onNative({type:'resume'});window.onNative({type:'rewarded',ok:true})")
    check('広告中に返事が来てもヒント+3', J(pg, 'P.hints') == 3, J(pg, 'P.hints'))
    # 同じまちがいを2回決めてもミスは1回
    J(pg, "P.stars={};for(let n=1;n<=69;n++)P.stars[n]=3;start('stage',70);render()")
    m = J(pg, """(()=>{const c=V.cur,p=c.p;if(p.t!=='fill')return -1;const cs=p.hand.filter(h=>h[0]==='c').map(h=>h.slice(2)),es=p.hand.filter(h=>h[0]==='e').map(h=>h.slice(2));
      for(const a of cs)for(const e of es){if(a===p.ans[0]&&e===p.ans[1])continue;c.sel={c:a,e};render();document.querySelector('[data-a=decide]').click();if(!c.won){const m1=c.miss;document.querySelector('[data-a=decide]')&&document.querySelector('[data-a=decide]').click();return [m1,c.miss]}}return -2})()""")
    check('同じまちがいの再決定はミスに数えない', isinstance(m, list) and m[0] == m[1], m)
    # ヒントで入れたカードは外せない・入り直しても残る
    J(pg, "P.premium=true;start('stage',70);render()")
    if J(pg, "V.cur.p.t") == 'fill':
        tap(pg, '[data-a=hint]'); lk = J(pg, 'V.cur.lock')
        J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;document.querySelector('[data-a=unslot][data-v=c]').click()")
        check('ヒントの条件カードは外せない', lk and J(pg, 'V.cur.sel.c') == J(pg, 'V.cur.p.ans[0]'))
        J(pg, "V.view='home';render();start('stage',70);render()")
        check('入り直してもヒントが残る', J(pg, 'V.cur.lock') and J(pg, 'V.cur.sel.c') == J(pg, 'V.cur.p.ans[0]'))
    # アプリ版の設定画面がスクロールなしで収まる
    for (w, h) in [(320, 568), (375, 667)]:
        pg.set_viewport_size({'width': w, 'height': h})
        for L in ['ja', 'en', 'zh-Hans', 'zh-Hant', 'ko', 'es', 'pt']:
            for lg in ['false', 'true']:
                o = J(pg, f"(()=>{{BGM.ok=true;V.privOpt=true;V.price='US$2.99';P.lang='{L}';P.large={lg};V.view='set';render();const s=document.querySelector('.settings');return s.scrollHeight-s.clientHeight<=4&&![...s.querySelectorAll('button,a,p')].some(e=>e.getBoundingClientRect().right>innerWidth+0.5)}})()")
                if not o: check(f'アプリ版の設定 {L} {lg} {w}x{h}', False)
    check('アプリ版の設定が収まる(320/375)', True)
    pg.set_viewport_size({'width': 375, 'height': 667})
    # 二度押し: シートが出た直後と、新しい問題の始めは押しても効かない
    J(pg, "P.premium=false;for(let n=1;n<=209;n++)P.stars[n]=3;start('stage',210);render()")
    J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;(()=>{const p=V.cur.p;V.readyAt=0;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+p.ans+'\"]').click()})()")
    pg.click('[data-a=next]'); check('勝った直後の「つぎへ」は効かない', J(pg, 'V.cur.n') == 210)
    pg.wait_for_timeout(650); pg.click('[data-a=next]'); n1 = J(pg, 'V.cur.n')
    J(pg, "document.querySelectorAll('.choice,.opt,.word').forEach(e=>e.click())")
    check('次の問題の始めは押しても効かない', n1 == 211 and J(pg, 'V.cur.tries') == 0 and not J(pg, 'V.cur.won'))
    J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;P.hints=5;start('stage',212);V.readyAt=0;render()"); J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;document.querySelector('[data-a=hint]').click();document.querySelector('[data-a=hint]').click()")
    check('ヒントの二度押しで2個減らない', J(pg, 'P.hints') == 4, J(pg, 'P.hints'))
    # 全画面広告: 「つぎへ」で区切りを知らせる / 評価を頼んだクリアは広告なし / 3回目の広告のあとだけ買い切りの1行
    J(pg, "window.__sent=[];P.asked=[];P.lastAsk=0;for(let n=1;n<=59;n++)P.stars[n]=3;delete P.stars[60];start('stage',60);V.readyAt=0;render()")
    J(pg, "sheetAt=0;V.readyAt=0;V.hintAt=0;(()=>{const p=V.cur.p;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+p.ans+'\"]').click()})()")
    check('評価を頼むクリアは cleared に review:true', J(pg, "window.__sent.some(m=>m.type==='cleared'&&m.review===true)"))
    tap(pg, '[data-a=next]'); check('「つぎへ」で breakpoint を送る', 'breakpoint' in sent())
    J(pg, "P.ads=2;window.onNative({type:'pause'});window.onNative({type:'resume',interstitial:true});V.cur.won=true;V.sheet='win';render()")
    check('3回目の全画面広告のあとに買い切りの1行', J(pg, "!!document.querySelector('.promo')"))
    J(pg, "window.onNative({type:'pause'});window.onNative({type:'resume',interstitial:true});V.promo=false;render()")
    check('4回目は出ない', J(pg, "!document.querySelector('.promo')"))
    y0 = J(pg, "(()=>{V.promo=false;render();return document.querySelector('[data-a=next]').getBoundingClientRect().top})()")
    y1 = J(pg, "(()=>{V.promo=true;render();return document.querySelector('[data-a=next]').getBoundingClientRect().top})()")
    check('買い切りの案内が出ても「つぎへ」の位置は同じ', abs(y0 - y1) < 1, (y0, y1)); J(pg, "V.promo=false;render()")
    J(pg, "(()=>{for(let n=1;n<=150;n++)P.stars[n]=3;start('stage',151);let k=151;while(V.cur.p.t!=='calc'){k++;start('stage',k)}V.readyAt=0;render();const p=V.cur.p;document.querySelector('.opt[data-v=\"'+((p.ans+1)%4)+'\"]').click()})()")
    check('計算問題のまちがいは赤字', J(pg, "!document.querySelector('.msg').classList.contains('info')"))
    # 広告が閉じても返事が来なければ5秒で戻る
    J(pg, "P.hints=0;start('stage',70);V.sheet='nohint';render()"); tap(pg, '[data-a=gethint]')
    J(pg, "window.onNative({type:'pause'});window.onNative({type:'resume'})"); pg.wait_for_timeout(5300)
    check('返事が来なくても5秒で戻る', not J(pg, 'V.wait') and J(pg, "!document.querySelector('[data-a=gethint]').disabled"))
    # 保存の控え: localStorage が古い/空なら控えを使う
    ctx2 = b.new_context(viewport={'width': 375, 'height': 667}); pg3 = ctx2.new_page()
    pg3.add_init_script("""localStorage.setItem('zentei-v2', JSON.stringify({at:1,stars:{1:3}}));window.__savedState=JSON.stringify({at:5,stars:{1:3,2:3,3:2}});window.webkit={messageHandlers:{native:{postMessage:()=>{}}}}""")
    pg3.goto(URL, wait_until='domcontentloaded'); check('控えのほうが新しければ控えを使う', J(pg3, 'Object.keys(P.stars).length') == 3)
    pg3.close(); pg3 = ctx2.new_page(); pg3.add_init_script("""localStorage.setItem('zentei-v2','[]');window.__savedState=JSON.stringify({at:5,stars:{1:3,2:3}})""")
    pg3.goto(URL, wait_until='domcontentloaded'); check('localStorage が壊れていたら控えを使う', J(pg3, 'Object.keys(P.stars).length') == 2)
    pg3.close(); pg3 = ctx2.new_page(); pg3.add_init_script("""localStorage.setItem('zentei-v2',JSON.stringify({hs:{s5:{lock:true,e:'constructor'},s6:{e:'__proto__'}}}))""")
    errs3 = []; pg3.on('pageerror', lambda e: errs3.append(str(e))); pg3.goto(URL, wait_until='domcontentloaded')
    J(pg3, "start('stage',5);render();start('stage',6);render()"); check('壊れたヒント記録でも開ける', not errs3, errs3); ctx2.close()
    # 救済は続けて使えない
    J(pg, "P.daily={};const d=today();P.daily[shift(d,-2)]=0;P.daily[shift(d,-3)]=2;V.view='home';render()")
    check('救済した日の次の日は救済できない', not J(pg, 'canRepair()'))
    pg4 = b.new_context(viewport={'width': 375, 'height': 667}).new_page(); pg4.add_init_script("localStorage.setItem('zentei-v2',JSON.stringify({lastAsk:Date.now()+400*864e5}))")
    pg4.goto(URL, wait_until='domcontentloaded'); check('未来の lastAsk は今に直す', J(pg4, 'P.lastAsk<=Date.now()')); pg4.close()
    # 2026-11 改訂の機能
    J(pg, "V.adOn=false;V.wait=null;pendingReward=null;V.buying=false;V.sheet=null;P.premium=false;P.notes=[];P.stars={};for(let n=1;n<=29;n++)P.stars[n]=3;start('stage',30);V.readyAt=0;render()")
    J(pg, "(()=>{const p=V.cur.p;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+p.ans+'\"]').click()})()")
    check('章の最後で「章クリア」と買い切りの案内', J(pg, "V.cur.chClear&&!!document.querySelector('.sheet .promo')&&document.querySelector('.sheet strong').textContent.includes('1')"))
    check('解いた前提がノートに入る', J(pg, "P.notes.length>0&&!!document.querySelector('.newnote')"))
    hb = J(pg, "P.hints"); J(pg, "window.onNative({type:'hints',n:10,tx:'t1'});window.onNative({type:'hints',n:10,tx:'t1'})")
    check('ヒント10個は同じ取引で1回だけ足す', J(pg, "P.hints") == hb + 10 and 'hintsDone' in sent())
    J(pg, "window.__sent=[];window.onNative({type:'hints',n:10,tx:'t0'})"); st = sent(); J(pg, "P.hints-=10;save()")
    check('控え(save)を送ってから hintsDone を返す', st[:2] == ['save', 'hintsDone'], st)
    J(pg, "P.hints=0;start('stage',50);V.readyAt=0;V.sheet='nohint';render();window.onNative({type:'hints',n:10,tx:'t2'})")
    check('買ったヒントの数がシートを閉じたあとも見える', J(pg, "V.sheet===null&&document.querySelector('.msg').textContent.includes('10')"))
    J(pg, "P.gift='';P.hints=2;P.daily={};start('daily',0);render()")
    check('今日の1問を開くとヒントを1つ贈る', J(pg, "P.hints") == 3 and J(pg, "P.gift===today()"))
    J(pg, "start('daily',0);render()"); check('ヒントの贈り物は1日1回', J(pg, "P.hints") == 3)
    J(pg, "(()=>{for(let k=0;k<60;k++){start('stage',61+k);const p=V.cur.p;if(p.t!=='fill'||p.eqs.length<3)continue;const cs=p.hand.filter(h=>h[0]==='c').map(h=>h.slice(2)),es=p.hand.filter(h=>h[0]==='e').map(h=>h.slice(2));for(const a of cs)for(const e of es){const ok=p.eqs.filter(q=>calc(q[0],[[a,e]]).v===q[1]).length;if(ok>0&&ok<p.eqs.length){V.readyAt=0;V.cur.sel={c:a,e};render();document.querySelector('[data-a=decide]').click();return}}}})()")
    check('惜しいときは何個合っているか言う', J(pg, "/[23]/.test(V.cur.msg)&&V.cur.err"), J(pg, "V.cur.msg"))
    # 前提検定: ヒントなし・まちがいは+10秒・10問で段位
    J(pg, "for(let n=1;n<=60;n++)P.stars[n]=3;V.view='home';render()"); tap(pg, '[data-a=rank]')
    check('検定は説明から始まる', J(pg, "V.sheet==='rankintro'")); tap(pg, '[data-a=rankgo][data-v=ten]')
    check('検定はヒントが使えない', J(pg, "document.querySelector('[data-a=hint]').disabled"))
    J(pg, "(()=>{const p=V.cur.p;V.readyAt=0;if(p.t==='fill'){const cs=p.hand.filter(h=>h[0]==='c').map(h=>h.slice(2));const a=cs.find(x=>x!==p.ans[0]);V.cur.sel={c:a,e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+((p.ans+1)%(p.t==='pick'?p.choices.length:4))+'\"]').click()})()")
    check('検定のまちがいは+10秒で続く', J(pg, "V.cur.pen") == 1 and not J(pg, "V.cur.over"))
    check('検定のまちがいの文に日本語の句点が混ざらない(英語)', '。' not in J(pg, "(()=>{const l=P.lang;P.lang='en';const c=V.cur,m=c.msg,p=c.pen;miss('x',null);const r=c.msg;c.msg=m;c.pen=p;c.tries--;P.lang=l;return r})()"))
    for i in range(10):
        J(pg, "(()=>{const p=V.cur.p;V.readyAt=0;sheetAt=0;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+p.ans+'\"]').click()})()")
        if i < 9: pg.wait_for_timeout(750)
    check('10問で段位が出る', J(pg, "V.sheet==='rankres'&&V.cur.result.sec>=10&&P.rankBest>=0"), J(pg, "[V.sheet,V.cur.n]"))
    # 3分で何問: 時間切れで結果、まちがいは -5秒
    J(pg, "V.sheet=null;V.view='home';render()"); tap(pg, '[data-a=rank]'); tap(pg, '[data-a=rankgo][data-v=blitz]')
    check('3分で何問が始まる', J(pg, "V.rk==='blitz'&&!V.sheet&&!!document.getElementById('clock')"))
    for i in range(2):
        J(pg, "(()=>{const p=V.cur.p;V.readyAt=0;sheetAt=0;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+p.ans+'\"]').click()})()"); pg.wait_for_timeout(750)
    J(pg, "RK.acc=179.5"); pg.wait_for_timeout(1200)
    check('3分たつと何問解けたか出る', J(pg, "V.sheet==='blitzres'&&V.cur.result.n===2&&P.blitzBest>=2"), J(pg, "[V.sheet,V.cur.n]"))
    check('JSエラーなし(アプリ版)', not pg.errs, pg.errs); pg.close()
    # 13b. 収益まわり(2026-12): 今月の30問・過去の1問・★の取り返し・スキップ・+30秒・前提パス・バナー
    pg = page(390, 844)
    J(pg, "window.__sent=[];window.webkit={messageHandlers:{native:{postMessage:m=>window.__sent.push(m)}}};for(let n=1;n<=60;n++)P.stars[n]=3;render()")
    sent = lambda: J(pg, "window.__sent.map(m=>m.type+(m.for?':'+m.for:'')+(m.id?':'+m.id:''))")
    reward = lambda: J(pg, "window.onNative({type:'rewarded',ok:true})")
    tap(pg, '[data-a=pack]'); check('今月の30問は最初の3問だけ開いている', J(pg, "document.querySelectorAll('.cell:not([disabled])').length") == 3)
    tap(pg, '[data-a=packopen]'); check('つづきは動画を頼む', 'rewarded:pack' in sent() and J(pg, "packOpen(ymNow())") == 3)
    J(pg, "window.onNative({type:'rewarded',ok:false})"); check('動画を途中で閉じたら開かない', J(pg, "packOpen(ymNow())") == 3)
    tap(pg, '[data-a=packopen]'); reward(); reward(); check('動画1本で3問だけ開く(二重の返事は無視)', J(pg, "packOpen(ymNow())") == 6)
    tap(pg, '.cell:not([disabled])'); check('問題が始まる', J(pg, "V.cur.mode") == 'pack'); solve(pg)
    check('星がつき、ステージの記録は変わらない', J(pg, "P.pk[ymNow()+'-1']") == 3 and J(pg, 'cleared()') == 60)
    J(pg, "start('pack',ymNow()+'-6');render()"); solve(pg); tap(pg, '[data-a=next]'); check('開いた分を解き終えたら一覧に戻る', J(pg, 'V.view') == 'pack')
    check('先の月・始まる前の月へは行けない', J(pg, "(()=>{const o=V.ym;document.querySelectorAll('[data-a=pmonth]').forEach(e=>{e.disabled=false;e.click()});return V.ym<=ymNow()&&V.ym>=PACK_FROM})()"))
    # 過去の1問
    J(pg, "P.daily={};P.daily[shift(today(),-1)]=1;V.view='cal';V.sheet=null;V.month=new Date(new Date().getFullYear(),new Date().getMonth()-1,1);render()")
    d0 = J(pg, "document.querySelector('button.day').dataset.v"); st0 = J(pg, 'streak()')
    tap(pg, 'button.day'); check('過去の日は確認のシートが出る', J(pg, 'V.sheet') == 'arch'); tap(pg, '[data-a=archgo]'); check('過去の日は動画を頼む', 'rewarded:arch' in sent()); reward()
    check('見終わるとその日の問題が始まる', J(pg, "V.cur.mode") == 'past' and J(pg, 'V.cur.date') == d0); solve(pg)
    check('過去の分は記録に残り、連続記録は増えない', J(pg, f"P.past['{d0}']") == 1 and J(pg, 'streak()') == st0 and J(pg, f"P.daily['{d0}']") is None)
    tap(pg, '[data-a=tocal]'); check('カレンダーのその月に戻る', J(pg, 'V.view') == 'cal' and J(pg, "!!document.querySelector('.day.late')"))
    check('今日・先の日・古すぎる日は選べない', not J(pg, "canPast(today())||canPast(shift(today(),1))||canPast('2025-12-31')"))
    # 星・スキップ・ヒントのすすめ
    J(pg, "delete P.stars[70];start('stage',70);V.cur.tries=1;render()"); solve(pg); check('★2 で正解', J(pg, 'P.stars[70]') == 2)
    tap(pg, '[data-a=star3]'); reward(); check('動画で★3になる', J(pg, 'P.stars[70]') == 3 and J(pg, "!document.querySelector('[data-a=star3]')"))
    J(pg, "start('stage',71);render()"); check('はじめはとばせない', J(pg, "!document.querySelector('[data-a=skip]')"))
    J(pg, "V.cur.tries=1;miss('x',null);render()"); check('2回まちがえるとヒントをすすめる', J(pg, "!!document.querySelector('.hintb.nudge')&&V.cur.msg.includes(t().nudge)"))
    J(pg, "V.cur.tries=3;miss('x',null);render()"); tap(pg, '[data-a=skip]'); reward()
    check('とばすと次へ。星はつかない', J(pg, 'V.cur.n') == 72 and J(pg, 'P.skip[71]') == 1 and J(pg, 'P.stars[71]') is None)
    J(pg, "for(let n=61;n<=70;n++)P.stars[n]=3;"); check('とばした次が「つづき」になる', J(pg, 'nextStage()') == 72)
    J(pg, "start('stage',71);render()"); solve(pg); check('あとで解けば、とばした印が消える', J(pg, 'P.skip[71]') is None)
    # エンドレスの続行は3回まで
    J(pg, "start('endless',5);render()")
    for k in range(3):
        J(pg, "V.cur.over=true;V.sheet='over';render()"); tap(pg, '[data-a=continue]'); reward()
    J(pg, "V.cur.over=true;V.sheet='over';render()"); check('続行は3回まで', J(pg, 'V.cur.contUsed') == 3 and J(pg, "!document.querySelector('[data-a=continue]')"))
    # +30秒は1回
    J(pg, "V.rk='blitz';RK.bonus=0;start('rank',4);V.cur.pen=2;RK.acc=200;RK.from=0;blitzEnd()"); tap(pg, '[data-a=more30]'); reward()
    check('+30秒で続きから(まちがいの数も引き継ぐ)', J(pg, "V.cur.n===4&&V.cur.pen===2&&!V.sheet&&BLITZ+RK.bonus===210"))
    J(pg, "rkRun(false);RK.acc=999;blitzEnd()"); check('+30秒は1回だけ', J(pg, "!document.querySelector('[data-a=more30]')"))
    # 脳年齢
    J(pg, "rkRun(false);V.sheet=null;V.view='home';render()"); tap(pg, '[data-a=rank]'); tap(pg, '[data-a=rankgo][data-v=age]')
    for i in range(6):
        J(pg, "(()=>{const p=V.cur.p;V.readyAt=0;sheetAt=0;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v=\"'+p.ans+'\"]').click()})()")
        if i < 5: pg.wait_for_timeout(750)
    check('6問で脳年齢が出る・お楽しみだと書く', J(pg, "V.sheet==='ageres'&&P.ageBest===V.cur.result.age&&P.ages.length===1&&document.querySelector('.sheet').textContent.includes(t().ageNote)"), J(pg, "[V.sheet,V.cur.n]"))
    check('脳年齢は18〜70歳で、遅いほど上がる', J(pg, "(()=>{let p=0;for(let x=0;x<2000;x++){const a=ageOf(x);if(!Number.isInteger(a)||a<p||a<18||a>70)return false;p=a}return ageOf(0)===18&&ageOf(9999)===70})()"))
    J(pg, "V.cur.result={sec:90,age:35,best:false};window.__sent=[];render()"); tap(pg, '[data-a=rankshare]'); check('脳年齢をシェアできる(リンクつき)', J(pg, "(()=>{const m=window.__sent.find(x=>x.type==='share');return m.text.includes('35')&&m.text.includes('apps.apple.com')})()"))
    check('60問までは段位と3分は選べない', J(pg, "(()=>{const o=P.stars;P.stars={};for(let n=1;n<=15;n++)P.stars[n]=3;V.sheet='rankintro';render();const x=[...document.querySelectorAll('[data-a=rankgo]')].map(e=>e.disabled).join();P.stars=o;return x})()") == 'false,true,true')
    # EX
    J(pg, "rkRun(false);V.sheet=null;V.view='home';render()"); tap(pg, '[data-a=ex]'); check('EX は最初の5問だけ開いている', J(pg, "document.querySelectorAll('.cell:not([disabled])').length") == 5)
    n0 = len(sent()); tap(pg, '[data-a=exopen]'); check('EX のつづきは動画を頼む', 'rewarded:ex' in sent()[n0:] and J(pg, 'exOpen()') == 5); reward(); reward(); check('動画1本で1問開く', J(pg, 'exOpen()') == 6)
    tap(pg, '[data-a=explay][data-v="1"]'); a = J(pg, 'V.cur.p.ans'); check('数字を入れるまで決定は押せない', J(pg, "document.querySelector('[data-a=exgo]').disabled"))
    for x in a[:-1] + [next(d for d in range(10) if d not in a)]: tap(pg, f'[data-a=exkey][data-v="{x}"]')
    tap(pg, '[data-a=exgo]'); check('まちがいは回数に数える', J(pg, 'V.cur.tries') == 1 and not J(pg, 'V.cur.won')); tap(pg, '[data-a=exgo]'); check('同じ答えをもう一度送っても数えない', J(pg, 'V.cur.tries') == 1)
    tap(pg, f'[data-a=excell][data-v="{len(a)-1}"]'); tap(pg, f'[data-a=exkey][data-v="{a[-1]}"]'); tap(pg, '[data-a=exgo]'); check('EX を解くと星がつく', J(pg, 'V.cur.won') and J(pg, 'P.ex[1]') == 2)
    tap(pg, '[data-a=next]'); check('つぎは謎の計算', J(pg, 'V.cur.n') == 2 and J(pg, 'V.cur.p.k') == 'op'); tap(pg, '[data-a=exkey][data-v="0"]'); tap(pg, '[data-a=exkey][data-v="7"]'); check('0 のあとに打っても、ふつうの数になる', J(pg, 'V.cur.in[0]') == '7'); tap(pg, '[data-a=exkey][data-v="del"]')
    for x in str(J(pg, 'V.cur.p.ans[0]')): tap(pg, f'[data-a=exkey][data-v="{x}"]')
    tap(pg, '[data-a=exgo]'); check('謎の計算の答えと、☆の正体が出る', J(pg, 'V.cur.won') and 'a ☆ b' in J(pg, "document.querySelector('.sheet').innerText"))
    J(pg, "P.hints=9;start('ex',5);render()"); h0 = J(pg, 'P.hints')
    while J(pg, 'hintOk(V.cur)'): tap(pg, '[data-a=hint]')
    check('EX のヒントは前提→数字の順で、全部使えば答えになる', J(pg, "V.cur.pickR===V.cur.p.oi&&V.cur.in.map(Number).join()===V.cur.p.ans.join()") and h0 - J(pg, 'P.hints') == 3); tap(pg, '[data-a=exgo]'); check('合体問題が解ける', J(pg, 'V.cur.won'))
    check('50問ぜんぶ、正解を入れれば解ける', J(pg, "(()=>{const b=[];for(let n=1;n<=50;n++){start('ex',n);const c=V.cur;c.in=c.p.ans.map(String);if(c.p.k==='both')c.pickR=c.p.oi;render();V.readyAt=0;document.querySelector('[data-a=exgo]').click();if(!V.cur.won)b.push(n)}return b})()") == [])
    J(pg, "V.sheet=null;V.view='ex';render();window.onNative({type:'premium',on:false,ex:true})"); check('EX を買えば50問開く(広告なしにはならない)', J(pg, "exOpen()===50&&!P.premium")); J(pg, "window.onNative({type:'premium',on:false})"); check('返金されたら戻る', J(pg, 'exOpen()') == 6)
    # バナー
    J(pg, "V.sheet=null;V.view='home';render();window.onNative({type:'banner',h:60})")
    check('ホームではバナーの分だけ下があく', J(pg, "parseFloat(getComputedStyle(document.querySelector('main')).paddingBottom)>=80"))
    J(pg, "start('stage',5);render()"); check('問題の画面にバナーは出さない', J(pg, "window.__sent.filter(m=>m.type==='view').pop().banner===false&&parseFloat(getComputedStyle(document.querySelector('main')).paddingBottom)<40"))
    # プラン
    J(pg, "V.view='home';render()"); check('商品がないうちはプランを出さない', J(pg, "!document.querySelector('[data-a=shop]')"))
    J(pg, "window.onNative({type:'product',price:'¥480',hintsPrice:'¥160',plans:{y:'¥1,800',ym:'¥150',m:'¥300',life:'¥2,400',trial:7}})"); tap(pg, '[data-a=shop]')
    tx = J(pg, "document.querySelector('main').innerText"); check('プランに値段・月あたり・無料期間・自動更新・規約が出る', all(x in tx for x in ['¥1,800', '¥150', '7日間', '¥300', '¥2,400', '自動で更新', '利用規約', 'プライバシー', '復元']), tx)
    tap(pg, '[data-a=plan][data-v=yearly]'); tap(pg, '[data-a=plan][data-v=monthly]', force=True); check('プランの購入は二度送らない', [x for x in sent() if x.startswith('purchase')] == ['purchase:yearly'])
    J(pg, "window.onNative({type:'premium',on:true,pass:true,sub:true})")
    check('前提パスで全部開く・バナーなし・管理ボタン', J(pg, "packOpen('2026-12')===30&&!adView()&&!!document.querySelector('[data-a=manage]')"))
    J(pg, "P.daily={};V.view='cal';V.month=new Date(new Date().getFullYear(),new Date().getMonth()-1,1);render()"); tap(pg, 'button.day:not(.late)'); check('前提パスなら過去の日もすぐ解ける', J(pg, "V.cur.mode") == 'past')
    J(pg, "V.view='pack';V.pw=1;V.ym=ymNow();render()"); check('パスなら届いた週の10問が開く', J(pg, "document.querySelectorAll('.cell:not([disabled])').length") == 10)
    check('まだ届かない週・先の月・71番は開かない', J(pg, "[1,2,3,4].every(w=>packCan(ymNow()+'-'+(21+w*10))===(weekDay(ymNow(),w)<=today()))&&!packCan(ymShift(ymNow(),1)+'-31')&&!packCan(ymNow()+'-71')"))
    J(pg, "start('pack',ymNow()+'-40');render()"); solve(pg); tap(pg, '[data-a=next]'); check('週の10問目のつぎは一覧へ', J(pg, 'V.view') == 'pack')
    n1 = J(pg, "P.st.m[ymNow()][0]"); J(pg, "start('pack',ymNow()+'-40');render()"); solve(pg); check('同じ問題を解き直しても成績は増えない', J(pg, "P.st.m[ymNow()][0]") == n1 and n1 > 0)
    check('解いた記録が能力の材料になる', J(pg, "P.st.r.length>0&&P.st.d.includes(today())"))
    check('能力は0〜100。速いほど・一発正解が多いほど上がる', J(pg, "(()=>{const a=skills(Array(30).fill([10,7])),b=skills(Array(30).fill([300,4])),e=skills([]);return a.slice(0,4).join()==='100,100,100,100'&&b.slice(0,4).join()==='0,0,0,0'&&[a,b,e].flat().every(x=>Number.isInteger(x)&&x>=0&&x<=100)})()"))
    J(pg, "P.st.r=Array(45).fill([30,7]);P.ages=[['2026-12-01',40]];V.view='stats';render()"); check('パスなら能力グラフと脳年齢の推移(1回分でも)が出る', J(pg, "!!document.querySelector('.radar .pv')&&!!document.querySelector('.agel')&&!document.querySelector('.veil')&&!/NaN|undefined/.test(document.querySelector('main').innerHTML)"))
    J(pg, "P.pass=false;render()"); check('パスがなければ能力グラフはぼかす', J(pg, "!!document.querySelector('.veil')&&!document.querySelector('.agel')")); J(pg, "P.pass=true;P.ages=[]")
    J(pg, "P.st.c={same:[4,1],any:[5,5],even:[3,2],odd:[6,6]};V.view='home';render()"); tap(pg, '[data-a=stats]'); check('パスの成績に苦手な条件が出る', J(pg, "document.querySelector('.stat.c li span').textContent===flat(PH.ja.c.same)"))
    J(pg, "window.onNative({type:'premium',on:true,pass:false,sub:false});P.pku={};V.pw=0;V.ym=ymNow();V.view='stats';render()"); check('パスがなければ、くわしい成績は出ない', J(pg, "!document.querySelector('.stat')"))
    check('パスがなければ、週の10問は開かない', not J(pg, "packCan(ymNow()+'-31')"))
    J(pg, "V.view='pack';render()"); n0 = len(sent()); tap(pg, '[data-a=packopen]'); check('買い切りの人も、選べば動画で開ける(無料では開かない)', J(pg, "packOpen(ymNow())") == 3 and 'rewarded:pack' in sent()[n0:]); reward()
    check('動画のあと3問開く', J(pg, "packOpen(ymNow())") == 6)
    J(pg, "window.onNative({type:'premium',on:false,pass:false})"); check('期限が切れたら戻る', not J(pg, 'P.pass||P.premium'))
    J(pg, "flushSave()"); sv = J(pg, "localStorage.getItem('zentei-v2')"); pg.evaluate("s=>localStorage.setItem('zentei-v2',s)", sv); pg.reload(); pg.wait_for_timeout(300)
    check('開けた数・過去の記録が保存される', J(pg, "P.pku[ymNow()]") == 3 and J(pg, f"P.past['{d0}']") == 1 and J(pg, "Object.keys(P.pk).length") >= 2)
    check('JSエラーなし(収益)', not pg.errs, pg.errs); pg.close()
    # 14. ブラウザ版の制限(#all なし)
    ctx = b.new_context(viewport={'width': 375, 'height': 667}); pg = ctx.new_page(); pg.goto(URL.replace('#all', ''), wait_until='domcontentloaded'); pg.wait_for_timeout(200)
    J(pg, "for(let n=1;n<=60;n++)P.stars[n]=3;V.view='home';render()"); tap(pg, '[data-a=stages]')
    check('ブラウザ版は61問目でアプリへ案内', J(pg, 'V.sheet') == 'getapp')
    J(pg, "P.hints=0;start('stage',30);render()"); tap(pg, '[data-a=hint]'); check('ブラウザ版はヒント補充なし', J(pg, 'V.sheet') == 'nohint' and J(pg, "!document.querySelector('[data-a=gethint]')"))
    J(pg, "V.cur.mode='endless';V.cur.over=true;V.sheet='over';render()"); check('ブラウザ版は続行なし', J(pg, "!document.querySelector('[data-a=continue]')"))
    J(pg, "P.hints=0;P.gift='';start('daily',0);render()"); check('ブラウザ版は毎日のヒントを贈らない', J(pg, "P.hints") == 0)
    pg.close()
    # 言語: 端末の言語で切り替わる / 全言語で全キーが文字列を返す
    for loc, want in [('ja-JP', 'ja'), ('en-US', 'en'), ('zh-CN', 'zh-Hans'), ('zh-TW', 'zh-Hant'), ('zh-HK', 'zh-Hant'), ('zh-Hans-HK', 'zh-Hans'), ('zh-Hant-TW', 'zh-Hant'), ('ko-KR', 'ko'), ('es-MX', 'es'), ('pt-BR', 'pt'), ('th-TH', 'en')]:
        pg = page(locale=loc); check(f'端末の言語 {loc} → {want}', J(pg, 'P.lang') == want, J(pg, 'P.lang')); pg.close()
    pg = page()
    miss = J(pg, """(()=>{const out=[];for(const L of Object.keys(TXT)){for(const k of Object.keys(TXT.en)){const v=TXT[L][k];if(v===undefined)out.push(L+'.'+k);}
      for(const side of ['c','e'])for(const k of Object.keys(PH.en[side]))if(typeof PH[L][side][k]!=='string'||!PH[L][side][k])out.push(L+'.'+side+'.'+k);
      for(const k of Object.keys(TXT.ja.coach))if(!TXT[L].coach[k])out.push(L+'.coach.'+k);}return out})()""")
    check('全言語で文言が欠けていない', not miss, miss)
    same = J(pg, """(()=>{const out=[];for(const L of Object.keys(TXT)){if(L==='en')continue;let n=0,tot=0;for(const k of Object.keys(TXT.en)){const a=TXT.en[k],b=TXT[L][k];if(typeof a==='string'&&a.length>3){tot++;if(a===b)n++;}}out.push(L+':'+n+'/'+tot);}return out})()""")
    print('     英語のまま残っている文言数', same); pg.close()
    # 10. 英語
    pg = page(locale='en-US'); check('英語圏では英語になる', J(pg, 'P.lang') == 'en' and J(pg, 'document.title') == '1+1=4: Make the Rule')
    J(pg, "for(let n=1;n<=300;n++)P.stars[n]=3;"); allt = J(pg, "(()=>{let s='';for(const n of [91,123,160,215]){start('stage',n);render();s+=document.querySelector('main').innerText;V.cur.won=true;V.sheet='win';render();s+=document.querySelector('main').innerText}V.view='home';render();s+=document.querySelector('main').innerText;return s})()")
    check('英語画面に全角記号がない', not any(ch in allt for ch in '？（）・、。'), [ch for ch in '？（）・、。' if ch in allt]); pg.close()
    # 11. レイアウト: 全300問 × 状態3 × 言語2 × 文字2 を各画面サイズで
    for (w, h) in [(320, 568), (360, 640), (375, 667), (390, 844), (430, 932)]:
        pg = page(w, h); res = J(pg, SCAN); bad = [r for r in res if not r.startswith('minScale')]
        check(f'レイアウト {w}x{h}', not bad, f'{len(bad)}件 ' + ' | '.join(bad[:6])); print('    ', ' '.join(r for r in res if r.startswith('minScale')))
        for v in ['home', 'list', 'chap', 'cal', 'set', 'notes']:
            for lg in ['false', 'true']:
              for L in ['ja', 'en', 'zh-Hans', 'zh-Hant', 'ko', 'es', 'pt']:
                o = J(pg, f"(()=>{{P.lang='{L}';P.large={lg};V.view='{v}';V.month=null;render();const m=document.querySelector('main');return m.scrollHeight>innerHeight+1||[...m.querySelectorAll('button,span,strong')].some(e=>{{const r=e.getBoundingClientRect();return r.right>innerWidth+0.5||r.bottom>innerHeight+0.5}})}})()")
                if o: check(f'  {v} {L} {"大" if lg=="true" else "標準"} {w}x{h}', False)
                if v == 'notes' and J(pg, "(()=>{const l=[...document.querySelectorAll('.notes li')].pop(),c=document.querySelector('.calhead');return l.getBoundingClientRect().bottom>c.getBoundingClientRect().top+1})()"): check(f'  ノートとページ送りが重なる {L} {w}x{h}', False)
        # 新しいシート(検定・章クリア・ヒント0)もはみ出さない
        J(pg, "window.webkit={messageHandlers:{native:{postMessage:()=>{}}}};V.price='US$2.99';V.hprice='US$0.99'")
        for L in ['ja', 'en', 'zh-Hans', 'zh-Hant', 'ko', 'es', 'pt']:
            for lg in ['false', 'true']:
                for sh in ["P.ageBest=35;start('rank',0);V.sheet='rankintro'", "V.rk='age';start('rank',5);V.cur.pen=2;V.cur.result={sec:95,age:38,best:false};V.sheet='ageres'", "V.rk='blitz';start('rank',12);V.cur.result={n:12,best:false};P.blitzBest=15;V.cur.pen=3;V.sheet='blitzres'", "V.rk='ten';start('rank',9);V.cur.result={sec:245,g:4,best:false};P.rankBest=3;P.rankSec=200;V.cur.pen=2;V.sheet='rankres'", "P.premium=false;P.chAds={3:4};start('stage',90);V.cur.won=true;V.cur.chClear=true;V.cur.newNote=12;V.sheet='win'", "P.premium=false;start('stage',50);V.sheet='nohint'"]:
                    o = J(pg, f"(()=>{{P.lang='{L}';P.large={lg};{sh};render();const m=document.querySelector('main');return m.scrollHeight>innerHeight+1||[...m.querySelectorAll('button,span,strong,p')].some(e=>{{const r=e.getBoundingClientRect();return r.right>innerWidth+0.5||r.bottom>innerHeight+0.5}})}})()")
                    if o: check(f'  シート {sh[:30]} {L} {"大" if lg=="true" else "標準"} {w}x{h}', False)
        # プラン・今月の30問・過去の1問のシート・★の取り返し・スキップ・バナーつきのホーム
        for L in ['ja', 'en', 'zh-Hans', 'zh-Hant', 'ko', 'es', 'pt']:
            for lg in ['false', 'true']:
                for sh in ["V.view='home'", "V.view='pack';V.ym=ymNow()", "V.view='cal';V.archDate='2026-11-03';V.sheet='arch'", "P.premium=true;V.view='pack'", "V.view='pack';V.pw=4;V.ym=ymNow()", "V.pw=0;P.st.r=[];V.view='stats'", "V.plans.ex='US$2.99';P.exOwn=false;P.exu=0;V.view='ex'", "start('ex',5);V.cur.msg=t().exNg", "start('ex',49);V.cur.msg=t().exHint", "start('ex',48);V.cur.msg=t().exForm+': '+opHint(EX_DATA[47])", "start('ex',37);V.cur.won=true;V.sheet='win'", "start('ex',46)", "P.stars[90]=1;start('stage',90);V.cur.won=true;V.cur.newNote=12;V.sheet='win'", "delete P.stars[170];start('stage',170);V.cur.tries=4;V.cur.msg=t().near(2,3)+explain([3,4],['same','dbl'])", "P.stars[170]=3;start('pack','2026-12-30');V.cur.won=true;V.sheet='win'", "V.view='set'"]:
                    o = J(pg, f"(()=>{{P.lang='{L}';P.large={lg};P.premium=false;P.pass=false;V.pw=0;V.sheet=null;V.month=null;V.plans={{y:'US$14.99',ym:'US$1.25',m:'US$2.99',life:'US$19.99',trial:7}};document.documentElement.style.setProperty('--ad','68px');{sh};render();const m=document.querySelector('main');return m.scrollHeight>innerHeight+1||[...m.querySelectorAll('button,span,strong,p,small')].some(e=>{{const r=e.getBoundingClientRect();return r.right>innerWidth+0.5||r.left<-0.5||r.bottom>innerHeight+0.5}})}})()")
                    if o: check(f'  新画面 {sh[:44]} {L} {"大" if lg=="true" else "標準"} {w}x{h}', False)
                o = J(pg, f"(()=>{{P.lang='{L}';P.large={lg};P.premium=false;P.pass=false;V.view='shop';V.sheet=null;render();const m=document.querySelector('.shop');return m.scrollWidth>m.clientWidth+1||[...m.querySelectorAll('button,em,b,small,a')].some(e=>{{const r=e.getBoundingClientRect();return r.right>innerWidth+0.5||e.scrollWidth>e.clientWidth+1&&e.tagName==='BUTTON'}})}})()")
                if not o: o = J(pg, "(()=>{P.pass=true;P.ages=[['2026-12-01',70],['2026-12-02',18]];P.st={r:Array(50).fill([30,7]),d:[today()],m:{[ymNow()]:[888,700]},c:{dbl:[9,1],sum10:[9,2],same3:[9,3],near:[9,7],big:[9,8],any:[9,9]}};V.view='stats';render();P.pass=false;const m=document.querySelector('.shop');return m.scrollWidth>m.clientWidth+1||[...m.querySelectorAll('small,span')].some(e=>e.getBoundingClientRect().right>innerWidth+.5)})()")
                if o: check(f'  プラン {L} {"大" if lg=="true" else "標準"} {w}x{h}', False)
        pg.close()
    b.close()
print('\n結果:', '全部OK' if not fails else f'{len(fails)}件 失敗'); sys.exit(1 if fails else 0)
