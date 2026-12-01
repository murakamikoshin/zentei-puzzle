// ---- 画面と操作 ----
const TXT = {
  ja: {
    doc: '1+1=4 前提パズル', title: '前提パズル', daily: '今日の1問', stages: 'ステージ', endless: 'エンドレス', list: 'ステージ一覧', cal: 'カレンダー', set: '設定', home: 'ホーム',
    begin: 'はじめる', notyet: 'まだ解いていない', done: '解いた', streak: n => `連続 ${n}日`, best: n => `ベスト ${n}問`, lockE: '1章をクリアすると遊べる', lockD: 'ステージ3をクリアすると遊べる',
    stage: n => `ステージ ${n}`, run: n => `エンドレス ${n}問目`, hint: 'ヒント',
    askPick: 'ぜんぶの式が正しくなる前提は？', askCalc: 'この前提だと、答えは？', askFill: 'カードを入れて、ぜんぶの式を正しくしよう',
    coach: { 1: '1+1=4 が正しくなる前提を作ろう。青と朱色のカードをタップ', 2: '使わないカードもある。1+3=4 はこわさないように', 3: '入れたカードは、タップすると戻せる', 121: '3つ並ぶ式は、左から2つずつ。途中の答えにも前提を使う', 122: 'まず 1+2 を計算。その答えと 3 で、もう一度' },
    l2r: '左から2つずつ計算する。途中の答えにも前提を使う', first: '両方当てはまるときは、上の前提を使う', rule: n => `前提${n}`, ruleOne: '前提', cond: 'どんなとき？', eff: 'どうなる？', decide: 'これで決定',
    wrong: (e, v) => `この前提だと ${e} は ${v} になる`, whyNot: (e, c, v) => `${e} は「${c}」ではないので、ふつうに計算して ${v}`, tooBig: e => `この前提だと ${e} は 999 より大きくなる`,
    wrongCalc: 'ちがう。前提をもう一度読んでみよう', firstStep: (s, by) => `まず ${s}（${by}）。つづきは？`, plain: 'ふつうの計算',
    right: '正解', next: 'つぎへ', again: 'もう一度', over: 'おしまい', ran: n => `${n}問 連続で正解`, answerWas: '正解は', cont: '動画を見て続ける', contFree: '1回だけ続ける',
    share: '結果をシェア', copied: 'コピーした', allDone: '全300ステージをクリア', try: n => `${n}回目で正解`,
    noHint: 'ヒントがない', getHint: '動画を見てヒントを3個もらう', getHintFree: 'ヒントを3個もらう', close: 'とじる', ch: n => `${n}章`,
    lang: '言語', size: '文字の大きさ', normal: '標準', large: '大きい', sound: '音', on: 'あり', off: 'なし', premium: '広告なし＋ヒント使い放題', buy: '購入する', restore: '購入を復元', bought: '購入済み',
    repair: '動画を見て、きのうの連続記録を守る', repairFree: 'きのうの連続記録を守る',
    shareText: (n, eq, sq, t, h, s) => `1+1=4 前提パズル #${n}\n${eq}\n${sq} ${t}回目で正解${h ? ' 💡' : ''}・🔥${s}日`,
    week: ['日', '月', '火', '水', '木', '金', '土'], ok: '◯', ng: '✕', q: '？', dot: ' ・ ', paren: s => `（${s}）`, loc: 'ja-JP',
  },
  en: {
    doc: '1+1=4: Make the Rule', title: 'Make the Rule', daily: "Today's puzzle", stages: 'Stages', endless: 'Endless', list: 'All stages', cal: 'Calendar', set: 'Settings', home: 'Home',
    begin: 'Start', notyet: 'Not solved yet', done: 'Solved', streak: n => `${n}-day streak`, best: n => `Best: ${n}`, lockE: 'Finish Chapter 1 to unlock', lockD: 'Clear Stage 3 to unlock',
    stage: n => `Stage ${n}`, run: n => `Endless #${n}`, hint: 'Hints',
    askPick: 'Which rule makes every equation true?', askCalc: "Using this rule, what's the answer?", askFill: 'Place cards to make every equation true',
    coach: { 1: 'Make a rule where 1+1=4 is true. Tap the blue card, then the orange one', 2: "You won't need every card. Don't break 1+3=4", 3: 'Tap a placed card to take it back', 121: 'With three numbers, go two at a time from the left. The rule also applies to the running answer', 122: 'Do 1+2 first. Then use that answer with 3' },
    l2r: 'Go left to right, two numbers at a time. Rules also apply to the running answer', first: 'If both rules apply, use Rule 1', rule: n => `Rule ${n}`, ruleOne: 'Rule', cond: 'When?', eff: 'Then what?', decide: 'Check',
    wrong: (e, v) => `With this rule, ${e} = ${v}`, whyNot: (e, c, v) => `${e} isn't "${c}", so calculate normally: ${v}`, tooBig: e => `With this rule, ${e} goes over 999`,
    wrongCalc: 'Not quite. Read the rule again', firstStep: (s, by) => `First, ${s} (${by}). What comes next?`, plain: 'normal calculation',
    right: 'Correct', next: 'Next', again: 'Play again', over: 'Game over', ran: n => `Streak: ${n}`, answerWas: 'The answer was', cont: 'Watch a video to continue', contFree: 'Continue once',
    share: 'Share result', copied: 'Copied', allDone: 'All 300 stages cleared', try: n => n === 1 ? 'Solved first try' : `Solved in ${n} tries`,
    noHint: 'No hints left', getHint: 'Watch a video for 3 hints', getHintFree: 'Get 3 hints', close: 'Close', ch: n => `Chapter ${n}`,
    lang: 'Language', size: 'Text size', normal: 'Normal', large: 'Large', sound: 'Sound', on: 'On', off: 'Off', premium: 'No ads + unlimited hints', buy: 'Buy', restore: 'Restore purchase', bought: 'Purchased',
    repair: "Watch a video to save yesterday's streak", repairFree: "Save yesterday's streak",
    shareText: (n, eq, sq, t, h, s) => `1+1=4 #${n}\n${eq}\n${sq}${h ? ' 💡' : ''} · 🔥${s}`,
    week: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], ok: '✓', ng: '✗', q: '?', dot: ' · ', paren: s => ` (${s})`,
  },
};
// 前提の文は「条件カード + は、 + 効果カード」。カードの文字は置く前も後も変わらない。「|」は改行してよい位置。
const PH = {
  ja: {
    c: { '4': '4が入った|計算', '0': '0が入った|計算', same: '同じ数字|どうし', even: '偶数|どうし', odd: '奇数|どうし', big: '左のほうが|大きいとき', dbl: '片方がもう片方の|2倍のとき', near: '1ちがいの|数字どうし', sum10: '足して10になる|数字どうし', same3: '同じ数字が|3つならぶとき', any: 'すべての|計算', add: '足し算の|とき', times: 'かけ算の|とき', minus: 'ひき算の|とき' },
    e: { '4': '答えが|4になる', '0': '答えが|0になる', same: '答えが|左の数になる', even: '答えが奇数なら|1ふやす', odd: '答えが偶数なら|1ふやす', big: '答えが|大きい方になる', dbl: '答えを|2倍にする', mul: 'かけ算の|答えにする', x5: '左の数を|5倍にする', plus1: '答えを|1ふやす', ten: '答えが|10になる', right: '答えが|右の数になる' },
    sep: 'は、',
  },
  en: {
    c: { '4': 'Either number is 4', '0': 'Either number is 0', same: 'Both numbers match', even: 'Both numbers are even', odd: 'Both numbers are odd', big: 'Left number is bigger', dbl: 'One is double the other', near: 'Numbers are 1 apart', sum10: 'Numbers add up to 10', same3: 'Three matching numbers in a row', any: 'Any calculation', add: 'It is addition', times: 'It is multiplication', minus: 'It is subtraction' },
    e: { '4': 'the answer is 4', '0': 'the answer is 0', same: 'the answer is the left number', even: 'if the answer is odd, add 1', odd: 'if the answer is even, add 1', big: 'the answer is the bigger number', dbl: 'double the answer', mul: 'multiply instead', x5: 'the answer is 5 × the left number', plus1: 'add 1 to the answer', ten: 'the answer is 10', right: 'the answer is the right number' },
    sep: ' → ',
  },
};
// ---- 追加の言語。足りない文言は英語にフォールバックする ----
const L10N = {
  'zh-Hans': {
    t: {
      doc: '1+1=4：规则你来定', title: '规则你来定', daily: '今日一题', stages: '关卡', endless: '无尽模式', list: '全部关卡', cal: '日历', set: '设置', home: '主页',
      begin: '开始', notyet: '未解答', done: '已解答', streak: n => `连续${n}天`, best: n => `最高纪录 ${n}题`, lockE: '通关第1章后解锁', lockD: '通过第3关后解锁',
      stage: n => `第${n}关`, run: n => `无尽 第${n}题`, hint: '提示',
      askPick: '哪条规则能让所有算式都成立？', askCalc: '按照规则，答案是多少？', askFill: '放入卡片，让所有算式都成立',
      coach: { 1: '定一条规则，让“1+1=4”成立。先点蓝色卡片，再点橙色卡片', 2: '有些卡片用不上。注意别让 1+3=4 不成立', 3: '点一下已放入的卡片就能拿回来', 121: '三个数相加时，从左边起每次算两个。中间的结果也要套用规则', 122: '先算 1+2，再用得到的结果和 3 计算' },
      l2r: '从左到右，每次算两个数。中间的结果也要套用规则', first: '两条都符合时，用规则1', rule: n => `规则${n}`, ruleOne: '规则', cond: '什么时候？', eff: '会怎样？', decide: '确定',
      wrong: (e, v) => `按这条规则，${e} = ${v}`, whyNot: (e, c, v) => `${e} 不符合“${c}”，所以照常计算得 ${v}`, tooBig: e => `按这条规则，${e} 会超过 999`,
      wrongCalc: '不对哦，再读一遍规则吧', firstStep: (s, by) => `先算 ${s}（${by}）。接下来呢？`, plain: '普通计算',
      right: '答对了！', next: '下一题', again: '再来一次', over: '游戏结束', ran: n => `连续答对${n}题`, answerWas: '正确答案是', cont: '看视频继续', contFree: '继续挑战（限1次）',
      share: '分享结果', copied: '已复制', allDone: '300关全部通关', try: n => n === 1 ? '一次就答对' : `第${n}次答对`,
      noHint: '提示用完了', getHint: '看视频获得3个提示', getHintFree: '获得3个提示', close: '关闭', ch: n => `第${n}章`,
      lang: '语言', size: '文字大小', normal: '标准', large: '大', sound: '音效', on: '开', off: '关', premium: '去广告＋无限提示', buy: '购买', restore: '恢复购买', bought: '已购买',
      repair: '看视频保住昨天的连续记录', repairFree: '保住昨天的连续记录',
      shareText: (n, eq, sq, t, h, s) => `1+1=4：规则你来定 #${n}\n${eq}\n${sq} 第${t}次答对${h ? ' 💡' : ''} · 🔥${s}天`, week: ['日', '一', '二', '三', '四', '五', '六'], q: '？', paren: s => `（${s}）`, loc: 'zh-CN',
    },
    p: {
      c: { '4': '其中一个数是4', '0': '其中一个数是0', same: '两个数相同', even: '两个数都是偶数', odd: '两个数都是奇数', big: '左边的数更大', dbl: '一个数是|另一个的2倍', near: '两个数相差1', sum10: '两个数加起来是10', same3: '连续三个相同的数', any: '任意计算', add: '是加法时', times: '是乘法时', minus: '是减法时' },
      e: { '4': '答案是4', '0': '答案是0', same: '答案是左边的数', even: '答案是奇数，|就再加1', odd: '答案是偶数，|就再加1', big: '答案是较大的数', dbl: '答案乘以2', mul: '改为相乘', x5: '答案是|左边数的5倍', plus1: '答案再加1', ten: '答案是10', right: '答案是右边的数' },
      sep: ' → ',
    },
  },
  'zh-Hant': {
    t: {
      doc: '1+1=4：規則你來定', title: '規則你來定', daily: '今日一題', stages: '關卡', endless: '無盡模式', list: '全部關卡', cal: '日曆', set: '設定', home: '首頁',
      begin: '開始', notyet: '尚未解答', done: '已解答', streak: n => `連續${n}天`, best: n => `最高紀錄 ${n}題`, lockE: '通關第1章後解鎖', lockD: '通過第3關後解鎖',
      stage: n => `第${n}關`, run: n => `無盡 第${n}題`, hint: '提示',
      askPick: '哪條規則能讓所有算式都成立？', askCalc: '照規則來算，答案是多少？', askFill: '放入卡片，讓所有算式都成立',
      coach: { 1: '訂一條規則，讓「1+1=4」成立。先點藍色卡片，再點橘色卡片', 2: '有些卡片用不到。注意別讓 1+3=4 不成立', 3: '點一下已放入的卡片就能拿回來', 121: '三個數相加時，從左邊起每次算兩個。中間的結果也要套用規則', 122: '先算 1+2，再用得到的結果和 3 計算' },
      l2r: '從左到右，每次算兩個數。中間的結果也要套用規則', first: '兩條都符合時，用規則1', rule: n => `規則${n}`, ruleOne: '規則', cond: '什麼時候？', eff: '會怎樣？', decide: '確定',
      wrong: (e, v) => `照這條規則，${e} = ${v}`, whyNot: (e, c, v) => `${e} 不符合「${c}」，所以照常計算得 ${v}`, tooBig: e => `照這條規則，${e} 會超過 999`,
      wrongCalc: '不對喔，再讀一遍規則吧', firstStep: (s, by) => `先算 ${s}（${by}）。接下來呢？`, plain: '普通計算',
      right: '答對了！', next: '下一題', again: '再玩一次', over: '遊戲結束', ran: n => `連續答對${n}題`, answerWas: '正確答案是', cont: '看影片繼續', contFree: '繼續挑戰（限1次）',
      share: '分享結果', copied: '已複製', allDone: '300關全部通關', try: n => n === 1 ? '一次就答對' : `第${n}次答對`,
      noHint: '提示用完了', getHint: '看影片獲得3個提示', getHintFree: '獲得3個提示', close: '關閉', ch: n => `第${n}章`,
      lang: '語言', size: '文字大小', normal: '標準', large: '大', sound: '音效', on: '開', off: '關', premium: '移除廣告＋無限提示', buy: '購買', restore: '回復購買', bought: '已購買',
      repair: '看影片保住昨天的連續紀錄', repairFree: '保住昨天的連續紀錄',
      shareText: (n, eq, sq, t, h, s) => `1+1=4：規則你來定 #${n}\n${eq}\n${sq} 第${t}次答對${h ? ' 💡' : ''} · 🔥${s}天`, week: ['日', '一', '二', '三', '四', '五', '六'], q: '？', paren: s => `（${s}）`, loc: 'zh-TW',
    },
    p: {
      c: { '4': '其中一個數是4', '0': '其中一個數是0', same: '兩個數相同', even: '兩個數都是偶數', odd: '兩個數都是奇數', big: '左邊的數較大', dbl: '一個數是|另一個的2倍', near: '兩個數相差1', sum10: '兩個數加起來是10', same3: '連續三個相同的數', any: '任意計算', add: '是加法時', times: '是乘法時', minus: '是減法時' },
      e: { '4': '答案是4', '0': '答案是0', same: '答案是左邊的數', even: '答案是奇數，|就再加1', odd: '答案是偶數，|就再加1', big: '答案是較大的數', dbl: '答案乘以2', mul: '改為相乘', x5: '答案是|左邊數的5倍', plus1: '答案再加1', ten: '答案是10', right: '答案是右邊的數' },
      sep: ' → ',
    },
  },
  ko: {
    t: {
      doc: '1+1=4: 규칙을 만드는 퍼즐', title: '규칙을 만드는 퍼즐', daily: '오늘의 문제', stages: '스테이지', endless: '무한 모드', list: '전체 스테이지', cal: '달력', set: '설정', home: '홈',
      begin: '시작하기', notyet: '아직 안 풀었어요', done: '풀었어요', streak: n => `${n}일 연속`, best: n => `최고 기록 ${n}문제`, lockE: '1장을 클리어하면 열려요', lockD: '스테이지 3을 클리어하면 열려요',
      stage: n => `스테이지 ${n}`, run: n => `무한 모드 ${n}번 문제`, hint: '힌트',
      askPick: '모든 식이 성립하는 규칙은?', askCalc: '이 규칙대로 하면 답은?', askFill: '카드를 넣어 모든 식이 성립하게 만드세요',
      coach: { 1: '"1+1=4"가 성립하는 규칙을 만들어 보세요. 파란 카드와 주황 카드를 차례로 누르세요', 2: '안 쓰는 카드도 있어요. 1+3=4는 그대로 맞아야 해요', 3: '넣은 카드는 누르면 되돌릴 수 있어요', 121: '수가 세 개면 왼쪽부터 두 수씩 계산해요. 중간에 나온 답에도 규칙을 적용해요', 122: '먼저 1+2를 계산해요. 그 답과 3으로 한 번 더 계산해요' },
      l2r: '왼쪽부터 두 수씩 계산해요. 중간에 나온 답에도 규칙을 적용해요', first: '두 규칙에 모두 해당하면 규칙 1을 적용해요', rule: n => `규칙 ${n}`, ruleOne: '규칙', cond: '어떤 경우에?', eff: '어떻게 될까요?', decide: '확인',
      wrong: (e, v) => `이 규칙대로 하면 ${e} = ${v}`, whyNot: (e, c, v) => `${e}: "${c}"에 해당하지 않아서 그냥 계산하면 ${v}`, tooBig: e => `이 규칙대로 하면 ${e}의 답이 999를 넘어요`,
      wrongCalc: '틀렸어요. 규칙을 다시 읽어 보세요', firstStep: (s, by) => `먼저 ${s}(${by}). 다음은?`, plain: '그냥 계산',
      right: '정답', next: '다음', again: '다시 하기', over: '게임 오버', ran: n => `${n}문제 연속 정답`, answerWas: '정답은', cont: '광고 보고 이어하기', contFree: '한 번만 이어하기',
      share: '결과 공유', copied: '복사했어요', allDone: '스테이지 300개 모두 클리어!', try: n => n === 1 ? '한 번에 정답' : `${n}번 만에 정답`,
      noHint: '힌트를 다 썼어요', getHint: '광고 보고 힌트 3개 받기', getHintFree: '힌트 3개 받기', close: '닫기', ch: n => `${n}장`,
      lang: '언어', size: '글자 크기', normal: '보통', large: '크게', sound: '소리', on: '켬', off: '끔', premium: '광고 제거 + 힌트 무제한', buy: '구매하기', restore: '구매 복원', bought: '구매 완료',
      repair: '광고 보고 어제 끊긴 연속 기록 되살리기', repairFree: '어제 끊긴 연속 기록 되살리기', paren: s => `(${s})`,
      shareText: (n, eq, sq, t, h, s) => `1+1=4 규칙을 만드는 퍼즐 #${n}\n${eq}\n${sq} ${t}번 만에 정답${h ? ' 💡' : ''} · 🔥${s}일`, week: ['일', '월', '화', '수', '목', '금', '토'], loc: 'ko-KR',
    },
    p: {
      c: { '4': '두 수 중에 4가 있음', '0': '두 수 중에 0이 있음', same: '두 수가 같음', even: '두 수가 모두 짝수', odd: '두 수가 모두 홀수', big: '왼쪽 수가 더 큼', dbl: '한쪽이 다른 쪽의 2배', near: '두 수의 차가 1', sum10: '두 수의 합이 10', same3: '같은 수가 3개 연속', any: '어떤 계산이든', add: '덧셈일 때', times: '곱셈일 때', minus: '뺄셈일 때' },
      e: { '4': '답은 4', '0': '답은 0', same: '답은 왼쪽 수', even: '답이 홀수면 1을 더함', odd: '답이 짝수면 1을 더함', big: '답은 둘 중 큰 수', dbl: '답의 2배', mul: '곱셈으로 바꿈', x5: '답은 왼쪽 수의 5배', plus1: '답에 1을 더함', ten: '답은 10', right: '답은 오른쪽 수' },
      sep: ' → ',
    },
  },
  es: {
    t: {
      doc: '1+1=4: Tú pones las reglas', title: 'Tú pones las reglas', daily: 'Reto de hoy', stages: 'Niveles', endless: 'Sin fin', list: 'Capítulos', cal: 'Calendario', set: 'Configuración', home: 'Inicio',
      begin: 'Empezar', notyet: 'Sin resolver', done: 'Resuelto', streak: n => `Racha de ${n} ${n === 1 ? 'día' : 'días'}`, best: n => `Récord: ${n}`, lockE: 'Termina el capítulo 1 para jugar', lockD: 'Pasa el nivel 3 para jugar',
      stage: n => `Nivel ${n}`, run: n => `Sin fin #${n}`, hint: 'Pistas',
      askPick: '¿Con qué regla se cumplen todas las sumas?', askCalc: 'Con esta regla, ¿cuál es el resultado?', askFill: 'Coloca cartas para que se cumplan todas las sumas',
      coach: { 1: 'Crea una regla para que 1+1=4 sea verdad. Toca la carta azul y luego la naranja', 2: 'No se usan todas las cartas. 1+3=4 debe seguir siendo verdad', 3: 'Toca una carta ya colocada para quitarla', 121: 'Con tres números, ve de dos en dos desde la izquierda. La regla también se aplica al resultado parcial', 122: 'Primero haz 1+2. Luego usa ese resultado con 3' },
      l2r: 'De izquierda a derecha, de dos en dos. Las reglas también se aplican al resultado parcial', first: 'Si se cumplen las dos, usa la regla 1', rule: n => `Regla ${n}`, ruleOne: 'Regla', cond: '¿Cuándo?', eff: '¿Qué pasa?', decide: 'Verificar',
      wrong: (e, v) => `Con esta regla, ${e} = ${v}`, whyNot: (e, c, v) => `${e} no cumple "${c}": cuenta normal, ${v}`, tooBig: e => `Con esta regla, ${e} supera 999`,
      wrongCalc: 'Incorrecto. Vuelve a leer la regla', firstStep: (s, by) => `Primero, ${s} (${by}). ¿Y después?`, plain: 'cuenta normal',
      right: 'Correcto', next: 'Siguiente', again: 'Jugar otra vez', over: 'Fin', ran: n => `Aciertos seguidos: ${n}`, answerWas: 'La respuesta era', cont: 'Ver un video para continuar', contFree: 'Continuar una vez',
      share: 'Compartir', copied: 'Copiado', allDone: '¡Completaste los 300 niveles!', try: n => n === 1 ? 'Resuelto a la primera' : `Resuelto en ${n} intentos`,
      noHint: 'No quedan pistas', getHint: 'Ver un video y recibir 3 pistas', getHintFree: 'Obtener 3 pistas', close: 'Cerrar', ch: n => `Capítulo ${n}`,
      lang: 'Idioma', size: 'Tamaño del texto', normal: 'Normal', large: 'Grande', sound: 'Sonido', on: 'Sí', off: 'No', premium: 'Sin anuncios + pistas sin fin', buy: 'Comprar', restore: 'Restaurar compra', bought: 'Comprado',
      repair: 'Ver un video para salvar la racha de ayer', repairFree: 'Salvar la racha de ayer', week: ['D', 'L', 'M', 'M', 'J', 'V', 'S'], loc: 'es-419',
    },
    p: {
      c: { '4': 'Uno de los dos es\u00a04', '0': 'Uno de los dos es\u00a00', same: 'Dos números iguales', even: 'Dos números pares', odd: 'Dos números impares', big: 'El de la izquierda es mayor', dbl: 'Uno es el doble del otro', near: 'La diferencia es\u00a01', sum10: 'Los dos suman\u00a010', same3: 'Tres iguales seguidos', any: 'Cualquier cuenta', add: 'Es una suma', times: 'Es una multiplicación', minus: 'Es una resta' },
      e: { '4': 'el resultado es\u00a04', '0': 'el resultado es\u00a00', same: 'el resultado es el de la izquierda', even: 'si el resultado es impar, súmale\u00a01', odd: 'si el resultado es par, súmale\u00a01', big: 'el resultado es el mayor', dbl: 'duplica el resultado', mul: 'multiplica en vez de eso', x5: 'el resultado es el de la izquierda ×\u00a05', plus1: 'súmale\u00a01 al resultado', ten: 'el resultado es\u00a010', right: 'el resultado es el de la derecha' },
      sep: ' → ',
    },
  },
  pt: {
    t: {
      doc: '1+1=4: Você faz as regras', title: 'Você faz as regras', daily: 'Desafio do dia', stages: 'Fases', endless: 'Sem fim', list: 'Capítulos', cal: 'Calendário', set: 'Ajustes', home: 'Início',
      begin: 'Começar', notyet: 'Ainda não resolvido', done: 'Resolvido', streak: n => `Sequência de ${n} ${n === 1 ? 'dia' : 'dias'}`, best: n => `Recorde: ${n}`, lockE: 'Conclua o capítulo 1 para liberar', lockD: 'Conclua a fase 3 para liberar',
      stage: n => `Fase ${n}`, run: n => `Sem fim #${n}`, hint: 'Dicas',
      askPick: 'Qual regra deixa todas as contas certas?', askCalc: 'Com esta regra, qual é o resultado?', askFill: 'Coloque cartas para deixar todas as contas certas',
      coach: { 1: 'Crie uma regra que faça 1+1=4 ser verdade. Toque na carta azul e depois na laranja', 2: 'Você não vai usar todas as cartas. Não estrague 1+3=4', 3: 'Toque em uma carta colocada para retirá-la', 121: 'Com três números, vá de dois em dois a partir da esquerda. A regra também vale para o resultado parcial', 122: 'Primeiro faça 1+2. Depois use esse resultado com 3' },
      l2r: 'Da esquerda para a direita, de dois em dois. As regras também valem para o resultado parcial', first: 'Se as duas valerem, use a regra 1', rule: n => `Regra ${n}`, ruleOne: 'Regra', cond: 'Quando?', eff: 'O que acontece?', decide: 'Conferir',
      wrong: (e, v) => `Com esta regra, ${e} = ${v}`, whyNot: (e, c, v) => `${e} não se encaixa em "${c}": conta normal, ${v}`, tooBig: e => `Com esta regra, ${e} passa de 999`,
      wrongCalc: 'Não é isso. Leia a regra de novo', firstStep: (s, by) => `Primeiro, ${s} (${by}). E depois?`, plain: 'conta normal',
      right: 'Correto', next: 'Próxima', again: 'Jogar de novo', over: 'Fim', ran: n => `Acertos seguidos: ${n}`, answerWas: 'A resposta era', cont: 'Ver um vídeo para continuar', contFree: 'Continuar uma vez',
      share: 'Compartilhar', copied: 'Copiado', allDone: 'Você concluiu as 300 fases!', try: n => n === 1 ? 'Resolvido de primeira' : `Resolvido em ${n} tentativas`,
      noHint: 'Acabaram as dicas', getHint: 'Ver um vídeo e ganhar 3 dicas', getHintFree: 'Ganhar 3 dicas', close: 'Fechar', ch: n => `Capítulo ${n}`,
      lang: 'Idioma', size: 'Tamanho do texto', normal: 'Normal', large: 'Grande', sound: 'Som', on: 'Sim', off: 'Não', premium: 'Sem anúncios + dicas sem fim', buy: 'Comprar', restore: 'Restaurar compra', bought: 'Comprado',
      repair: 'Ver um vídeo para salvar a sequência de ontem', repairFree: 'Salvar a sequência de ontem', week: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], loc: 'pt-BR',
    },
    p: {
      c: { '4': 'Um dos dois é\u00a04', '0': 'Um dos dois é\u00a00', same: 'Dois números iguais', even: 'Dois números pares', odd: 'Dois números ímpares', big: 'O da esquerda é maior', dbl: 'Um é o dobro do outro', near: 'A diferença é\u00a01', sum10: 'Os dois somam\u00a010', same3: 'Três iguais seguidos', any: 'Qualquer conta', add: 'É uma soma', times: 'É uma multiplicação', minus: 'É uma subtração' },
      e: { '4': 'o resultado é\u00a04', '0': 'o resultado é\u00a00', same: 'o resultado é o da esquerda', even: 'se o resultado for ímpar, adicione\u00a01', odd: 'se o resultado for par, adicione\u00a01', big: 'o resultado é o maior', dbl: 'dobre o resultado', mul: 'multiplique em vez disso', x5: 'o resultado é o da esquerda ×\u00a05', plus1: 'adicione\u00a01 ao resultado', ten: 'o resultado é\u00a010', right: 'o resultado é o da direita' },
      sep: ' → ',
    },
  },
};
TXT.en.loc = 'en-US';
for (const k of Object.keys(L10N)) { TXT[k] = Object.assign({}, TXT.en, L10N[k].t); PH[k] = L10N[k].p; }
Object.assign(TXT.ja, { bgm: 'BGM', sound: '効果音', zeroEven: '0 も偶数' }); Object.assign(TXT.en, { bgm: 'Music', sound: 'Sound effects', zeroEven: '0 counts as even' });
Object.assign(TXT['zh-Hans'], { bgm: '音乐', zeroEven: '0 也是偶数' }); Object.assign(TXT['zh-Hant'], { bgm: '音樂', zeroEven: '0 也是偶數' }); Object.assign(TXT.ko, { bgm: '배경음악', sound: '효과음', zeroEven: '0도 짝수예요' });
Object.assign(TXT.es, { bgm: 'Música', sound: 'Efectos', zeroEven: 'El 0 también es par' }); Object.assign(TXT.pt, { bgm: 'Música', sound: 'Efeitos', zeroEven: 'O 0 também é par' });
Object.assign(TXT.ja, { rate: 'このアプリを評価する', loading: '読み込み中…', noAd: 'いまは動画を用意できない。少しあとで、もう一度ためしてね', restoreNone: '復元できる購入が見つからなかった',
  premiumNote: '広告なし。ヒント・続行・記録の救済も動画なしで使える', privacy: 'プライバシーポリシー', contact: 'お問い合わせ', license: 'ライセンス', privOpt: 'プライバシーの設定',
  webEnd: 'ここから先はアプリで', webEndNote: 'ブラウザ版はここまで。アプリ版(無料)なら300問すべて遊べる', webHint: 'ブラウザ版はヒントの補充がない。アプリ版(無料)なら動画を見て補充できる', getApp: 'アプリを入手(無料)' }); Object.assign(TXT.en, { rate: 'Rate this app', loading: 'Loading…', noAd: 'No video available right now. Please try again in a moment', restoreNone: 'No purchase to restore was found',
  premiumNote: 'No ads. Hints, continues and streak saves without videos', privacy: 'Privacy policy', contact: 'Contact', license: 'Licenses', privOpt: 'Privacy settings',
  webEnd: 'Continue in the app', webEndNote: 'The web version ends here. Play all 300 stages in the free app', webHint: "Hints can't be refilled on the web. In the free app, watch a video to refill", getApp: 'Get the app (free)' }); Object.assign(TXT['zh-Hans'], { rate: '给这个应用评分', loading: '加载中…', noAd: '暂时没有可播放的视频，请稍后再试', restoreNone: '没有找到可恢复的购买',
  premiumNote: '去广告。提示、续关、保住记录都不用看视频', privacy: '隐私政策', contact: '联系我们', license: '许可信息', privOpt: '隐私设置',
  webEnd: '后面请在应用中继续', webEndNote: '网页版到此为止。免费应用可以玩全部300关', webHint: '网页版不能补充提示。免费应用里看视频就能补充', getApp: '获取应用（免费）' }); Object.assign(TXT['zh-Hant'], { rate: '為這個 App 評分', loading: '載入中…', noAd: '目前沒有可播放的影片，請稍後再試', restoreNone: '找不到可回復的購買',
  premiumNote: '移除廣告。提示、接關、保住紀錄都不用看影片', privacy: '隱私權政策', contact: '聯絡我們', license: '授權資訊', privOpt: '隱私權設定',
  webEnd: '後面請在 App 中繼續', webEndNote: '網頁版到此為止。免費 App 可以玩全部300關', webHint: '網頁版不能補充提示。免費 App 裡看影片就能補充', getApp: '取得 App（免費）' });
Object.assign(TXT.ko, { rate: '앱 평가하기', loading: '불러오는 중…', noAd: '지금은 광고를 불러올 수 없어요. 잠시 후 다시 시도해 주세요', restoreNone: '복원할 구매 내역이 없어요',
  premiumNote: '광고 없음. 힌트·이어하기·기록 되살리기도 광고 없이', privacy: '개인정보 처리방침', contact: '문의하기', license: '라이선스', privOpt: '개인정보 설정',
  webEnd: '이어서는 앱에서', webEndNote: '웹 버전은 여기까지예요. 무료 앱에서 300스테이지를 모두 즐길 수 있어요', webHint: '웹 버전에서는 힌트를 채울 수 없어요. 무료 앱에서는 광고를 보고 채울 수 있어요', getApp: '앱 받기(무료)' }); Object.assign(TXT.es, { rate: 'Calificar la app', loading: 'Cargando…', noAd: 'No hay videos disponibles ahora. Intenta de nuevo en un momento', restoreNone: 'No se encontró ninguna compra para restaurar',
  premiumNote: 'Sin anuncios. Pistas, continuar y salvar racha sin videos', privacy: 'Privacidad', contact: 'Contacto', license: 'Licencias', privOpt: 'Opciones de privacidad',
  webEnd: 'Sigue en la app', webEndNote: 'La versión web llega hasta aquí. En la app gratis juegas los 300 niveles', webHint: 'En la web no se recargan pistas. En la app gratis, mira un video para recargar', getApp: 'Obtener la app (gratis)' }); Object.assign(TXT.pt, { rate: 'Avaliar o app', loading: 'Carregando…', noAd: 'Nenhum vídeo disponível agora. Tente de novo daqui a pouco', restoreNone: 'Nenhuma compra para restaurar foi encontrada',
  premiumNote: 'Sem anúncios. Dicas, continuar e salvar sequência sem vídeos', privacy: 'Privacidade', contact: 'Contato', license: 'Licenças', privOpt: 'Opções de privacidade',
  webEnd: 'Continue no app', webEndNote: 'A versão web termina aqui. No app grátis você joga as 300 fases', webHint: 'Na web não dá para recarregar dicas. No app grátis, veja um vídeo para recarregar', getApp: 'Baixar o app (grátis)' });
Object.assign(TXT['ja'], { hintCond: s => `ヒント: 条件は「${s}」`, hintEff: s => `ヒント: 効果は「${s}」`, hintDrop: 'ヒント: ちがうものを1つ消した', noMoreHint: 'これ以上のヒントはない', lockedByHint: 'ヒントで入れたカードは動かせない', tapBlue: '左の列の青いカードをタップ', tapOrange: '右の列の朱色のカードをタップ' });
Object.assign(TXT['en'], { hintCond: s => `Hint: the condition is "${s}"`, hintEff: s => `Hint: the effect is "${s}"`, hintDrop: 'Hint: one wrong option removed', noMoreHint: 'No more hints for this one', lockedByHint: 'A card placed by a hint stays put', tapBlue: 'Tap a blue card in the left column', tapOrange: 'Tap an orange card in the right column' });
Object.assign(TXT['zh-Hans'], { hintCond: s => `提示：条件是“${s}”`, hintEff: s => `提示：效果是“${s}”`, hintDrop: '提示：去掉了一个错误选项', noMoreHint: '这一题没有更多提示了', lockedByHint: '提示放入的卡片不能移动', tapBlue: '点左列的蓝色卡片', tapOrange: '点右列的橙色卡片' });
Object.assign(TXT['zh-Hant'], { hintCond: s => `提示：條件是「${s}」`, hintEff: s => `提示：效果是「${s}」`, hintDrop: '提示：去掉了一個錯誤選項', noMoreHint: '這一題沒有更多提示了', lockedByHint: '提示放入的卡片不能移動', tapBlue: '點左列的藍色卡片', tapOrange: '點右列的橘色卡片' });
Object.assign(TXT['ko'], { hintCond: s => `힌트: 조건은 "${s}"`, hintEff: s => `힌트: 효과는 "${s}"`, hintDrop: '힌트: 틀린 것을 하나 지웠어요', noMoreHint: '이 문제는 더 이상 힌트가 없어요', lockedByHint: '힌트로 넣은 카드는 옮길 수 없어요', tapBlue: '왼쪽 줄의 파란 카드를 누르세요', tapOrange: '오른쪽 줄의 주황 카드를 누르세요' });
Object.assign(TXT['es'], { hintCond: s => `Pista: la condición es "${s}"`, hintEff: s => `Pista: el efecto es "${s}"`, hintDrop: 'Pista: se quitó una opción incorrecta', noMoreHint: 'No hay más pistas para este', lockedByHint: 'La carta puesta por una pista no se mueve', tapBlue: 'Toca una carta azul de la columna izquierda', tapOrange: 'Toca una carta naranja de la columna derecha' });
Object.assign(TXT['pt'], { hintCond: s => `Dica: a condição é "${s}"`, hintEff: s => `Dica: o efeito é "${s}"`, hintDrop: 'Dica: uma opção errada foi removida', noMoreHint: 'Não há mais dicas para esta', lockedByHint: 'A carta colocada pela dica não sai', tapBlue: 'Toque numa carta azul da coluna esquerda', tapOrange: 'Toque numa carta laranja da coluna direita' });
// ライセンス表記(全言語共通。英語のまま表示するのが通例)
for (const k of Object.keys(TXT)) TXT[k].licenseText = 'Numerals: Yusei Magic — Copyright The Yusei Magic Project Authors. Licensed under the SIL Open Font License, Version 1.1 (https://openfontlicense.org).';
for (const [k, v] of Object.entries({"ja": "購入は承認待ち。承認されると自動で使えるようになる", "en": "Purchase is pending approval. It will unlock automatically", "zh-Hans": "购买正在等待批准，批准后会自动生效", "zh-Hant": "購買正在等待核准，核准後會自動生效", "ko": "구매 승인을 기다리는 중이에요. 승인되면 자동으로 적용돼요", "es": "La compra espera aprobación. Se activará sola", "pt": "A compra aguarda aprovação. Será ativada sozinha"})) TXT[k].pending = v;
Object.assign(TXT['ja'], { cont2: 'つづきから', chapProg: (c, n) => `${c}章 ${n} / 30`, notes: '前提ノート', noteCount: (a, b) => `${a} / ${b}`, noteNew: n => `前提ノートに追加（${n}個目）`, noteLock: '？？？', noteEmpty: '解いた前提がここにたまる', page: (a, b) => `${a} / ${b}ページ`, near: (ok, n) => `${n}つ中${ok}つは合ってる。`, gift: '今日のヒントを1つプレゼント', chClear: n => `${n}章クリア`, adsSeen: n => `この章で見た広告 ${n}回`, pitch: '広告を消して、ヒントも使い放題に', hintPack: 'ヒント10個', hintsAdded: n => `ヒントが ${n}個 ふえた`, thisWeek: '今週' });
Object.assign(TXT['en'], { cont2: 'Continue', chapProg: (c, n) => `Chapter ${c}  ${n} / 30`, notes: 'Rule Notebook', noteCount: (a, b) => `${a} / ${b}`, noteNew: n => `New rule in your notebook (#${n})`, noteLock: '???', noteEmpty: 'Rules you solve are collected here', page: (a, b) => `Page ${a} / ${b}`, near: (ok, n) => `${ok} of ${n} are right. `, gift: 'Here is a free hint for today', chClear: n => `Chapter ${n} clear`, adsSeen: n => `Ads in this chapter: ${n}`, pitch: 'Remove ads and get unlimited hints', hintPack: '10 hints', hintsAdded: n => `+${n} hints`, thisWeek: 'This week' });
Object.assign(TXT['zh-Hans'], { cont2: '继续', chapProg: (c, n) => `第${c}章 ${n} / 30`, notes: '前提笔记', noteCount: (a, b) => `${a} / ${b}`, noteNew: n => `已加入前提笔记（第${n}个）`, noteLock: '？？？', noteEmpty: '解开的前提会收集在这里', page: (a, b) => `第${a} / ${b}页`, near: (ok, n) => `${n}个式子里对了${ok}个。`, gift: '送你今天的1个提示', chClear: n => `第${n}章通关`, adsSeen: n => `这一章看到的广告：${n}次`, pitch: '去掉广告，提示无限用', hintPack: '提示10个', hintsAdded: n => `提示增加了${n}个`, thisWeek: '本周' });
Object.assign(TXT['zh-Hant'], { cont2: '繼續', chapProg: (c, n) => `第${c}章 ${n} / 30`, notes: '前提筆記', noteCount: (a, b) => `${a} / ${b}`, noteNew: n => `已加入前提筆記（第${n}個）`, noteLock: '？？？', noteEmpty: '解開的前提會收集在這裡', page: (a, b) => `第${a} / ${b}頁`, near: (ok, n) => `${n}個式子裡對了${ok}個。`, gift: '送你今天的1個提示', chClear: n => `第${n}章過關`, adsSeen: n => `這一章看到的廣告：${n}次`, pitch: '移除廣告，提示無限用', hintPack: '提示10個', hintsAdded: n => `提示增加了${n}個`, thisWeek: '本週' });
Object.assign(TXT['ko'], { cont2: '이어서 하기', chapProg: (c, n) => `${c}장 ${n} / 30`, notes: '전제 노트', noteCount: (a, b) => `${a} / ${b}`, noteNew: n => `전제 노트에 추가 (${n}번째)`, noteLock: '？？？', noteEmpty: '푼 전제가 여기에 모여요', page: (a, b) => `${a} / ${b}쪽`, near: (ok, n) => `${n}개 중 ${ok}개는 맞아요. `, gift: '오늘의 힌트 1개를 드려요', chClear: n => `${n}장 클리어`, adsSeen: n => `이 장에서 본 광고 ${n}번`, pitch: '광고 없이, 힌트도 무제한으로', hintPack: '힌트 10개', hintsAdded: n => `힌트가 ${n}개 늘었어요`, thisWeek: '이번 주' });
Object.assign(TXT['es'], { cont2: 'Continuar', chapProg: (c, n) => `Capítulo ${c}  ${n} / 30`, notes: 'Cuaderno de reglas', noteCount: (a, b) => `${a} / ${b}`, noteNew: n => `Nueva regla en tu cuaderno (n.º ${n})`, noteLock: '???', noteEmpty: 'Aquí se guardan las reglas que resuelves', page: (a, b) => `Página ${a} / ${b}`, near: (ok, n) => `${ok} de ${n} están bien. `, gift: 'Te regalamos una pista hoy', chClear: n => `Capítulo ${n} completado`, adsSeen: n => `Anuncios en este capítulo: ${n}`, pitch: 'Quita los anuncios y usa pistas sin límite', hintPack: '10 pistas', hintsAdded: n => `+${n} pistas`, thisWeek: 'Esta semana' });
Object.assign(TXT['pt'], { cont2: 'Continuar', chapProg: (c, n) => `Capítulo ${c}  ${n} / 30`, notes: 'Caderno de regras', noteCount: (a, b) => `${a} / ${b}`, noteNew: n => `Nova regra no seu caderno (nº ${n})`, noteLock: '???', noteEmpty: 'As regras que você resolve ficam aqui', page: (a, b) => `Página ${a} / ${b}`, near: (ok, n) => `${ok} de ${n} estão certas. `, gift: 'Ganhe uma dica grátis hoje', chClear: n => `Capítulo ${n} concluído`, adsSeen: n => `Anúncios neste capítulo: ${n}`, pitch: 'Tire os anúncios e use dicas sem limite', hintPack: '10 dicas', hintsAdded: n => `+${n} dicas`, thisWeek: 'Esta semana' });
Object.assign(TXT['ja'], { rank: '前提検定', rankSub: '段位と3分チャレンジ', rankLock: '2章をクリアすると遊べる', rankRes: '検定の結果', newBest: '自己ベスト更新', grades: ['名人','八段','六段','四段','二段','初段','1級','3級','5級','7級','10級'], pen: n => `まちがい ${n}回（+${n * 10}秒）`, bestG: g => `自己ベスト ${g}`, rankQ: i => `検定 ${i} / 10`, rankShare: (g, tm) => `1+1=4 前提パズル\n前提検定 ${g}（${tm}）`, penNote: 'まちがえると +10秒', rankIntro: 'ヒントなしで10問。速く正確に解くほど上の段位に', go: 'はじめる' });
Object.assign(TXT['en'], { rank: 'Rule Test', rankSub: 'Grade or 3-min sprint', rankLock: 'Clear chapter 2 to play', rankRes: 'Your result', newBest: 'New personal best', grades: ['S+','S','A+','A','B+','B','C+','C','D+','D','E'], pen: n => `Mistakes: ${n} (+${n * 10}s)`, bestG: g => `Best: ${g}`, rankQ: i => `Test ${i} / 10`, rankShare: (g, tm) => `1+1=4: Make the Rule\nRule Test: ${g} (${tm})`, penNote: 'Each mistake adds 10 seconds', rankIntro: '10 puzzles, no hints. Faster and cleaner means a higher grade', go: 'Start' });
Object.assign(TXT['zh-Hans'], { rank: '前提检定', rankSub: '段位·3分钟', rankLock: '通关第2章后开放', rankRes: '检定结果', newBest: '刷新个人最佳', grades: ['名人','八段','六段','四段','二段','初段','1级','3级','5级','7级','10级'], pen: n => `答错 ${n}次（+${n * 10}秒）`, bestG: g => `个人最佳 ${g}`, rankQ: i => `检定 ${i} / 10`, rankShare: (g, tm) => `1+1=4：规则你来定\n前提检定 ${g}（${tm}）`, penNote: '答错加10秒', rankIntro: '不用提示，10题。越快越准，段位越高', go: '开始' });
Object.assign(TXT['zh-Hant'], { rank: '前提檢定', rankSub: '段位·3分鐘', rankLock: '通過第2章後開放', rankRes: '檢定結果', newBest: '刷新個人最佳', grades: ['名人','八段','六段','四段','二段','初段','1級','3級','5級','7級','10級'], pen: n => `答錯 ${n}次（+${n * 10}秒）`, bestG: g => `個人最佳 ${g}`, rankQ: i => `檢定 ${i} / 10`, rankShare: (g, tm) => `1+1=4：規則你來定\n前提檢定 ${g}（${tm}）`, penNote: '答錯加10秒', rankIntro: '不用提示，10題。越快越準，段位越高', go: '開始' });
Object.assign(TXT['ko'], { rank: '전제 검정', rankSub: '단 판정·3분 도전', rankLock: '2장을 클리어하면 열려요', rankRes: '검정 결과', newBest: '자기 최고 기록 갱신', grades: ['명인','8단','6단','4단','2단','초단','1급','3급','5급','7급','10급'], pen: n => `틀린 횟수 ${n}번 (+${n * 10}초)`, bestG: g => `최고 기록 ${g}`, rankQ: i => `검정 ${i} / 10`, rankShare: (g, tm) => `1+1=4 규칙을 만드는 퍼즐\n전제 검정 ${g} (${tm})`, penNote: '틀리면 +10초', rankIntro: '힌트 없이 10문제. 빠르고 정확할수록 높은 단', go: '시작' });
Object.assign(TXT['es'], { rank: 'Examen de reglas', rankSub: 'Nota y reto de 3 min', rankLock: 'Completa el capítulo 2 para jugar', rankRes: 'Tu resultado', newBest: 'Nuevo récord personal', grades: ['S+','S','A+','A','B+','B','C+','C','D+','D','E'], pen: n => `Errores: ${n} (+${n * 10} s)`, bestG: g => `Récord: ${g}`, rankQ: i => `Examen ${i} / 10`, rankShare: (g, tm) => `1+1=4: Tú pones las reglas\nExamen: ${g} (${tm})`, penNote: 'Cada error suma 10 segundos', rankIntro: '10 retos sin pistas. Cuanto más rápido y preciso, mejor nota', go: 'Empezar' });
Object.assign(TXT['pt'], { rank: 'Prova de regras', rankSub: 'Nota e desafio de 3 min', rankLock: 'Conclua o capítulo 2 para jogar', rankRes: 'Seu resultado', newBest: 'Novo recorde pessoal', grades: ['S+','S','A+','A','B+','B','C+','C','D+','D','E'], pen: n => `Erros: ${n} (+${n * 10} s)`, bestG: g => `Recorde: ${g}`, rankQ: i => `Prova ${i} / 10`, rankShare: (g, tm) => `1+1=4: Você faz as regras\nProva: ${g} (${tm})`, penNote: 'Cada erro soma 10 segundos', rankIntro: '10 desafios sem dicas. Quanto mais rápido e certo, maior a nota', go: 'Começar' });
TXT['ja'].opsNote = '× はかけ算、− はひき算。前提はどの式にも使う';
TXT['en'].opsNote = '× is multiply, − is subtract. The rule applies to every equation';
TXT['zh-Hans'].opsNote = '× 是乘法，− 是减法。规则对每个算式都适用';
TXT['zh-Hant'].opsNote = '× 是乘法，− 是減法。規則對每個算式都適用';
TXT['ko'].opsNote = '×는 곱셈, −는 뺄셈. 규칙은 모든 식에 적용돼요';
TXT['es'].opsNote = '× es multiplicar y − es restar. La regla vale para todas las cuentas';
TXT['pt'].opsNote = '× é multiplicar e − é subtrair. A regra vale para todas as contas';
Object.assign(TXT['ja'], { blitz: '3分で何問', blitzIntro: '3分間で何問解けるか。まちがえると −5秒', goTen: '10問で段位', goBlitz: '3分で何問', blitzRes: n => `${n}問`, blitzBest: n => `自己ベスト ${n}問`, solvedN: n => `${n}問正解`, blitzShare: n => `1+1=4 前提パズル\n前提検定 3分で${n}問`, penBlitz: 'まちがえると −5秒' });
Object.assign(TXT['en'], { blitz: '3-minute sprint', blitzIntro: 'How many can you solve in 3 minutes? Each mistake costs 5 seconds', goTen: '10 puzzles: grade', goBlitz: '3-minute sprint', blitzRes: n => `${n} solved`, blitzBest: n => `Best: ${n}`, solvedN: n => `${n} solved`, blitzShare: n => `1+1=4: Make the Rule\n3-minute sprint: ${n} solved`, penBlitz: 'Each mistake costs 5 seconds' });
Object.assign(TXT['zh-Hans'], { blitz: '3分钟挑战', blitzIntro: '3分钟内能解几题？答错扣5秒', goTen: '10题定段位', goBlitz: '3分钟挑战', blitzRes: n => `${n}题`, blitzBest: n => `个人最佳 ${n}题`, solvedN: n => `答对${n}题`, blitzShare: n => `1+1=4：规则你来定\n3分钟挑战 ${n}题`, penBlitz: '答错扣5秒' });
Object.assign(TXT['zh-Hant'], { blitz: '3分鐘挑戰', blitzIntro: '3分鐘內能解幾題？答錯扣5秒', goTen: '10題定段位', goBlitz: '3分鐘挑戰', blitzRes: n => `${n}題`, blitzBest: n => `個人最佳 ${n}題`, solvedN: n => `答對${n}題`, blitzShare: n => `1+1=4：規則你來定\n3分鐘挑戰 ${n}題`, penBlitz: '答錯扣5秒' });
Object.assign(TXT['ko'], { blitz: '3분 도전', blitzIntro: '3분 동안 몇 문제를 풀 수 있을까요? 틀리면 5초 감소', goTen: '10문제로 단 판정', goBlitz: '3분 도전', blitzRes: n => `${n}문제`, blitzBest: n => `최고 기록 ${n}문제`, solvedN: n => `${n}문제 정답`, blitzShare: n => `1+1=4 규칙을 만드는 퍼즐\n3분 도전 ${n}문제`, penBlitz: '틀리면 5초 감소' });
Object.assign(TXT['es'], { blitz: 'Reto de 3 minutos', blitzIntro: '¿Cuántos resuelves en 3 minutos? Cada error resta 5 segundos', goTen: '10 retos: nota', goBlitz: 'Reto de 3 minutos', blitzRes: n => `${n} resueltos`, blitzBest: n => `Récord: ${n}`, solvedN: n => `${n} resueltos`, blitzShare: n => `1+1=4: Tú pones las reglas\nReto de 3 minutos: ${n}`, penBlitz: 'Cada error resta 5 segundos' });
Object.assign(TXT['pt'], { blitz: 'Desafio de 3 minutos', blitzIntro: 'Quantos você resolve em 3 minutos? Cada erro tira 5 segundos', goTen: '10 desafios: nota', goBlitz: 'Desafio de 3 minutos', blitzRes: n => `${n} resolvidos`, blitzBest: n => `Recorde: ${n}`, solvedN: n => `${n} resolvidos`, blitzShare: n => `1+1=4: Você faz as regras\nDesafio de 3 minutos: ${n}`, penBlitz: 'Cada erro tira 5 segundos' });
for (const [k, v] of Object.entries({
  ja: ['買い切り（1回払うだけ）', ['広告が出なくなる', 'ヒントが使い放題', '続行・連続記録の救済も動画なし']],
  en: ['One-time purchase', ['No ads', 'Unlimited hints', 'Continues and streak saves without videos']],
  'zh-Hans': ['一次性购买', ['不再显示广告', '提示无限使用', '续关、保住记录都不用看视频']],
  'zh-Hant': ['一次性購買', ['不再顯示廣告', '提示無限使用', '續關、保住紀錄都不用看影片']],
  ko: ['1회 구매', ['광고가 나오지 않아요', '힌트 무제한', '이어하기·연속 기록 구제도 동영상 없이']],
  es: ['Pago único', ['Sin anuncios', 'Pistas sin límite', 'Continuar y salvar tu racha sin videos']],
  pt: ['Compra única', ['Sem anúncios', 'Dicas sem limite', 'Continuar e salvar a sequência sem vídeos']],
})) Object.assign(TXT[k], { oneTime: v[0], perks: v[1] });
// ---- 収益の強化(2026-12): 前提パス・今月の30問・過去の1問・★の取り返し・スキップ。{0} は数や値段が入る
Object.assign(TXT["ja"], {"shop": "プラン", "pack": "今月の30問", "packSub": "毎月届く", "pass_": "前提パス", "passPerks": ["「今月の30問」＋毎週10問（月に70問）", "過去の「今日の1問」をぜんぶ遊べる", "くわしい成績（苦手な条件・月ごとの伸び）", "広告なし・ヒント使い放題・動画なし"], "year": "1年プラン", "month": "1か月プラン", "perM": "月あたり {0}", "trial": "最初の{0}日間は無料", "life": "ずっと使える前提パス", "lifeSub": "買い切り（1回払うだけ）", "autoR": "1年・1か月プランは自動で更新。更新日の24時間前までに解約すれば、次の料金はかからない。解約は iPhone の設定から。", "terms": "利用規約", "manage": "プランを管理", "active": "利用中", "mDone": "{0} / 30", "lockP": "ここから先は、動画を見ると3問ずつ開く", "openP": "動画を見て3問開く", "arch": "過去の「今日の1問」", "archV": "動画を見てこの日の問題を解く", "seeP": "前提パスを見る", "star": "動画を見て ★3 にする", "starF": "★3 にする", "skip": "動画を見てこの問題をとばす", "skipF": "この問題をとばす", "more": "動画を見て +30秒", "moreF": "+30秒つづける", "contFree": "続ける", "calNote": "白い日をタップすると、その日の問題を解ける", "nudge": "こまったら、右上のヒントをどうぞ", "none": "プランを読み込めなかった。通信を確認してね", "weekN": "第{0}週", "weekFrom": "{0} に届く", "weekLock": "毎週10問は、前提パスで遊べる", "stats": "成績", "stNow": "今月", "stN": "{0}問", "stFirst": "一発正解 {0}%", "stMonths": "月ごとの記録", "stWeak": "苦手な条件", "stGood": "得意な条件", "stFew": "もう少し解くと出る", "stLock": "月ごとの伸びと、苦手な条件は、前提パスで見られる"});
Object.assign(TXT["en"], {"shop": "Plans", "pack": "Monthly 30", "packSub": "New every month", "pass_": "Rule Pass", "passPerks": ["Monthly 30 + 10 more every week (70 a month)", "Every past daily puzzle", "Detailed stats (weak conditions, monthly trend)", "No ads, unlimited hints, no videos"], "year": "Yearly", "month": "Monthly", "perM": "{0} per month", "trial": "First {0} days free", "life": "Rule Pass forever", "lifeSub": "One-time purchase", "autoR": "Yearly and monthly plans renew automatically unless canceled at least 24 hours before the renewal date. Cancel any time in iPhone Settings.", "terms": "Terms of Use", "manage": "Manage plan", "active": "Active", "mDone": "{0} / 30", "lockP": "From here, each video opens 3 more puzzles", "openP": "Watch a video to open 3", "arch": "Past daily puzzle", "archV": "Watch a video to play this day", "seeP": "See Rule Pass", "star": "Watch a video for ★3", "starF": "Get ★3", "skip": "Watch a video to skip this one", "skipF": "Skip this one", "more": "Watch a video for +30 s", "moreF": "Continue +30 s", "contFree": "Continue", "calNote": "Tap an unsolved day to play its puzzle", "nudge": "Stuck? Try a hint (top right)", "none": "Could not load plans. Check your connection", "weekN": "Week {0}", "weekFrom": "Arrives {0}", "weekLock": "The weekly 10 come with Rule Pass", "stats": "Stats", "stNow": "This month", "stN": "{0} solved", "stFirst": "First try {0}%", "stMonths": "By month", "stWeak": "Weak conditions", "stGood": "Strong conditions", "stFew": "Solve a few more to see this", "stLock": "Monthly trend and weak conditions come with Rule Pass"});
Object.assign(TXT["zh-Hans"], {"shop": "方案", "pack": "本月30题", "packSub": "每月更新", "pass_": "规则通行证", "passPerks": ["「本月30题」＋每周10题（每月70题）", "畅玩过去所有「今日一题」", "详细成绩（薄弱条件・每月走势）", "无广告・提示无限・免看视频"], "year": "年度方案", "month": "月度方案", "perM": "每月约 {0}", "trial": "前{0}天免费", "life": "永久规则通行证", "lifeSub": "一次性购买", "autoR": "年度和月度方案会自动续订，在续订日24小时前取消即不再扣费。可在 iPhone 设置中随时取消。", "terms": "使用条款", "manage": "管理方案", "active": "使用中", "mDone": "{0} / 30", "lockP": "之后的题目，看一次视频解锁3题", "openP": "看视频解锁3题", "arch": "过去的「今日一题」", "archV": "看视频解这一天的题", "seeP": "查看规则通行证", "star": "看视频变成 ★3", "starF": "变成 ★3", "skip": "看视频跳过这一题", "skipF": "跳过这一题", "more": "看视频 +30秒", "moreF": "继续 +30秒", "contFree": "继续", "calNote": "点击未解的日期，就能解那天的题", "nudge": "卡住了？试试右上角的提示", "none": "无法加载方案，请检查网络", "weekN": "第{0}周", "weekFrom": "{0} 更新", "weekLock": "每周10题需要规则通行证", "stats": "成绩", "stNow": "本月", "stN": "{0}题", "stFirst": "一次答对 {0}%", "stMonths": "每月记录", "stWeak": "薄弱条件", "stGood": "擅长条件", "stFew": "再多解几题就能看到", "stLock": "每月走势和薄弱条件需要规则通行证"});
Object.assign(TXT["zh-Hant"], {"shop": "方案", "pack": "本月30題", "packSub": "每月更新", "pass_": "規則通行證", "passPerks": ["「本月30題」＋每週10題（每月70題）", "暢玩過去所有「今日一題」", "詳細成績（弱點條件・每月走勢）", "無廣告・提示無限・免看影片"], "year": "年度方案", "month": "月度方案", "perM": "每月約 {0}", "trial": "前{0}天免費", "life": "永久規則通行證", "lifeSub": "一次性購買", "autoR": "年度與月度方案會自動續訂，在續訂日24小時前取消即不再扣款。可在 iPhone 設定中隨時取消。", "terms": "使用條款", "manage": "管理方案", "active": "使用中", "mDone": "{0} / 30", "lockP": "之後的題目，看一次影片解鎖3題", "openP": "看影片解鎖3題", "arch": "過去的「今日一題」", "archV": "看影片解這一天的題", "seeP": "查看規則通行證", "star": "看影片變成 ★3", "starF": "變成 ★3", "skip": "看影片跳過這一題", "skipF": "跳過這一題", "more": "看影片 +30秒", "moreF": "繼續 +30秒", "contFree": "繼續", "calNote": "點擊未解的日期，就能解那天的題", "nudge": "卡住了？試試右上角的提示", "none": "無法載入方案，請檢查網路", "weekN": "第{0}週", "weekFrom": "{0} 更新", "weekLock": "每週10題需要規則通行證", "stats": "成績", "stNow": "本月", "stN": "{0}題", "stFirst": "一次答對 {0}%", "stMonths": "每月紀錄", "stWeak": "弱點條件", "stGood": "擅長條件", "stFew": "再多解幾題就能看到", "stLock": "每月走勢和弱點條件需要規則通行證"});
Object.assign(TXT["ko"], {"shop": "플랜", "pack": "이달의 30문제", "packSub": "매달 추가", "pass_": "규칙 패스", "passPerks": ["'이달의 30문제' + 매주 10문제 (월 70문제)", "지난 '오늘의 문제' 전부", "자세한 성적 (약한 조건・월별 변화)", "광고 없음・힌트 무제한・동영상 없이"], "year": "1년 플랜", "month": "1개월 플랜", "perM": "월 {0}", "trial": "처음 {0}일 무료", "life": "평생 규칙 패스", "lifeSub": "1회 구매", "autoR": "1년・1개월 플랜은 자동으로 갱신돼요. 갱신일 24시간 전까지 해지하면 다음 요금이 청구되지 않아요. 해지는 iPhone 설정에서 언제든 가능해요.", "terms": "이용 약관", "manage": "플랜 관리", "active": "이용 중", "mDone": "{0} / 30", "lockP": "여기부터는 동영상 1개로 3문제씩 열려요", "openP": "동영상 보고 3문제 열기", "arch": "지난 '오늘의 문제'", "archV": "동영상 보고 이날 문제 풀기", "seeP": "규칙 패스 보기", "star": "동영상 보고 ★3 만들기", "starF": "★3 만들기", "skip": "동영상 보고 이 문제 건너뛰기", "skipF": "이 문제 건너뛰기", "more": "동영상 보고 +30초", "moreF": "+30초 이어하기", "contFree": "이어하기", "calNote": "안 푼 날을 누르면 그날 문제를 풀 수 있어요", "nudge": "막혔다면 오른쪽 위 힌트를 써 보세요", "none": "플랜을 불러오지 못했어요. 통신을 확인해 주세요", "weekN": "{0}주차", "weekFrom": "{0}에 도착", "weekLock": "매주 10문제는 규칙 패스로 즐길 수 있어요", "stats": "성적", "stNow": "이번 달", "stN": "{0}문제", "stFirst": "한 번에 정답 {0}%", "stMonths": "월별 기록", "stWeak": "약한 조건", "stGood": "강한 조건", "stFew": "조금 더 풀면 나와요", "stLock": "월별 변화와 약한 조건은 규칙 패스로 볼 수 있어요"});
Object.assign(TXT["es"], {"shop": "Planes", "pack": "30 del mes", "packSub": "Nuevos cada mes", "pass_": "Pase de reglas", "passPerks": ["30 del mes + 10 cada semana (70 al mes)", "Todos los retos del día anteriores", "Estadísticas (puntos débiles, avance mensual)", "Sin anuncios, pistas sin límite, sin videos"], "year": "Anual", "month": "Mensual", "perM": "{0} al mes", "trial": "Primeros {0} días gratis", "life": "Pase para siempre", "lifeSub": "Pago único", "autoR": "Los planes anual y mensual se renuevan solos salvo que canceles al menos 24 horas antes. Cancela cuando quieras en Ajustes del iPhone.", "terms": "Términos de uso", "manage": "Gestionar plan", "active": "Activo", "mDone": "{0} / 30", "lockP": "Desde aquí, cada video abre 3 retos más", "openP": "Ver un video y abrir 3", "arch": "Reto de un día anterior", "archV": "Ver un video y jugar este día", "seeP": "Ver el Pase de reglas", "star": "Ver un video para ★3", "starF": "Conseguir ★3", "skip": "Ver un video para saltar este", "skipF": "Saltar este", "more": "Ver un video: +30 s", "moreF": "Seguir +30 s", "contFree": "Continuar", "calNote": "Toca un día sin resolver para jugarlo", "nudge": "¿Atascado? Prueba una pista (arriba)", "none": "No se pudieron cargar los planes. Revisa tu conexión", "weekN": "Sem. {0}", "weekFrom": "Llega el {0}", "weekLock": "Los 10 semanales vienen con el Pase", "stats": "Datos", "stNow": "Este mes", "stN": "{0} resueltos", "stFirst": "A la primera {0}%", "stMonths": "Por mes", "stWeak": "Condiciones débiles", "stGood": "Condiciones fuertes", "stFew": "Resuelve unos más para verlo", "stLock": "El avance mensual y los puntos débiles vienen con el Pase"});
Object.assign(TXT["pt"], {"shop": "Planos", "pack": "30 do mês", "packSub": "Novos todo mês", "pass_": "Passe de regras", "passPerks": ["30 do mês + 10 por semana (70 por mês)", "Todos os desafios diários anteriores", "Estatísticas (pontos fracos, evolução mensal)", "Sem anúncios, dicas sem limite, sem vídeos"], "year": "Anual", "month": "Mensal", "perM": "{0} por mês", "trial": "Primeiros {0} dias grátis", "life": "Passe para sempre", "lifeSub": "Compra única", "autoR": "Os planos anual e mensal renovam sozinhos, a menos que você cancele pelo menos 24 horas antes. Cancele quando quiser nos Ajustes do iPhone.", "terms": "Termos de uso", "manage": "Gerenciar plano", "active": "Ativo", "mDone": "{0} / 30", "lockP": "Daqui em diante, cada vídeo abre mais 3", "openP": "Ver um vídeo e abrir 3", "arch": "Desafio de um dia anterior", "archV": "Ver um vídeo e jogar este dia", "seeP": "Ver o Passe de regras", "star": "Ver um vídeo para ★3", "starF": "Conseguir ★3", "skip": "Ver um vídeo para pular este", "skipF": "Pular este", "more": "Ver um vídeo: +30 s", "moreF": "Continuar +30 s", "contFree": "Continuar", "calNote": "Toque num dia não resolvido para jogar", "nudge": "Travou? Tente uma dica (no alto)", "none": "Não foi possível carregar os planos. Verifique a conexão", "weekN": "Sem. {0}", "weekFrom": "Chega em {0}", "weekLock": "Os 10 semanais vêm com o Passe", "stats": "Dados", "stNow": "Este mês", "stN": "{0} resolvidos", "stFirst": "De primeira {0}%", "stMonths": "Por mês", "stWeak": "Condições fracas", "stGood": "Condições fortes", "stFew": "Resolva mais alguns para ver", "stLock": "A evolução mensal e os pontos fracos vêm com o Passe"});
// 脳年齢チェック(2026-12、オーナーの希望)。英語の Brain Age は任天堂のゲーム名なので使わない。お楽しみの判定だと必ず書く
Object.assign(TXT["ja"], {"age": "脳年齢チェック", "ageRes": "{0}歳", "ageIntro": "6問の速さと正確さで、脳年齢を判定", "ageNote": "遊びの判定です。医学的な検査ではありません", "ageBest": "いちばん若い記録 {0}歳", "ageLock": "ステージ15をクリアすると遊べる", "ageTitle": "あなたの脳年齢", "ageShare": "1+1=4 前提パズル\n脳年齢は {0}歳", "ageHist": "脳年齢の記録", "rankSub": "脳年齢・段位・3分"});
Object.assign(TXT["en"], {"age": "Mind age check", "ageRes": "{0}", "ageIntro": "Your speed and accuracy over 6 puzzles", "ageNote": "Just for fun. Not a medical test", "ageBest": "Youngest so far: {0}", "ageLock": "Clear Stage 15 to unlock", "ageTitle": "Your mind age", "ageShare": "1+1=4: Make the Rule\nMy mind age: {0}", "ageHist": "Mind age history", "rankSub": "Mind age, grade, sprint"});
Object.assign(TXT["zh-Hans"], {"age": "大脑年龄测试", "ageRes": "{0}岁", "ageIntro": "用6题的速度和正确率判定大脑年龄", "ageNote": "仅供娱乐，不是医学检查", "ageBest": "最年轻纪录 {0}岁", "ageLock": "通过第15关后解锁", "ageTitle": "你的大脑年龄", "ageShare": "1+1=4：规则你来定\n我的大脑年龄 {0}岁", "ageHist": "大脑年龄记录", "rankSub": "大脑年龄·段位"});
Object.assign(TXT["zh-Hant"], {"age": "大腦年齡測驗", "ageRes": "{0}歲", "ageIntro": "用6題的速度和正確率判定大腦年齡", "ageNote": "僅供娛樂，不是醫學檢查", "ageBest": "最年輕紀錄 {0}歲", "ageLock": "通過第15關後解鎖", "ageTitle": "你的大腦年齡", "ageShare": "1+1=4：規則你來定\n我的大腦年齡 {0}歲", "ageHist": "大腦年齡紀錄", "rankSub": "大腦年齡·段位"});
Object.assign(TXT["ko"], {"age": "두뇌 나이 체크", "ageRes": "{0}세", "ageIntro": "6문제의 속도와 정확도로 두뇌 나이를 판정", "ageNote": "재미로 보는 판정이며 의학적 검사가 아니에요", "ageBest": "가장 젊은 기록 {0}세", "ageLock": "스테이지 15를 클리어하면 열려요", "ageTitle": "당신의 두뇌 나이", "ageShare": "1+1=4 규칙을 만드는 퍼즐\n두뇌 나이 {0}세", "ageHist": "두뇌 나이 기록", "rankSub": "두뇌 나이·단·3분"});
Object.assign(TXT["es"], {"age": "Edad mental", "ageRes": "{0} años", "ageIntro": "Tu rapidez y precisión en 6 retos", "ageNote": "Solo por diversión. No es una prueba médica", "ageBest": "Tu mejor: {0} años", "ageLock": "Completa el nivel 15 para jugar", "ageTitle": "Tu edad mental", "ageShare": "1+1=4: Tú pones las reglas\nMi edad mental: {0} años", "ageHist": "Historial de edad mental", "rankSub": "Edad mental, nota"});
Object.assign(TXT["pt"], {"age": "Idade mental", "ageRes": "{0} anos", "ageIntro": "Sua rapidez e precisão em 6 desafios", "ageNote": "Só por diversão. Não é um teste médico", "ageBest": "Seu melhor: {0} anos", "ageLock": "Conclua a fase 15 para jogar", "ageTitle": "Sua idade mental", "ageShare": "1+1=4: Você faz as regras\nMinha idade mental: {0} anos", "ageHist": "Histórico de idade mental", "rankSub": "Idade mental, nota"});
Object.assign(TXT["ja"], {"radar": "能力グラフ", "radarNote": "直近30問の成績。点線は、その前の30問", "axes": ["速さ", "正確さ", "自力", "応用", "継続"], "radarFew": "あと{0}問解くと出る", "stLock": "能力グラフ・脳年齢の推移・苦手な条件は、前提パスで見られる"}); TXT["ja"].passPerks[2] = "くわしい成績（能力グラフ・脳年齢の推移・苦手）";
Object.assign(TXT["en"], {"radar": "Skill chart", "radarNote": "Your last 30 puzzles. Dotted: the 30 before", "axes": ["Speed", "Accuracy", "No hints", "Tricky", "Regular"], "radarFew": "Solve {0} more to see this", "stLock": "Skill chart, mind age trend and weak conditions come with Rule Pass"}); TXT["en"].passPerks[2] = "Skill chart, mind age trend and weak spots";
Object.assign(TXT["zh-Hans"], {"radar": "能力图", "radarNote": "最近30题的成绩。虚线是之前的30题", "axes": ["速度", "准确", "独立", "应用", "坚持"], "radarFew": "再解{0}题就能看到", "stLock": "能力图、大脑年龄走势和薄弱条件需要规则通行证"}); TXT["zh-Hans"].passPerks[2] = "能力图・大脑年龄走势・薄弱条件";
Object.assign(TXT["zh-Hant"], {"radar": "能力圖", "radarNote": "最近30題的成績。虛線是之前的30題", "axes": ["速度", "準確", "獨立", "應用", "堅持"], "radarFew": "再解{0}題就能看到", "stLock": "能力圖、大腦年齡走勢和弱點條件需要規則通行證"}); TXT["zh-Hant"].passPerks[2] = "能力圖・大腦年齡走勢・弱點條件";
Object.assign(TXT["ko"], {"radar": "능력 그래프", "radarNote": "최근 30문제 성적. 점선은 그 전 30문제", "axes": ["속도", "정확", "자력", "응용", "꾸준함"], "radarFew": "{0}문제 더 풀면 나와요", "stLock": "능력 그래프, 두뇌 나이 변화, 약한 조건은 규칙 패스로 볼 수 있어요"}); TXT["ko"].passPerks[2] = "능력 그래프・두뇌 나이 변화・약한 조건";
Object.assign(TXT["es"], {"radar": "Gráfico de habilidades", "radarNote": "Tus últimos 30 retos. Punteado: los 30 anteriores", "axes": ["Rapidez", "Precisión", "Sin pistas", "Difíciles", "Constancia"], "radarFew": "Resuelve {0} más para verlo", "stLock": "El gráfico, la evolución de la edad mental y los puntos débiles vienen con el Pase"}); TXT["es"].passPerks[2] = "Gráfico de habilidades y edad mental";
Object.assign(TXT["pt"], {"radar": "Gráfico de habilidades", "radarNote": "Seus últimos 30 desafios. Pontilhado: os 30 anteriores", "axes": ["Rapidez", "Precisão", "Sem dicas", "Difíceis", "Constância"], "radarFew": "Resolva mais {0} para ver", "stLock": "O gráfico, a evolução da idade mental e os pontos fracos vêm com o Passe"}); TXT["pt"].passPerks[2] = "Gráfico de habilidades e idade mental";
Object.assign(TXT["ja"], {"ex": "EX 謎解き", "exSub": "記号の謎 全50問", "exAskSym": "記号に入る数字は？（記号がちがえば、数字もちがう）", "exAskOp": "☆ は謎の計算。？に入る数は？", "exAskBoth": "前提も、記号の数字も当てよう（記号がちがえば、数字もちがう）", "exBuy": "EX 50問を買う", "exV": "動画を見て1問開く", "exLock": "最初の5問は無料。つづきは動画で1問ずつ、または買い切り", "exHint": "ヒント: {0} に正しい数字を入れた", "exHintR": "ヒント: 正しい前提をえらんだ", "exNg": "ちがう。どこかの式が合っていない", "exLockD": "ステージ15をクリアすると遊べる", "exForm": "☆ の正体"}); TXT["ja"].passPerks[0] = "EX 謎解き50問・今月の30問＋毎週10問";
Object.assign(TXT["en"], {"ex": "EX puzzles", "exSub": "50 symbol mysteries", "exAskSym": "Which digit is each symbol? (Different symbols, different digits)", "exAskOp": "☆ is a mystery operation. What is the missing number?", "exAskBoth": "Find the rule and the digits (different symbols, different digits)", "exBuy": "Buy EX 50", "exV": "Watch a video to open 1", "exLock": "The first 5 are free. Open more one by one with videos, or buy them all", "exHint": "Hint: the correct digit is in {0}", "exHintR": "Hint: the correct rule is chosen", "exNg": "Not quite. Some equation is off", "exLockD": "Clear Stage 15 to unlock", "exForm": "What ☆ does"}); TXT["en"].passPerks[0] = "EX 50, Monthly 30 + 10 more every week";
Object.assign(TXT["zh-Hans"], {"ex": "EX 解谜", "exSub": "符号之谜 共50题", "exAskSym": "每个符号是哪个数字？（不同符号，数字也不同）", "exAskOp": "☆ 是神秘运算。？是多少？", "exAskBoth": "找出规则和符号的数字（不同符号，数字也不同）", "exBuy": "购买 EX 50题", "exV": "看视频解锁1题", "exLock": "前5题免费。之后看视频逐题解锁，或一次性购买", "exHint": "提示：{0} 已填入正确数字", "exHintR": "提示：已选好正确的规则", "exNg": "不对，有算式不成立", "exLockD": "通过第15关后解锁", "exForm": "☆ 的真面目"}); TXT["zh-Hans"].passPerks[0] = "EX 50题・本月30题＋每周10题";
Object.assign(TXT["zh-Hant"], {"ex": "EX 解謎", "exSub": "符號之謎 共50題", "exAskSym": "每個符號是哪個數字？（不同符號，數字也不同）", "exAskOp": "☆ 是神祕運算。？是多少？", "exAskBoth": "找出規則和符號的數字（不同符號，數字也不同）", "exBuy": "購買 EX 50題", "exV": "看影片解鎖1題", "exLock": "前5題免費。之後看影片逐題解鎖，或一次性購買", "exHint": "提示：{0} 已填入正確數字", "exHintR": "提示：已選好正確的規則", "exNg": "不對，有算式不成立", "exLockD": "通過第15關後解鎖", "exForm": "☆ 的真面目"}); TXT["zh-Hant"].passPerks[0] = "EX 50題・本月30題＋每週10題";
Object.assign(TXT["ko"], {"ex": "EX 수수께끼", "exSub": "기호의 비밀 50문제", "exAskSym": "기호에 들어갈 숫자는? (기호가 다르면 숫자도 달라요)", "exAskOp": "☆는 수수께끼 계산. ?에 들어갈 수는?", "exAskBoth": "규칙과 기호의 숫자를 맞혀 보세요 (기호가 다르면 숫자도 달라요)", "exBuy": "EX 50문제 구매", "exV": "동영상 보고 1문제 열기", "exLock": "처음 5문제는 무료. 이후는 동영상으로 1문제씩, 또는 1회 구매", "exHint": "힌트: {0}에 맞는 숫자를 넣었어요", "exHintR": "힌트: 맞는 규칙을 골랐어요", "exNg": "틀렸어요. 맞지 않는 식이 있어요", "exLockD": "스테이지 15를 클리어하면 열려요", "exForm": "☆의 정체"}); TXT["ko"].passPerks[0] = "EX 50문제・이달의 30문제 + 매주 10문제";
Object.assign(TXT["es"], {"ex": "Retos EX", "exSub": "50 misterios", "exAskSym": "¿Qué cifra es cada símbolo? (símbolos distintos, cifras distintas)", "exAskOp": "☆ es una operación misteriosa. ¿Qué número falta?", "exAskBoth": "Halla la regla y las cifras (símbolos distintos, cifras distintas)", "exBuy": "Comprar EX 50", "exV": "Ver un video y abrir 1", "exLock": "Los 5 primeros son gratis. Abre más con videos o cómpralos todos", "exHint": "Pista: {0} ya tiene su cifra", "exHintR": "Pista: la regla correcta está elegida", "exNg": "No. Alguna cuenta no cuadra", "exLockD": "Completa el nivel 15 para jugar", "exForm": "Qué hace ☆"}); TXT["es"].passPerks[0] = "EX 50, 30 del mes y 10 por semana";
Object.assign(TXT["pt"], {"ex": "Enigmas EX", "exSub": "50 mistérios", "exAskSym": "Que algarismo é cada símbolo? (símbolos diferentes, algarismos diferentes)", "exAskOp": "☆ é uma operação misteriosa. Que número falta?", "exAskBoth": "Ache a regra e os algarismos (símbolos diferentes, algarismos diferentes)", "exBuy": "Comprar EX 50", "exV": "Ver um vídeo e abrir 1", "exLock": "Os 5 primeiros são grátis. Abra mais com vídeos ou compre todos", "exHint": "Dica: {0} já tem seu algarismo", "exHintR": "Dica: a regra certa está escolhida", "exNg": "Não. Alguma conta não bate", "exLockD": "Conclua a fase 15 para jogar", "exForm": "O que ☆ faz"}); TXT["pt"].passPerks[0] = "EX 50, 30 do mês e 10 por semana";
const fmt = (s, x) => s.replace('{0}', x);
const LANGS = [['ja', '日本語'], ['en', 'English'], ['zh-Hans', '简体中文'], ['zh-Hant', '繁體中文'], ['ko', '한국어'], ['es', 'Español'], ['pt', 'Português']];
function detectLang() {
  const l = String(window.__appLang || navigator.language || 'en').toLowerCase();   // __appLang はiOSの外枠が入れる(アプリの言語)
  if (l.startsWith('ja')) return 'ja';
  if (l.startsWith('zh')) return l.includes('hans') ? 'zh-Hans' : /hant|tw|hk|mo/.test(l) ? 'zh-Hant' : 'zh-Hans';
  if (l.startsWith('ko')) return 'ko'; if (l.startsWith('es')) return 'es'; if (l.startsWith('pt')) return 'pt';
  return 'en';
}
const KEY = 'zentei-v2', EPOCH = new Date(2026, 10, 21);   // EPOCH: 今日の1問の通し番号 #1 の日。公開日に合わせて変えてよい(問題の中身は変わらない)
// ---- 公開前に決めて入れる値(引き継ぎ書を参照) ----
const CONFIG = {
  shareUrl: 'https://apps.apple.com/app/id6840276053',          // シェア文の最後に付けるURL(ブラウザ版の今日の1問のページ)。空なら付けない
  appStoreUrl: 'https://apps.apple.com/app/id6840276053',       // ブラウザ版から誘導するアプリのURL(https://apps.apple.com/app/idXXXX)。空ならリンクを出さない
  privacyUrl: 'https://koshinstudio.com/zentei/privacy/',   // プライバシーポリシー。アプリ版では必須(Swift の Config と同じ)
  contactUrl: 'https://koshinstudio.com/zentei/contact/',   // 問い合わせ(不適切な広告の報告もここで受ける)
  webStageLimit: 60,     // ブラウザ版で遊べるステージ数。アプリ版は300問すべて
};
const WEB = () => !Native.has() && location.hash !== '#all';                 // #all を付けると、ブラウザ版でも制限なしで確認できる
const P = {};
// 前提ノート: 意味のある「条件→効果」の組。並びは固定(番号になる)
const NOTE_KEYS = (() => { const cs = ['same', 'any', 'even', 'odd', '4', '0', 'big', 'near', 'dbl', 'sum10', 'same3', 'add', 'times', 'minus'], es = ['4', '0', 'same', 'even', 'odd', 'big', 'dbl', 'mul', 'x5', 'plus1', 'ten', 'right'], out = []; for (const c of cs) for (const e of es) if (!badRule(c, e)) out.push(c + '>' + e); return out; })();
const rulesOf = p => (p.t === 'fill' ? [p.ans] : p.t === 'pick' ? [p.choices[p.ans]] : p.rules).map(r => r.join('>'));
function addNotes(keys) { let added = 0; for (const k of keys) if (NOTE_KEYS.includes(k) && !P.notes.includes(k)) { P.notes.push(k); added = NOTE_KEYS.indexOf(k) + 1; } return added; }
(function load() {
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {}), int = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi;
  const parse = s => { try { return obj(JSON.parse(s || 'null')); } catch (e) { return {}; } };
  let ls = ''; try { ls = localStorage.getItem(KEY); } catch (e) {}
  const a = parse(ls), b = parse(window.__savedState), ta = Number.isFinite(a.at) ? a.at : 0, tb = Number.isFinite(b.at) ? b.at : 0;
  let d = !Object.keys(a).length ? b : !Object.keys(b).length ? a : tb > ta ? b : a;   // 控え(アプリ版)のほうが新しければ控えを使う
  P.at = Number.isFinite(d.at) ? d.at : 0;
  P.lang = Object.prototype.hasOwnProperty.call(TXT, d.lang) ? d.lang : detectLang();
  P.large = d.large === true || (d.large === undefined && window.__largeText === true); P.sound = d.sound !== false; P.bgm = d.bgm !== false; P.premium = d.premium === true;
  P.hints = int(d.hints, 0, 99999) ? d.hints : 3; P.best = int(d.best, 0, 99999) ? d.best : 0;
  P.stars = {}; for (const [k, v] of Object.entries(obj(d.stars))) if (int(+k, 1, 300) && int(v, 1, 3)) P.stars[+k] = v;
  P.tries = {}; for (const [k, v] of Object.entries(obj(d.tries))) if (int(+k, 1, 300) && int(v, 1, 99)) P.tries[+k] = v;
  P.daily = {}; for (const [k, v] of Object.entries(obj(d.daily))) if (/^\d{4}-\d\d-\d\d$/.test(k) && int(v, 0, 199)) P.daily[k] = v;   // 値: 何回目で正解したか(ヒント使用は+100)。0は記録を守った日
  P.ads = int(d.ads, 0, 9999) ? d.ads : 0;   // 見た全画面広告の数(買い切りの案内を出す回に使う)
  P.asked = Array.isArray(d.asked) ? d.asked.filter(x => typeof x === 'string').slice(0, 50) : []; P.lastAsk = Number.isFinite(d.lastAsk) ? Math.min(d.lastAsk, Date.now()) : 0;   // 時計を進めたあと戻しても、依頼が止まりっぱなしにならない
  P.hs = {}; for (const [k, v] of Object.entries(obj(d.hs))) if (/^(s\d{1,3}|[dm]\d{4}-\d\d-\d{1,2})$/.test(k) && v && typeof v === 'object') P.hs[k] = { lock: v.lock === true, gone: Array.isArray(v.gone) ? v.gone.filter(x => typeof x === 'string').slice(0, 6) : [], out: Array.isArray(v.out) ? v.out.filter(Number.isInteger).slice(0, 4) : [], e: typeof v.e === 'string' && Object.prototype.hasOwnProperty.call(PH.ja.e, v.e) ? v.e : null };   // 使ったヒントの効果(入り直しても消えない)
  P.notes = Array.isArray(d.notes) ? d.notes.filter(x => typeof x === 'string' && NOTE_KEYS.includes(x)).slice(0, 200) : [];   // 前提ノート(見つけた順)
  P.chAds = {}; for (const [k, v] of Object.entries(obj(d.chAds))) if (int(+k, 1, 10) && int(v, 0, 9999)) P.chAds[+k] = v;   // 章ごとに見た全画面広告
  P.txs = Array.isArray(d.txs) ? d.txs.filter(x => typeof x === 'string').slice(-50) : [];   // 受け取り済みのヒント購入(二重に足さない)
  P.pass = d.pass === true; P.exOwn = d.exOwn === true;
  P.ex = {}; for (const [k, v] of Object.entries(obj(d.ex))) if (int(+k, 1, 50) && int(v, 1, 3)) P.ex[+k] = v;   // EX の星
  P.exu = int(d.exu, 0, 45) ? d.exu : 0;   // EX: 動画で開けた数(最初の5問は無料)
  P.skip = {}; for (const k of Object.keys(obj(d.skip))) if (int(+k, 1, 299)) P.skip[+k] = 1;   // とばしたステージ(あとで解ける)
  P.past = {}; for (const [k, v] of Object.entries(obj(d.past))) if (/^\d{4}-\d\d-\d\d$/.test(k) && int(v, 1, 199)) P.past[k] = v;   // あとから解いた「今日の1問」(連続記録には数えない)
  P.arch = {}; for (const k of Object.keys(obj(d.arch))) if (/^\d{4}-\d\d-\d\d$/.test(k)) P.arch[k] = 1;   // 開けた過去の日
  P.pk = {}; for (const [k, v] of Object.entries(obj(d.pk))) if (/^\d{4}-\d\d-\d{1,2}$/.test(k) && int(v, 1, 3)) P.pk[k] = v;   // 今月の30問の星
  P.pku = {}; for (const [k, v] of Object.entries(obj(d.pku))) if (/^\d{4}-\d\d$/.test(k) && int(v, 0, 30)) P.pku[k] = v;   // 今月の30問: 開けた数(最初の3問は無料)
  {   // 成績: 月ごと [解いた数, 一発正解] と、条件ごと [解いた数, 一発正解]
    const pr = v => Array.isArray(v) && v.length === 2 && v.every(x => int(x, 0, 99999)) && v[1] <= v[0], q = obj(d.st); P.st = { m: {}, c: {}, r: [], d: [] };
    P.st.r = Array.isArray(q.r) ? q.r.filter(x => Array.isArray(x) && int(x[0], 0, 300) && int(x[1], 0, 7)).map(x => [x[0], x[1]]).slice(-60) : [];   // 直近60問 [秒, 1=一発 2=ヒントなし 4=応用問題]
    P.st.d = Array.isArray(q.d) ? q.d.filter(x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x)).slice(-20) : [];   // 遊んだ日
    for (const [k, v] of Object.entries(obj(q.m))) if (/^\d{4}-\d\d$/.test(k) && pr(v)) P.st.m[k] = v.slice();
    for (const [k, v] of Object.entries(obj(q.c))) if (Object.prototype.hasOwnProperty.call(PH.ja.c, k) && pr(v)) P.st.c[k] = v.slice();
    if (!d.st) for (const [k, v] of Object.entries(P.stars)) for (const r of rulesOf(stage(+k))) { const c = r.split('>')[0], a = P.st.c[c] || (P.st.c[c] = [0, 0]); a[0]++; if (v === 3) a[1]++; }   // 前からの記録は、星3を一発正解として数える
  }
  P.gift = typeof d.gift === 'string' ? d.gift : '';   // 毎日のヒントを贈った日
  for (const n of Object.keys(P.stars)) addNotes(rulesOf(stage(+n)));                      // 前からの記録もノートに入れる
  P.blitzBest = int(d.blitzBest, 0, 9999) ? d.blitzBest : 0;   // 3分で何問の自己ベスト
  P.ages = Array.isArray(d.ages) ? d.ages.filter(x => Array.isArray(x) && /^\d{4}-\d\d-\d\d$/.test(x[0]) && int(x[1], 18, 70)).map(x => [x[0], x[1]]).slice(-60) : [];   // 脳年齢の記録(1日1つ。その日のいちばん若いもの)
  P.ageBest = int(d.ageBest, 18, 70) ? d.ageBest : 0;
  P.rankBest = int(d.rankBest, 0, 10) ? d.rankBest : -1; P.rankSec = int(d.rankSec, 0, 99999) ? d.rankSec : 0;   // 検定の自己ベスト(段位の番号・秒)
  const t = obj(d.dtry); P.dtry = /^\d{4}-\d\d-\d\d$/.test(t.d) && int(t.t, 0, 99) ? { d: t.d, t: t.t, h: t.h === true } : { d: '', t: 0, h: false };
})();
let saveTimer = null;
const save = () => {
  P.at = Date.now(); const s = JSON.stringify(P); try { localStorage.setItem(KEY, s); } catch (e) {}
  clearTimeout(saveTimer); saveTimer = setTimeout(() => { saveTimer = null; Native.post('save', { data: s }); }, 300);   // 控え(アプリ版)。まとめて送る
};
const flushSave = () => { if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; Native.post('save', { data: JSON.stringify(P) }); } };
window.addEventListener('pagehide', flushSave);
const t = () => TXT[P.lang], ph = () => PH[P.lang];
const br = s => s.replace(/\|/g, '<wbr>'), flat = s => s.replace(/\|/g, '');
const sentence = r => br(ph().c[r[0]]) + ph().sep + '<wbr>' + br(ph().e[r[1]]);
const cardText = h => br(ph()[h[0]][h.slice(2)]);
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date());
const shift = (s, n) => { const [y, m, d] = s.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); };
const solved = d => P.daily[d] !== undefined;
function streak() { let d = today(); if (!solved(d)) d = shift(d, -1); let n = 0; while (solved(d)) { n++; d = shift(d, -1); } return n; }
const repairedStreak = () => { let d = shift(today(), -2), n = 0; while (solved(d)) { n++; d = shift(d, -1); } return n + 1 + (solved(today()) ? 1 : 0); };
const canRepair = () => { const y = shift(today(), -1); return !solved(y) && solved(shift(y, -1)) && P.daily[shift(y, -1)] !== 0; };   // 救済した日の次の日は救済できない(解かずに伸ばし続けられない)
const cleared = () => Object.keys(P.stars).length;
const reach = () => { for (let n = 1; n <= 300; n++) if (!P.stars[n] && !P.skip[n]) return n; return 300; };   // ここまで開いている
const PACK_FROM = '2026-12', ARCH_FROM = '2026-01-01', ymNow = () => today().slice(0, 7), ymShift = (ym, k) => { const [y, m] = ym.split('-').map(Number), d = new Date(y, m - 1 + k, 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
const packOpen = ym => (P.pass ? 30 : Math.min(30, 3 + (P.pku[ym] | 0)));
const weekDay = (ym, w) => ym + '-' + String(1 + 7 * (w - 1)).padStart(2, '0');   // 毎週10問: 1・8・15・22日に届く
const packCan = k => { const ym = k.slice(0, 7), n = Number(k.slice(8)); if (n < 1 || n > 70 || ym < PACK_FROM || ym > ymNow()) return false; return n <= 30 ? n <= (WEB() ? 3 : packOpen(ym)) : P.pass && weekDay(ym, Math.ceil((n - 30) / 10)) <= today(); };
const exOpen = () => (P.pass || P.exOwn ? 50 : WEB() ? 5 : Math.min(50, 5 + P.exu));
const canPast = d => d >= ARCH_FROM && d < today() && !solved(d) && !P.past[d];
const nextStage = () => { for (let n = 1; n <= 300; n++) if (!P.stars[n] && !P.skip[n]) return n; for (let n = 1; n <= 300; n++) if (!P.stars[n]) return n; return 300; };
const dailyNo = d => { const [y, m, dd] = d.split('-').map(Number); return Math.max(1, Math.round((new Date(y, m - 1, dd) - EPOCH) / 864e5) + 1); };

// ネイティブ(iOSの外枠)との橋渡し。ブラウザでは has() が false になり、広告なしでそのまま進む。
const Native = {
  has() { try { return !!window.webkit.messageHandlers.native; } catch (e) { return false; } },
  post(type, data) { try { window.webkit.messageHandlers.native.postMessage(Object.assign({ type }, data || {})); return true; } catch (e) { return false; } },
};
let pendingReward = null, pendingAt = 0, waitTimer = null, adGuard = null, lastKind = null, lastKindAt = 0;
function askReward(kind, arg) {
  if (!(V.adOn || (pendingReward && Date.now() - pendingAt < 20000))) V.rw = arg;
  if (V.adOn || (pendingReward && Date.now() - pendingAt < 20000)) return;
  if ((P.premium && kind !== 'pack' && kind !== 'arch' && kind !== 'ex') || P.pass || !Native.has()) { if (WEB()) return; applyReward(kind); return; }      // ブラウザ版には動画の報酬はない
  pendingReward = kind; pendingAt = Date.now(); lastKind = kind; lastKindAt = Date.now(); V.wait = kind; V.notice = '';
  clearTimeout(waitTimer); waitTimer = setTimeout(() => { if (pendingReward === kind) { pendingReward = null; V.wait = null; V.notice = t().noAd; render(); } }, 20000);
  Native.post('rewarded', { for: kind });
}
function applyReward(kind) {
  lastKind = null; pendingReward = null; V.wait = null; clearTimeout(waitTimer); const c = V.cur;
  if (kind === 'hint') { P.hints += 3; V.sheet = null; }
  else if (kind === 'continue' && V.view === 'play' && c && c.mode === 'endless' && c.over && c.contUsed < 3) { const n = c.n, k = c.contUsed + 1; start('endless', n); V.cur.contUsed = k; }
  else if (kind === 'streak' && canRepair()) P.daily[shift(today(), -1)] = 0;
  else if (kind === 'star' && V.rw >= 1 && P.stars[V.rw]) P.stars[V.rw] = 3;
  else if (kind === 'skip' && c && c.mode === 'stage' && c.n === V.rw && !c.won) { if (!P.stars[c.n]) P.skip[c.n] = 1; if (V.view === 'play') start('stage', c.n + 1); }
  else if (kind === 'ex') P.exu = Math.min(45, P.exu + 1);
  else if (kind === 'arch' && V.rw) { P.arch[V.rw] = 1; V.sheet = null; if (V.view === 'cal') start('past', V.rw); }
  else if (kind === 'pack' && V.rw) { P.pku[V.rw] = Math.min(27, (P.pku[V.rw] | 0) + 3); V.sheet = null; }
  else if (kind === 'time' && V.view === 'play' && c && c.mode === 'rank' && V.sheet === 'blitzres' && !RK.bonus) { const n = c.n, pen = c.pen; RK.bonus = 30; start('rank', n); V.cur.pen = pen; rkRun(true); }
  save();
}
window.onNative = m => {
  if (!m) return;
  if (m.type === 'rewarded') {
    if (m.ok && pendingReward) applyReward(pendingReward);
    else if (m.ok && lastKind && Date.now() - lastKindAt < 180000) { const k = lastKind; lastKind = null; applyReward(k); }   // 待ちを打ち切ったあとに届いた返事
    else { pendingReward = null; V.wait = null; clearTimeout(waitTimer); if (m.reason === 'noad') V.notice = t().noAd; }
  }
  else if (m.type === 'premium') { P.premium = m.on === true; P.exOwn = m.ex === true; P.pass = m.pass === true; V.sub = m.sub === true; V.buying = false; if (P.pass && V.sheet === 'arch') V.sheet = null; save(); }
  else if (m.type === 'banner') document.documentElement.style.setProperty('--ad', (Number.isFinite(m.h) && m.h > 0 && m.h < 200 ? m.h + 8 : 0) + 'px');
  else if (m.type === 'product') { const s = x => (typeof x === 'string' ? x.replace(/[<>&"'`]/g, '').slice(0, 20) : ''); V.price = s(m.price); V.hprice = s(m.hintsPrice); const q = m.plans && typeof m.plans === 'object' ? m.plans : {}; V.plans = { y: s(q.y), ym: s(q.ym), m: s(q.m), life: s(q.life), ex: s(q.ex), trial: Number.isInteger(q.trial) && q.trial > 0 ? q.trial : 0 }; }
  else if (m.type === 'hints') { V.buying = false; const tx = String(m.tx || ''); if (Number.isInteger(m.n) && m.n > 0 && m.n <= 100 && tx && !P.txs.includes(tx)) { P.txs.push(tx); P.txs = P.txs.slice(-50); P.hints = Math.min(99999, P.hints + m.n); V.notice = t().hintsAdded(m.n); if (V.sheet === 'nohint') V.sheet = null; save(); flushSave(); } Native.post('hintsDone', { tx }); }   // 受け取ったら iOS に「足した」と返す(そこで取引を完了する)
  else if (m.type === 'purchaseEnd') { V.buying = false; if (m.pending === true) V.notice = t().pending; }
  else if (m.type === 'restoreNone') { V.buying = false; V.notice = t().restoreNone; }
  else if (m.type === 'privacyOptions') V.privOpt = m.on === true;
  else if (m.type === 'pause') { V.adOn = true; clearTimeout(waitTimer); clearTimeout(adGuard); adGuard = setTimeout(() => { V.adOn = false; if (pendingReward) { pendingReward = null; V.wait = null; V.notice = t().noAd; } render(); }, 60000); bgmStop(true); try { if (AC) AC.suspend(); } catch (e) {} return; }      // 広告が画面をおおっている間
  else if (m.type === 'resume') { V.adOn = false; if (m.interstitial === true) { P.ads = Math.min(9999, (P.ads | 0) + 1); { const ch = V.cur && V.cur.mode === 'stage' ? Math.min(10, Math.ceil(V.cur.n / 30)) : 0; if (ch) P.chAds[ch] = Math.min(9999, (P.chAds[ch] | 0) + 1); } if (P.ads === 3 || P.ads === 10) V.promo = true; save(); }
    if (pendingReward) { clearTimeout(waitTimer); waitTimer = setTimeout(() => { if (pendingReward) { pendingReward = null; V.wait = null; V.notice = t().noAd; render(); } }, 5000); }   // 広告が閉じても返事が来なければ5秒で戻す
    clearTimeout(adGuard); try { if (AC) AC.resume(); } catch (e) {} bgmStart(); }
  render();
};
let AC = null;
const audio = () => (AC = AC || new (window.AudioContext || window.webkitAudioContext)());
// ---- BGM: index.html と同じ場所に bgm.mp3 を置くと、ループで流れる。無ければBGMなしで動く ----
// BGM: Web Audio で継ぎ目なくループする(iOS の audio タグはループのたびに一瞬止まる)。
// 読めないとき(ファイルの直接読み込みが許されていない等)は audio タグにもどる。
// 音量は効果音より 8〜10dB 小さく。入るときは2秒かけて、正解の音の間は少し下げる(ダッキング)。
const BGM = { el: null, ok: false, buf: null, src: null, gain: null, on: false, mode: '' };
const BGM_VOL = 0.2;   // 曲(ひなげし)は平均 -14dBFS。効果音より 8〜10dB 小さく聞こえる大きさ
function bgmLoad() {
  if (!(Native.has() || location.hash === '#all')) return;                                 // ブラウザ版はBGMなし(読みにも行かない)
  const fallback = () => { try { const el = new Audio(); el.loop = true; el.volume = BGM_VOL; el.preload = 'auto';
    el.addEventListener('canplaythrough', () => { if (!BGM.ok) { BGM.ok = true; BGM.mode = 'tag'; bgmStart(); if (V.view === 'set') render(); } });
    el.src = 'bgm.mp3'; BGM.el = el; } catch (e) {} };
  try {
    const x = new XMLHttpRequest(); x.open('GET', 'bgm.mp3'); x.responseType = 'arraybuffer';
    x.onload = () => { if (!x.response || !x.response.byteLength) return fallback();
      try { audio().decodeAudioData(x.response, b => { BGM.buf = b; BGM.loop = loopPoints(b); BGM.ok = true; BGM.mode = 'wa'; bgmStart(); if (V.view === 'set') render(); }, fallback); } catch (e) { fallback(); } };
    x.onerror = fallback; x.send();
  } catch (e) { fallback(); }
}
bgmLoad();
// MP3 の頭と終わりに入る無音(エンコーダの余白)を飛ばしてループする。そのままだとつなぎ目で一瞬途切れる
function loopPoints(buf) {
  try {
    const d = buf.getChannelData(0), e = buf.numberOfChannels > 1 ? buf.getChannelData(1) : d, th = 1e-4, n = d.length;
    let a = 0; while (a < n && Math.abs(d[a]) < th && Math.abs(e[a]) < th) a++;
    let z = n - 1; while (z > a && Math.abs(d[z]) < th && Math.abs(e[z]) < th) z--;
    if (z - a < buf.sampleRate) return [0, buf.duration];                                    // 1秒未満なら触らない
    return [a / buf.sampleRate, (z + 1) / buf.sampleRate];
  } catch (err) { return [0, buf.duration]; }
}
function bgmStart() {
  if (V.adOn || !P.bgm || !BGM.ok || document.hidden || BGM.on) return;
  try {
    if (BGM.mode === 'wa') {
      const ctx = audio(); if (ctx.state === 'suspended') ctx.resume();
      BGM.gain = ctx.createGain(); BGM.gain.gain.setValueAtTime(0.0001, ctx.currentTime); BGM.gain.gain.exponentialRampToValueAtTime(BGM_VOL, ctx.currentTime + 2);
      BGM.src = ctx.createBufferSource(); BGM.src.buffer = BGM.buf; BGM.src.loop = true; const lp = BGM.loop || [0, BGM.buf.duration]; BGM.src.loopStart = lp[0]; BGM.src.loopEnd = lp[1]; BGM.src.connect(BGM.gain).connect(ctx.destination); BGM.src.start(0, lp[0]);
    } else if (BGM.el) { const p = BGM.el.play(); if (p && p.catch) p.catch(() => { BGM.on = false; }); }
    BGM.on = true;
  } catch (e) { BGM.on = false; }
}
function bgmStop(now) {
  BGM.on = false;
  try {
    if (BGM.src) { const ctx = audio(), s = BGM.src, gn = BGM.gain; gn.gain.cancelScheduledValues(ctx.currentTime); gn.gain.setValueAtTime(gn.gain.value, ctx.currentTime); if (now) { try { s.stop(); } catch (e) {} } else { gn.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5); setTimeout(() => { try { s.stop(); } catch (e) {} }, 600); } BGM.src = null; }
    if (BGM.el) BGM.el.pause();
  } catch (e) {}
}
// 正解の音の間だけ BGM を下げる(-8dB を1.2秒)
function bgmDuck() { try { if (BGM.src && BGM.gain) { const ctx = audio(), g = BGM.gain.gain, n = ctx.currentTime; g.cancelScheduledValues(n); g.setValueAtTime(BGM_VOL, n); g.linearRampToValueAtTime(BGM_VOL * 0.4, n + 0.08); g.setValueAtTime(BGM_VOL * 0.4, n + 0.9); g.linearRampToValueAtTime(BGM_VOL, n + 1.6); } } catch (e) {} }
document.addEventListener('visibilitychange', () => {
  if (V.cur && V.cur.mode === 'rank' && V.view === 'play' && !V.sheet) rkRun(!document.hidden);
  if (V.cur && V.cur.t0 && V.view === 'play') { if (document.hidden) V.hid = Date.now(); else if (V.hid) { V.cur.t0 += Date.now() - V.hid; V.hid = 0; } }   // 裏に回っている間は、解く時間に入れない
  try { if (document.hidden) { flushSave(); bgmStop(true); if (AC) AC.suspend(); } else { if (AC && !V.adOn) AC.resume(); bgmStart(); } } catch (e) {}
  if (!document.hidden) { try { endDrag(); } catch (e) {} if (V.view !== 'play') render(); }
});
let shownDay = null;
setInterval(() => { const d = today(); if (shownDay && d !== shownDay && V.view !== 'play') render(); shownDay = d; }, 30000);
// 音は「指を離した瞬間」か「クリック」でしか鳴らし始められない(iOSの決まり)。最初の操作で必ず始める。
function unlockAudio() { try { if (P.sound || P.bgm) { const ctx = audio(); if (ctx.state === 'suspended') ctx.resume(); } } catch (e) {} bgmStart(); }
for (const type of ['touchend', 'click']) window.addEventListener(type, unlockAudio, { passive: true, capture: true });
function tone(freqs, dur) {
  if (!P.sound) return;
  try {
    audio(); const t0 = AC.currentTime;
    freqs.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(), a = t0 + i * dur; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(0.14, a + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, a + dur + 0.08); o.connect(g); g.connect(AC.destination); o.start(a); o.stop(a + dur + 0.1); });
  } catch (e) {}
}

// 操作の効果音(控えめ。正解・まちがいより小さく短く)。kind: place=カードを置く / lift=外す / hint=ヒント / next=つぎへ
function sfx(kind) {
  if (!P.sound) return;
  try {
    audio(); const t0 = AC.currentTime;
    const blip = (f0, f1, dur, vol, type, at) => { const o = AC.createOscillator(), g = AC.createGain(), a = t0 + (at || 0); o.type = type || 'triangle'; o.frequency.setValueAtTime(f0, a); o.frequency.exponentialRampToValueAtTime(f1, a + dur); g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(vol, a + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, a + dur); o.connect(g); g.connect(AC.destination); o.start(a); o.stop(a + dur + 0.02); };
    if (kind === 'place') blip(520, 300, 0.09, 0.11);                          // コトッ(下がる短い音)
    else if (kind === 'lift') blip(380, 520, 0.06, 0.05);                      // 外す(上がる小さな音)
    else if (kind === 'hint') { blip(784, 784, 0.12, 0.06, 'sine'); blip(988, 988, 0.16, 0.06, 'sine', 0.09); }
    else if (kind === 'next') blip(660, 600, 0.07, 0.05, 'sine');
  } catch (e) {}
}

const recent = [];
// エンドレスで出す章の上限: 自分が進んだ章まで。3つの足し算の導入(122問目)を越えるまでは4章まで
const endlessCap = () => { const n = nextStage(); return n <= 122 ? Math.min(4, Math.ceil(n / 30)) : Math.ceil(n / 30); };
const V = { view: 'home', cur: null, sheet: null, month: null, chap: 1, copied: false };
function start(mode, n) {
  const date = today(), p = mode === 'stage' ? stage(n) : mode === 'daily' ? daily(date) : mode === 'past' ? daily(n) : mode === 'ex' ? EX_DATA[n - 1] : mode === 'pack' ? monthly(n.slice(0, 7), Number(n.slice(8)) - 1) : mode === 'rank' ? endless(V.rk === 'age' ? n : V.rk === 'blitz' ? Math.min(24, n * 2) : Math.floor(n / 2) * 3, 10, recent.slice(-5)) : endless(n, endlessCap(), recent.slice(-5));   // 検定は2〜6章の難しさを2問ずつ
  if (mode === 'endless' || mode === 'rank') { recent.push(answerKey(p)); if (recent.length > 20) recent.shift(); }
  const prevPen = V.cur && V.cur.mode === 'rank' && mode === 'rank' && n > 0 ? V.cur.pen : 0;   // 検定の中では、まちがいの数を引き継ぐ
  const c = V.cur = { mode, n, p, date: mode === 'past' ? n : date, pen: prevPen, tries: 0, hinted: false, out: [], gone: [], msg: '', bad: null, sel: { c: null, e: null }, lock: false, won: false, over: false, contUsed: 0, t0: Date.now() };
  if (mode === 'ex') { c.in = p.ans.map(() => ''); c.fix = p.ans.map(() => false); c.cell = 0; c.pickR = null; c.rfix = false; }
  V.view = 'play'; V.sheet = null; V.copied = false; V.readyAt = Date.now() + 500;   // 「つぎへ」の二度押しが新しい問題に当たらないように
  if (mode === 'stage' && !P.stars[n]) c.tries = P.tries[n] || 0;
  if (mode === 'daily') {
    if (P.daily[date] > 0) { const v = P.daily[date]; c.tries = Math.max(0, v % 100 - 1); c.hinted = v >= 100; c.won = true; c.sel = { c: p.ans[0], e: p.ans[1] }; V.sheet = 'win'; }   // 解いた日は結果を見せる
    else if (P.dtry.d === date) { c.tries = P.dtry.t; c.hinted = P.dtry.h; }
  }
  if (mode === 'daily' && !c.won && !P.premium && !WEB() && P.gift !== date && P.hints < 5) { P.gift = date; P.hints++; save(); c.msg = t().gift; }   // 今日の1問を開いた日にヒントを1つ(5個まで)
  const hs = !c.won && P.hs[hsKey(c)];
  if (hs) { c.lock = hs.lock; c.gone = hs.gone.filter(h => p.t !== 'fill' || (h !== 'c:' + p.ans[0] && h !== 'e:' + p.ans[1])); c.out = hs.out.filter(i => i !== p.ans).slice(0, Math.max(0, (p.choices || p.opts || []).length - 2)); c.hinted = true; if (p.t === 'fill' && hs.lock) c.sel.c = p.ans[0]; if (p.t === 'fill' && hs.e && p.hand.includes('e:' + hs.e)) c.sel.e = hs.e; if (p.t === 'fill') c.gone = c.gone.filter(h => p.hand.includes(h)); }
}
const hsKey = c => c.mode === 'stage' ? 's' + c.n : c.mode === 'daily' || c.mode === 'past' ? 'd' + c.date : c.mode === 'pack' ? 'm' + c.n : null;
function keepHint(c) { const k = hsKey(c); if (k) P.hs[k] = { lock: c.lock, gone: c.gone.slice(), out: c.out.slice(), e: c.lock && c.sel.e === c.p.ans[1] ? c.sel.e : null }; }
// 式の表示。o は数の間の演算子('×+' など。省略は全部 +)
const eqHtml = (e, o) => e.map((x, i) => { if (!i) return x; const op = opsOf(o, e.length - 1)[i - 1]; return (op === '+' ? ' + ' : ` <span class="op">${op}</span> `) + x; }).join('');   // 画面用(記号は読みやすい字で)
const eqText = (e, o) => e.map((x, i) => (i ? ` ${opsOf(o, e.length - 1)[i - 1]} ` : '') + x).join(''), eqShort = (e, o) => e.map((x, i) => (i ? opsOf(o, e.length - 1)[i - 1] : '') + x).join('');
function eqRows(eqs) {
  const c = V.cur, size = Math.max(eqs.length, ...eqs.map(q => q[0].length));
  return `<div class="eqs n${size}">` + eqs.map(([e, v, o], i) => {
    const st = c.won ? 'ok' : c.bad && c.bad.i === i ? 'ng' : '';
    const got = st === 'ng' ? `<small class="got">→${Number.isFinite(c.bad.v) ? c.bad.v : '999+'}</small>` : '';
    return `<div class="eq ${st}"><span class="ex">${eqHtml(e, o)} = ${v}</span><span class="mk">${st === 'ok' ? t().ok : st === 'ng' ? t().ng + got : ''}</span></div>`;
  }).join('') + `</div>`;
}
const byLabel = (p, by) => by < 0 ? t().plain : p.rules.length > 1 ? t().rule(by + 1) : t().ruleOne;
function traceLines(p) {
  const res = calc(p.eq, p.rules, p.ops); let prev = p.eq, po = opsOf(p.ops, p.eq.length - 1);
  return res.steps.map(s => { const k = prev.length - s.a.length + 1, txt = `${eqShort(prev.slice(0, k), po.slice(0, k - 1))} → ${s.a[0]}${t().paren(byLabel(p, s.by))}`; prev = s.a; po = s.o; return txt; });
}
// なぜその式が成り立たないかを言葉にする
function explain(e, rule, o) {
  const res = calc(e, [rule], o), chain = () => { const parts = [eqShort(e, o)]; for (const s of res.steps) parts.push(eqShort(s.a, s.o)); return parts.join(' → '); };
  if (!Number.isFinite(res.v)) return t().tooBig(eqShort(e, o));
  if (!res.fired.some(f => f >= 0)) { if (e.length === 2) return t().whyNot(eqShort(e, o), flat(ph().c[rule[0]]), res.v); return chain() + t().paren(t().plain); }
  if (e.length === 2) return t().wrong(eqShort(e, o), res.v);
  return chain();
}
function failing(eqs, rule) { for (let i = 0; i < eqs.length; i++) { const v = calc(eqs[i][0], [rule], eqs[i][2]).v; if (v !== eqs[i][1]) return { i, v }; } return null; }
// 次のヒントで何をするか。null = もう出せるヒントがない
function nextHint(c) {
  const p = c.p; if (c.won || c.over) return null;
  if (p.t === 'ex') return p.k === 'both' && !c.rfix ? 'exR' : c.fix.some(x => !x) && !(p.k === 'op' && c.hinted) ? 'exD' : null;
  const floor = c.mode === 'endless' ? 1 : 0;                                               // エンドレスは最後の2択までしか絞らない
  if (p.t === 'fill') {
    const conds = p.hand.filter(h => h[0] === 'c'), wrongE = p.hand.filter(h => h[0] === 'e' && h.slice(2) !== p.ans[1] && !c.gone.includes(h));
    if (c.sel.c !== p.ans[0] && conds.length > 1) return 'cond';
    if (c.sel.c !== p.ans[0]) return 'condFree';                                               // 条件カードが1枚だけなら、置くだけ(ヒントは減らない)
    if (wrongE.length > 1) return 'dropE';
    if (wrongE.length === 1 && floor === 0) return c.sel.e === p.ans[1] ? null : 'eff';
    return null;
  }
  const n = (p.choices || p.opts).length; let left = 0; for (let i = 0; i < n; i++) if (i !== p.ans && !c.out.includes(i)) left++;
  return left > floor ? 'drop' : null;
}
const hintOk = c => !!nextHint(c);
const canSkip = c => c.mode === 'stage' && c.tries >= 4 && !c.won && c.n < 299 && !P.stars[c.n] && !WEB();   // 4回まちがえたら、とばせる
// ---- EX 謎解き: 記号に入る数字を打ち込む(選択肢がないので、総当たりできない) ----
const SYM = ['●', '▲', '■', '◆'], symOf = x => String(x).replace(/[abcd]/g, y => `<i class="sy s${y}">${SYM['abcd'.indexOf(y)]}</i>`);
const opHint = p => `a ☆ b = ${p.txt}`;
const exVal = (x, m) => (typeof x === 'number' ? x : x.length === 1 ? m['abcd'.indexOf(x)] : m['abcd'.indexOf(x[0])] * 10 + m['abcd'.indexOf(x[1])]);
const exEqOk = (q, m, rule) => calc(q[0].map(x => exVal(x, m)), [rule], q[1]).v === exVal(q[2], m) && !(typeof q[2] === 'string' && q[2].length === 2 && m['abcd'.indexOf(q[2][0])] === 0);
function exBoard(c) {
  const p = c.p, done = c.won, st = '<b class="st">☆</b>';
  if (p.k === 'op') return `<div class="eqs n3">` + p.ex.map(([a, b, v]) => `<div class="eq"><span class="ex">${a} ${st} ${b} = ${v}</span><span class="mk"></span></div>`).join('') + `<div class="eq ${done ? 'ok' : ''}"><span class="ex">${p.ask.length > 2 ? `(${p.ask[0]} ${st} ${p.ask[1]}) ${st} ${p.ask[2]}` : `${p.ask[0]} ${st} ${p.ask[1]}`} = ${done ? p.ans[0] : t().q}</span><span class="mk">${done ? t().ok : ''}</span></div></div>`;
  return (p.k === 'sym' ? `<div class="rules"><div class="rule"><small>${t().ruleOne}</small>${sentence(p.rules[0])}</div></div>` : '') + `<div class="eqs n3">` + p.eqs.map(([L, op, v]) => `<div class="eq ${done ? 'ok' : ''}"><span class="ex">${L.map((x, i) => (i ? ` ${op ? `<span class="op">${op}</span>` : '+'} ` : '') + symOf(x)).join('')} = ${symOf(v)}</span><span class="mk">${done ? t().ok : ''}</span></div>`).join('') + `</div>`;
}
function exPad(c) {
  const p = c.p, dead = c.won ? ' disabled' : '', full = c.in.every(x => x !== '') && (p.k !== 'both' || c.pickR !== null);
  return (p.k === 'both' ? `<div class="exr">` + p.opts.map((x, i) => `<button class="choice${c.pickR === i ? ' on' : ''}" data-a="exrule" data-v="${i}"${c.won || c.rfix ? ' disabled' : ''}>${sentence(x)}</button>`).join('') + `</div>` : '') +
    `<div class="cells">` + c.in.map((x, i) => `<button class="cellin${c.cell === i ? ' on' : ''}${c.fix[i] ? ' fix' : ''}" data-a="excell" data-v="${i}"${dead}>${p.k === 'op' ? '' : `<i class="sy s${'abcd'[i]}">${SYM[i]}</i><span>=</span>`}<b>${x === '' ? '&nbsp;' : x}</b></button>`).join('') + `</div>` +
    `<div class="pad">` + ['1', '2', '3', '4', '5', 'del', '6', '7', '8', '9', '0'].map(x => `<button data-a="exkey" data-v="${x}"${x === 'del' ? ' aria-label="⌫"' : ''}${dead}>${x === 'del' ? '⌫' : x}</button>`).join('') + `<button class="padgo" data-a="exgo" aria-label="${t().decide}"${full && !c.won ? '' : ' disabled'}>OK</button></div>`;
}
function exPlay() {
  const c = V.cur, p = c.p, T = t();
  return `<main class="play"><header><button class="back" data-a="toex">‹ EX</button><div class="where">EX ${c.n}</div><button class="hintb${hintOk(c) ? (c.tries >= 2 && !c.hinted ? ' nudge' : '') : ' spent'}" data-a="hint"${c.won ? ' disabled' : ''}>${T.hint} ${P.premium ? '∞' : P.hints}</button></header>` +
    `<p class="ask">${p.k === 'op' ? T.exAskOp : p.k === 'sym' ? T.exAskSym : T.exAskBoth}</p><section class="board"><div class="inner">${exBoard(c)}</div></section>` +
    (V.sheet ? sheetView() : `<p class="msg${c.err && !V.notice ? '' : ' info'}" role="status">${V.notice || c.msg || '&nbsp;'}</p><section class="answer ex">${exPad(c)}</section>`) + `</main>`;
}
function exView() {
  const T = t(), open = exOpen(), n = Object.keys(P.ex).length;
  const cells = Array.from({ length: 50 }, (_, i) => `<button class="cell${P.ex[i + 1] ? ' done' : ''}" data-a="explay" data-v="${i + 1}"${i < open ? '' : ' disabled'}><b>${i + 1}</b><small>${'★'.repeat(P.ex[i + 1] || 0)}</small></button>`).join('');
  const price = V.plans && V.plans.ex, more = open >= 50 ? '' : WEB() ? `<button class="go packb" data-a="getapp">${T.getApp}</button>` : `<p class="nsum">${T.exLock}</p><div class="row exb"><button class="${price ? 'ghost2' : 'go'}" data-a="exopen"${V.wait ? ' disabled' : ''}>${V.wait ? T.loading : T.exV}</button>${price ? `<button class="go" data-a="plan" data-v="ex"${V.buying ? ' disabled' : ''}>${T.exBuy} ${price}</button>` : ''}</div>`;
  return `<main class="sub-view">${topBar(T.ex)}<p class="nsum">${T.exSub}${T.dot}${n} / 50</p><div class="grid exg">${cells}</div>${V.notice ? `<p class="notice">${V.notice}</p>` : ''}${more}</main>`;
}
function exGo(c) {
  const p = c.p, v = c.in.map(Number);
  if (v.every((x, i) => x === p.ans[i]) && (p.k !== 'both' || c.pickR === p.oi)) return win();
  if (p.k === 'op') return miss(t().exNg);
  const ok = p.eqs.filter(q => exEqOk(q, v, p.k === 'both' ? p.opts[c.pickR] : p.rules[0])).length;
  miss(ok > 0 && ok < p.eqs.length ? t().near(ok, p.eqs.length) : t().exNg);
}
function playView() {
  if (V.cur.mode === 'ex') return exPlay();
  const c = V.cur, p = c.p, T = t(), dead = c.won || c.over;
  const where = c.mode === 'stage' ? T.stage(c.n) : c.mode === 'daily' ? T.daily : c.mode === 'past' ? `${T.daily} ${c.date.slice(5).replace('-', '/')}` : c.mode === 'pack' ? packName(c.n) : c.mode === 'rank' ? (V.rk === 'blitz' ? `${T.solvedN(c.n)} <span id="clock" class="clock">${fmtTime(blitzLeft())}</span>` : `${V.rk === 'age' ? `${c.n + 1} / 6` : T.rankQ(c.n + 1)} <span id="clock" class="clock">${fmtTime(rkNow() + c.pen * 10)}</span>`) : T.run(c.n + 1);
  const long = p.eqs ? p.eqs.some(q => q[0].length > 2) : p.eq.length > 2;
  let ask = p.t === 'pick' ? T.askPick : p.t === 'calc' ? T.askCalc : T.askFill;
  if (c.mode === 'stage' && T.coach[c.n]) ask = T.coach[c.n];
  let board, answer;
  if (p.t === 'pick') {
    board = eqRows(p.eqs);
    answer = `<div class="choices">` + p.choices.map((r, i) => `<button class="choice${c.out.includes(i) ? ' out' : ''}${c.won && i === p.ans ? ' hit' : ''}" data-a="pick" data-v="${i}"${c.out.includes(i) || dead ? ' disabled' : ''}>${sentence(r)}</button>`).join('') + `</div>`;
  } else if (p.t === 'calc') {
    board = `<div class="rules">` + p.rules.map((r, i) => `<div class="rule"><small>${p.rules.length > 1 ? T.rule(i + 1) : T.ruleOne}</small>${sentence(r)}</div>`).join('') + `</div>` +
      `<div class="eqs n${Math.max(2, p.eq.length)}"><div class="eq ${c.won ? 'ok' : ''}"><span class="ex">${eqHtml(p.eq, p.ops)} = ${c.won ? p.opts[p.ans] : T.q}</span><span class="mk">${c.won ? T.ok : ''}</span></div></div>`;
    answer = `<div class="opts">` + p.opts.map((o, i) => `<button class="opt${c.out.includes(i) ? ' out' : ''}" data-a="opt" data-v="${i}"${c.out.includes(i) || dead ? ' disabled' : ''}>${o}</button>`).join('') + `</div>`;
  } else {
    board = eqRows(p.eqs);
    const slot = k => c.sel[k]
      ? `<button class="slot full ${k}${c.lock && k === 'c' ? ' locked' : ''}" data-k="${k}" data-a="unslot" data-v="${k}"${dead ? ' disabled' : ''}>${br(ph()[k][c.sel[k]])}</button>`
      : `<button class="slot ${k}" data-k="${k}" data-a="emptyslot" data-v="${k}"${dead ? ' disabled' : ''}>${k === 'c' ? T.cond : T.eff}</button>`;
    answer = `<div class="fill"><div class="slots"><div class="frame">${slot('c')}<span class="sep">${ph().sep.trim()}</span></div><div class="frame">${slot('e')}<span class="sep"></span></div></div>` +
      `<div class="hand">` + ['c', 'e'].map(k => `<div class="col">` + p.hand.filter(h => h[0] === k).map(h => { const used = c.sel[h[0]] === h.slice(2), gone = c.gone.includes(h); return `<button class="word ${h[0]}${gone ? ' out' : ''}" data-a="word" data-v="${h}"${used || gone || dead ? ' disabled' : ''}>${cardText(h)}</button>`; }).join('') + `</div>`).join('') + `</div>` +
      `<button class="go" data-a="decide"${c.sel.c && c.sel.e && !dead ? '' : ' disabled'}>${T.decide}</button></div>`;
  }
  const coached = c.mode === 'stage' && !!T.coach[c.n];
  const usesEven = (p.t === 'fill' ? p.hand.includes('c:even') : p.t === 'pick' ? p.choices.some(x => x[0] === 'even') : p.rules.some(x => x[0] === 'even'));
  const ansRules = p.t === 'fill' ? [p.ans] : p.t === 'pick' ? [p.choices[p.ans]] : p.rules;
  const hasZero = (p.eqs ? p.eqs.map(q => [q[0], q[2]]) : [[p.eq, p.ops]]).some(([e, o]) => e.includes(0) || calc(e, ansRules, o).steps.slice(0, -1).some(s => s.a[0] === 0));   // 途中の答えが0になる式も含める
  const four = p.eqs ? p.eqs.some(q => q[0].length > 3) : p.eq.length > 3;
  const learned = (c.mode === 'stage' ? c.n : nextStage()) > 180 && !four;                // 7章からは、計算のきまりの注記を出さない(もう覚えている)。4つ並ぶ式があるときは出す
  const note = c.won ? '' : [(p.eqs ? p.eqs.some(q => q[2]) : !!p.ops) && c.mode === 'stage' && c.n <= 75 && !c.bad ? T.opsNote : '', long && !coached && !learned && !c.bad ? T.l2r : '', p.t === 'calc' && p.rules.length > 1 ? T.first : '', usesEven && hasZero ? T.zeroEven : ''].filter(Boolean).join('<br>');
  return `<main class="play"><header><button class="back" data-a="home">‹ ${T.home}</button><div class="where">${where}</div><button class="hintb${hintOk(c) ? (c.tries >= 2 && !c.hinted && !dead && ['stage', 'daily', 'past', 'pack'].includes(c.mode) ? ' nudge' : '') : ' spent'}" data-a="hint"${c.won || c.over || c.mode === 'rank' ? ' disabled' : ''}>${T.hint} ${c.mode === 'rank' ? '—' : P.premium ? '∞' : P.hints}</button></header>` +
    `<p class="ask">${ask}</p><section class="board"><div class="inner">${V.sheet === 'rankintro' ? '<p class="bigq">?</p>' : board + (note ? `<p class="note">${note}</p>` : '')}</div></section>` +
    (V.sheet ? sheetView() : `<p class="msg${(c.bad || c.err) && !V.notice ? '' : ' info'}" role="status">${V.notice || c.msg || '&nbsp;'}</p>${canSkip(c) ? `<button class="promo skip" data-a="skip"${V.wait ? ' disabled' : ''}>${V.wait ? T.loading : P.premium || !Native.has() ? T.skipF : T.skip}</button>` : ''}<section class="answer">${answer}</section>`) + `</main>`;
}
function answerHtml(p) { if (p.t === 'ex') return p.k === 'op' ? `<p class="small">${t().exForm}</p><p class="made num">${opHint(p)}</p>` : (p.k === 'both' ? `<p class="made">${sentence(p.rules[0])}</p>` : '') + `<p class="made num">${p.ans.map((x, i) => `<i class="sy s${'abcd'[i]}">${SYM[i]}</i>=${x}`).join(' &nbsp; ')}</p>`; return p.t === 'calc' ? `<p class="made num">${eqHtml(p.eq, p.ops)} = ${p.opts[p.ans]}</p>` : `<p class="made">${sentence(p.t === 'fill' ? p.ans : p.choices[p.ans])}</p>`; }
function sheetView() { const h = sheetHtml(); return V.wait ? h.replace('<div class="sheet', '<div class="waiting sheet') : h; }
function sheetHtml() {
  const s = V.sheet, T = t(), c = V.cur; if (!s) return '';
  const free = P.premium || !Native.has();
  const waiting = V.wait ? ' disabled' : '', note = V.notice ? `<p class="notice">${V.notice}</p>` : '';
  if (s === 'license') return `<div class="sheet"><strong class="plainh">${T.license}</strong><p class="small">${T.licenseText}${BGM.ok ? '<br>BGM: “Hinageshi” by Wataru Yuki (OpenTracks, formerly DOVA-SYNDROME)' : ''}</p><button class="ghost2" data-a="closesheet">${T.close}</button></div>`;
  if (s === 'getapp') return `<div class="sheet"><strong class="plainh">${T.webEnd}</strong><p>${T.webEndNote}</p>` + (CONFIG.appStoreUrl ? `<button class="go" data-a="getapp">${T.getApp}</button>` : '') + `<button class="ghost2" data-a="home">${T.home}</button></div>`;
  if (s === 'nohint') {
    if (WEB()) return `<div class="sheet"><strong class="plainh">${T.noHint}</strong><p>${T.webHint}</p>` + (CONFIG.appStoreUrl ? `<button class="go" data-a="getapp">${T.getApp}</button>` : '') + `<button class="ghost2" data-a="closesheet">${T.close}</button></div>`;
    return `<div class="sheet"><strong class="plainh">${T.noHint}</strong><button class="go" data-a="gethint"${waiting}>${V.wait ? T.loading : free ? T.getHintFree : T.getHint}</button>` +
      (Native.has() && !P.premium ? `<button class="ghost2 best" data-a="buy"${V.buying ? ' disabled' : ''}>${T.premium}${V.price ? ' ' + V.price : ''}</button>` + passBtn() + (V.hprice ? `<button class="ghost2" data-a="buyhints"${V.buying ? ' disabled' : ''}>${T.hintPack} ${V.hprice}</button>` : '') : '') + note + `<button class="ghost2" data-a="closesheet">${T.close}</button></div>`;   // 動画・買い切り・ヒント10個(買い切りが割安に見える並び)
  }
  if (s === 'arch') { const d = V.archDate;
    if (WEB()) return `<div class="sheet"><strong class="plainh">${T.arch}</strong>` + (CONFIG.appStoreUrl ? `<button class="go" data-a="getapp">${T.getApp}</button>` : '') + `<button class="ghost2" data-a="closesheet">${T.close}</button></div>`;
    return `<div class="sheet"><strong class="plainh">${T.arch} ${d.slice(5).replace('-', '/')}</strong>` + `<button class="go" data-a="archgo"${waiting}>${V.wait ? T.loading : T.archV}</button>` + passBtn() + note + `<button class="ghost2" data-a="closesheet">${T.close}</button></div>`; }
  if (s === 'rankintro') { const lock = cleared() < 60, row = (k, name, intro, best, off) => `<button class="go" data-a="rankgo" data-v="${k}"${off ? ' disabled' : ''}>${name}</button><p class="small ${k}">${off ? T.rankLock : intro + (best ? '<br>' + best : '')}</p>`;
    return `<div class="sheet rki"><strong class="plainh">${T.rank}</strong>` + row('age', T.age, T.ageIntro, P.ageBest ? fmt(T.ageBest, P.ageBest) : '') + row('ten', T.goTen, T.rankIntro, P.rankBest >= 0 ? T.bestG(T.grades[P.rankBest] + ' ' + fmtTime(P.rankSec)) : '', lock) + row('blitz', T.goBlitz, T.blitzIntro, P.blitzBest ? T.blitzBest(P.blitzBest) : '', lock) + `<button class="ghost2" data-a="home">${T.home}</button></div>`; }
  if (s === 'ageres') { const q = c.result; return `<div class="sheet win"><strong class="plainh">${T.ageTitle}</strong><p class="grade">${fmt(T.ageRes, q.age)}</p><p class="num">${fmtTime(q.sec)}</p>${c.pen ? `<p class="small">${T.pen(c.pen)}</p>` : ''}<p class="small">${q.best ? T.newBest : fmt(T.ageBest, P.ageBest)}<br>${T.ageNote}</p>` +
    `<div class="row"><button class="go" data-a="rankshare">${V.copied ? T.copied : T.share}</button><button class="ghost2" data-a="rankagain">${T.again}</button></div><button class="ghost2" data-a="home">${T.home}</button></div>`; }
  if (s === 'blitzres') { const r = c.result; return `<div class="sheet win"><strong class="plainh">${T.blitz}</strong><p class="grade">${T.blitzRes(r.n)}</p>${c.pen ? `<p class="small">${T.penBlitz} × ${c.pen}</p>` : ''}<p class="small">${r.best ? T.newBest : T.blitzBest(P.blitzBest | 0)}</p>` +
    `<div class="row"><button class="go" data-a="rankshare">${V.copied ? T.copied : T.share}</button><button class="ghost2" data-a="rankagain">${T.again}</button></div>${RK.bonus || WEB() ? '' : `<button class="ghost2" data-a="more30"${waiting}>${V.wait ? T.loading : free ? T.moreF : T.more}</button>${note}`}<button class="ghost2" data-a="home">${T.home}</button></div>`; }
  if (s === 'rankres') { const r = c.result; return `<div class="sheet win"><strong class="plainh">${T.rankRes}</strong><p class="grade">${T.grades[r.g]}</p><p class="num">${fmtTime(r.sec)}</p>${c.pen ? `<p class="small">${T.pen(c.pen)}</p>` : ''}<p class="small">${r.best ? T.newBest : T.bestG(T.grades[P.rankBest] + ' ' + fmtTime(P.rankSec))}</p>` +
    `<div class="row"><button class="go" data-a="rankshare">${V.copied ? T.copied : T.share}</button><button class="ghost2" data-a="rankagain">${T.again}</button></div><button class="ghost2" data-a="home">${T.home}</button></div>`; }
  if (s === 'over') return `<div class="sheet"><strong class="plainh">${T.over}</strong><p>${c.n > 0 ? T.ran(c.n) + T.dot : ''}${T.best(P.best)}</p>${c.msg ? `<p class="small">${c.msg}</p>` : ''}<p class="small">${T.answerWas}</p>${answerHtml(c.p)}` +
    (c.contUsed >= 3 || WEB() ? '' : `<button class="go" data-a="continue"${waiting}>${V.wait ? T.loading : free ? T.contFree : T.cont}</button>`) + note + `<div class="row"><button class="${c.contUsed >= 3 || WEB() ? 'go' : 'ghost2 wide'}" data-a="endless">${T.again}</button><button class="ghost2" data-a="home">${T.home}</button></div></div>`;
  const stars = c.mode === 'stage' ? (P.stars[c.n] || 1) : c.mode === 'pack' ? (P.pk[c.n] || 1) : c.mode === 'ex' ? (P.ex[c.n] || 1) : 0;
  let h = `<div class="sheet win"><strong>${T.right}</strong>`;
  if (c.chClear) h = `<div class="sheet win"><strong>${T.chClear(c.n / 30)}</strong>`;
  h += c.p.t === 'calc' ? `<p class="trace">${traceLines(c.p).join('<br>')}</p>` : answerHtml(c.p);
  if (c.newNote) h += `<p class="newnote">${T.noteNew(c.newNote)}</p>`;
  if (stars) h += `<span class="stars">${'★'.repeat(stars)}<i>${'★'.repeat(3 - stars)}</i></span>`;
  if (c.mode === 'daily') h += `<p>${T.try(c.tries + 1)}${T.dot}${T.streak(streak())}</p><div class="row"><button class="go" data-a="share">${V.copied ? T.copied : T.share}</button><button class="ghost2" data-a="home">${T.home}</button></div>`;
  else if (c.mode === 'past') h += `<p>${T.try(c.tries + 1)}</p><button class="go" data-a="tocal">${T.cal}</button>`;
  else if (c.mode === 'stage' && c.n >= 300) h += `<p>${T.allDone}</p><button class="go" data-a="home">${T.home}</button>`;
  else {
    if (c.chClear && Native.has() && !P.premium && !V.promo) h += `<p class="small">${(P.chAds[c.n / 30] | 0) ? T.adsSeen(P.chAds[c.n / 30]) + '<br>' : ''}${T.pitch}</p><button class="promo" data-a="buy"${V.buying ? ' disabled' : ''}>${T.premium}${V.price ? ' ' + V.price : ''}</button>${passBtn()}`;   // 章クリア(ピーク)で1回だけ
    else if (V.promo && Native.has() && !P.premium) h += `<button class="promo" data-a="buy"${V.buying ? ' disabled' : ''}>${T.premium}${V.price ? ' ' + V.price : ''}</button>`;   // 全画面広告の3回目・10回目のあとだけ。「つぎへ」の位置は動かさない(上に小さく)
    else if (c.mode === 'stage' && stars < 3 && !WEB()) h += `<button class="promo" data-a="star3"${V.wait ? ' disabled' : ''}>${V.wait ? T.loading : free ? T.starF : T.star}</button>`;   // 取り返しのリワード
    h += (V.notice ? `<p class="notice">${V.notice}</p>` : '') + `<button class="go" data-a="next">${T.next}</button>`;
  }
  return h + `</div>`;
}
const hasPlans = () => Native.has() && !P.pass && V.plans && (V.plans.y || V.plans.m || V.plans.life);
const passBtn = () => (hasPlans() ? `<button class="promo" data-a="shop">${t().seeP}</button>` : '');
const GRADE_CUT = [100, 130, 160, 200, 240, 290, 350, 420, 500, 600, Infinity];
// 脳年齢: 6問の合計秒(まちがい1回 +10秒)から。18〜70歳で頭打ち(落ちこませない)。ただの目安
const AGE_CUT = [[30, 18], [40, 20], [55, 25], [70, 30], [90, 35], [110, 40], [135, 45], [165, 50], [200, 55], [245, 60], [300, 65], [380, 70]];
const ageOf = sec => { if (sec <= AGE_CUT[0][0]) return 18; for (let i = 1; i < AGE_CUT.length; i++) { const [a, x] = AGE_CUT[i - 1], [b, y] = AGE_CUT[i]; if (sec <= b) return Math.round(x + (y - x) * (sec - a) / (b - a)); } return 70; };
const gradeOf = sec => GRADE_CUT.findIndex(x => sec <= x);
const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
// 検定の時計: 裏に回っている間は止める
const RK = { acc: 0, from: 0, timer: null, bonus: 0 }, BLITZ = 180;   // 3分で何問: 180秒、まちがえると -5秒
const blitzLeft = () => Math.max(0, BLITZ + RK.bonus - rkNow() - V.cur.pen * 5);
const rkNow = () => RK.acc + (RK.from ? (Date.now() - RK.from) / 1000 : 0);
function rkRun(on) { if (on && !RK.from) RK.from = Date.now(); if (!on && RK.from) { RK.acc += (Date.now() - RK.from) / 1000; RK.from = 0; } clearInterval(RK.timer); RK.timer = on ? setInterval(() => { const el = document.getElementById('clock'), b = V.rk === 'blitz'; if (el) el.textContent = fmtTime(b ? blitzLeft() : rkNow() + V.cur.pen * 10); if (b && blitzLeft() <= 0 && V.view === 'play' && V.cur.mode === 'rank' && !V.sheet) blitzEnd(); }, 250) : null; }
function blitzEnd() { const c = V.cur; rkRun(false); c.won = true; c.result = { n: c.n, best: c.n > (P.blitzBest | 0) }; if (c.result.best) P.blitzBest = c.n; V.sheet = 'blitzres'; save(); bgmDuck(); tone([660, 880, 1320], 0.09); Native.post('cleared', { mode: 'rank', review: false }); render(); }
function homeView() {
  const T = t(), d = solved(today()), st = streak(), n = cleared(), openD = n >= 3, openE = n >= 30, free = P.premium || !Native.has();
  const nx = Math.min(300, nextStage()), ch = Math.ceil(nx / 30), inCh = Object.keys(P.stars).filter(k => Math.ceil(k / 30) === ch).length;
  // 今週の7日(今日が右端)。解いた日は塗る
  const dots = Array.from({ length: 7 }, (_, i) => { const k = shift(today(), i - 6); return `<i class="${solved(k) ? 'on' : ''}${i === 6 ? ' td' : ''}"></i>`; }).join('');
  const dailyCard = `<button class="tcard${openD && !d ? ' due' : ''}" data-a="daily"${openD ? '' : ' disabled'}><span class="tl"><b>${T.daily}</b><small>${!openD ? T.lockD : (d ? T.done + ' ' + T.ok : T.notyet)}</small></span>` +
    (openD ? `<span class="tr"><span class="dots" aria-label="${T.thisWeek}">${dots}</span><small>${st ? T.streak(st) : '&nbsp;'}</small></span>` : '') + `</button>`;
  const stageBtn = `<button class="big primary cont" data-a="stages"><span>${n ? T.cont2 : T.begin}</span><small>${n >= 300 ? '300 / 300' : T.stage(nx)}</small>` + (n ? `<span class="bar"><i style="width:${inCh / 30 * 100}%"></i></span><small class="prog">${T.chapProg(ch, inCh)}</small>` : '') + `</button>`;
  return `<main class="home"><div class="brand"><div class="logo">1+1=4</div><div class="sub">${T.title}</div></div><div class="menu">` + dailyCard + stageBtn +
    `<div class="three six"><button class="mid" data-a="pack"${openD ? '' : ' disabled'}><span>${T.pack}</span><small>${openD ? fmt(T.mDone, packDone(ymNow())) : T.lockD}</small></button>` +
    `<button class="mid" data-a="ex"${n >= 15 ? '' : ' disabled'}><span>${T.ex}</span><small>${n < 15 ? T.exLockD : Object.keys(P.ex).length ? Object.keys(P.ex).length + ' / 50' : T.exSub}</small></button>` +
    `<button class="mid" data-a="endless"${openE ? '' : ' disabled'}><span>${T.endless}</span><small>${openE ? T.best(P.best) : T.lockE}</small></button>` +
    `<button class="mid" data-a="rank"${n >= 15 ? '' : ' disabled'}><span>${T.rank}</span><small>${n < 15 ? T.ageLock : P.ageBest ? fmt(T.ageBest, P.ageBest) : P.rankBest >= 0 ? T.grades[P.rankBest] : T.rankSub}</small></button>` +
    `<button class="mid" data-a="notes"${n ? '' : ' disabled'}><span>${T.notes}</span><small>${T.noteCount(P.notes.length, NOTE_KEYS.length)}</small></button>` +
    `<button class="mid" data-a="stats"${n ? '' : ' disabled'}><span>${T.stats}</span><small>${T.radar}</small></button></div>` +
    (canRepair() && !WEB() ? `<button class="repair" data-a="repair"${V.wait ? ' disabled' : ''}>${V.wait ? T.loading : (free ? T.repairFree : T.repair) + T.dot + T.streak(repairedStreak())}</button>` : '') + `</div>` +
    `<nav class="foot"><button data-a="list">${T.list}</button><button data-a="cal">${T.cal}</button>${hasPlans() ? `<button data-a="shop">${T.shop}</button>` : ''}<button data-a="set">${T.set}</button></nav></main>`;
}
const notesPer = () => (innerHeight < 620 ? 5 : innerHeight < 720 ? 6 : 8);   // 画面の高さで1ページの数を決める(スクロールなし)
// 前提ノート: 1ページ最大8個。見つけていないものは「？？？」
function notesView() {
  const T = t(), per = notesPer(), pages = Math.ceil(NOTE_KEYS.length / per), pg = Math.min(pages - 1, Math.max(0, V.npage | 0));
  const items = NOTE_KEYS.slice(pg * per, pg * per + per).map((k, i) => { const no = pg * per + i + 1, have = P.notes.includes(k), r = k.split('>');
    return `<li class="${have ? 'have' : ''}"><b>${no}</b><span>${have ? `<em class="c">${br(ph().c[r[0]])}</em>${ph().sep}<wbr><em class="e">${br(ph().e[r[1]])}</em>` : T.noteLock}</span></li>`; }).join('');
  return `<main class="sub-view">${topBar(T.notes)}<p class="nsum">${T.noteCount(P.notes.length, NOTE_KEYS.length)}${P.notes.length ? '' : T.dot + T.noteEmpty}</p><ol class="notes">${items}</ol>` +
    `<div class="calhead"><button class="icon" data-a="npage" data-v="-1"${pg ? '' : ' disabled'} aria-label="‹">‹</button><strong>${T.page(pg + 1, pages)}</strong><button class="icon" data-a="npage" data-v="1"${pg < pages - 1 ? '' : ' disabled'} aria-label="›">›</button></div></main>`;
}
const topBar = title => `<header><button class="back" data-a="${V.view === 'chap' ? 'list' : 'home'}">‹ ${V.view === 'chap' ? t().list : V.view === 'shop' ? t().close : t().home}</button><div class="where">${title}</div><span class="hintb ghostsp"></span></header>`;
function listView() {
  const nx = reach();
  return `<main class="sub-view">${topBar(t().list)}<div class="chaps">` + Array.from({ length: 10 }, (_, i) => {
    const ch = i + 1, from = i * 30 + 1; let n = 0, st = 0; for (let k = from; k < from + 30; k++) if (P.stars[k]) { n++; st += P.stars[k]; }
    return `<button class="chrow" data-a="chap" data-v="${ch}"${from <= nx ? '' : ' disabled'}><span>${t().ch(ch)}</span><span class="bar"><i style="width:${n / 30 * 100}%"></i></span><small class="st">★${st}</small><small>${n}/30</small></button>`;
  }).join('') + `</div></main>`;
}
function chapView() {
  const from = (V.chap - 1) * 30 + 1, nx = reach();
  return `<main class="sub-view">${topBar(t().ch(V.chap))}<div class="grid">` + Array.from({ length: 30 }, (_, i) => {
    const n = from + i, s = P.stars[n] || 0;
    return `<button class="cell${s ? ' done' : ''}${n === nx && !s ? ' next' : ''}" data-a="stage" data-v="${n}"${n <= nx ? '' : ' disabled'}><b>${n}</b><small>${'★'.repeat(s)}</small></button>`;
  }).join('') + `</div></main>`;
}
const packName = k => { const n = Number(k.slice(8)); return n <= 30 ? `${t().pack} ${n}` : `${fmt(t().weekN, Math.ceil((n - 30) / 10))} ${(n - 1) % 10 + 1}`; };
const packDone = ym => { let n = 0; for (let i = 1; i <= 30; i++) if (P.pk[ym + '-' + i]) n++; return n; };
const ymHead = ym => { const [y, m] = ym.split('-').map(Number); return P.lang === 'ja' ? `${y}年${m}月` : new Date(y, m - 1, 1).toLocaleDateString(t().loc, { year: 'numeric', month: 'long' }); };
// 今月の30問: 最初の3問は無料。つづきは動画1本で3問ずつ(買い切りの人も、選べば動画で開ける)。前提パスなら全部＋毎週10問
function packView() {
  const T = t(), ym = V.ym || (V.ym = ymNow()), weeks = P.pass || hasPlans(), w = weeks ? V.pw | 0 : 0, from = w ? 20 + w * 10 : 0, size = w ? 10 : 30;
  let done = 0; const cells = Array.from({ length: size }, (_, i) => { const n = from + i + 1, k = ym + '-' + n, s = P.pk[k] || 0; if (s) done++; return `<button class="cell${s ? ' done' : ''}" data-a="packgo" data-v="${k}"${packCan(k) ? '' : ' disabled'}><b>${i + 1}</b><small>${'★'.repeat(s)}</small></button>`; }).join('');
  const seg = weeks ? `<div class="seg pweek">` + [0, 1, 2, 3, 4].map(x => `<button data-a="pweek" data-v="${x}" class="${x === w ? 'on' : ''}">${x ? fmt(T.weekN, x) : '30'}</button>`).join('') + `</div>` : '';
  const late = w && weekDay(ym, w) > today() ? `<p class="nsum">${fmt(T.weekFrom, weekDay(ym, w).slice(5).replace('-', '/'))}</p>` : '';
  const more = w ? late + (P.pass ? '' : `<p class="nsum">${T.weekLock}</p><button class="go packb" data-a="shop">${T.seeP}</button>`) : packOpen(ym) >= 30 ? '' : WEB() ? `<button class="go packb" data-a="getapp">${T.getApp}</button>` :
    `<p class="nsum">${T.lockP}</p><button class="go packb" data-a="packopen"${V.wait ? ' disabled' : ''}>${V.wait ? T.loading : T.openP}</button>` + passBtn();
  return `<main class="sub-view">${topBar(T.pack)}<div class="calhead"><button class="icon" data-a="pmonth" data-v="-1"${ym > PACK_FROM ? '' : ' disabled'} aria-label="‹">‹</button><strong>${ymHead(ym)}${T.dot}${done} / ${size}</strong><button class="icon" data-a="pmonth" data-v="1"${ym < ymNow() ? '' : ' disabled'} aria-label="›">›</button></div>${seg}<div class="grid${w ? ' wk10' : ''}">${cells}</div>${V.notice ? `<p class="notice">${V.notice}</p>` : ''}${more}</main>`;
}
// 成績: 今月の数字は誰でも。月ごとの伸びと、苦手・得意な条件は前提パス
// 能力(0〜100): 速さ=平均10秒で100・120秒で0 / 正確さ=一発正解 / 自力=ヒントなし / 応用=むずかしい式の一発正解 / 継続=この14日に遊んだ日数
const skills = L => { const rate = (A, f) => (A.length ? Math.round(A.filter(f).length / A.length * 100) : 0), sec = L.reduce((a, x) => a + x[0], 0) / Math.max(1, L.length), hd = L.filter(x => x[1] & 4), since = shift(today(), -13);
  return [Math.round(Math.max(0, Math.min(100, (Math.log(120) - Math.log(Math.max(10, sec))) / Math.log(12) * 100))), rate(L, x => x[1] & 1), rate(L, x => x[1] & 2), rate(hd, x => x[1] & 1), Math.round(P.st.d.filter(d => d >= since && d <= today()).length / 14 * 100)]; };
function radarSvg(v, prev) {
  const C = 130, R = 80, pt = (i, k) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; return [C + Math.cos(a) * R * k, 110 + Math.sin(a) * R * k].map(x => x.toFixed(1)); }, poly = f => [0, 1, 2, 3, 4].map(i => pt(i, f(i)).join(',')).join(' ');
  return `<svg class="radar" viewBox="0 0 260 218" role="img" aria-label="${t().axes.map((x, i) => x + ' ' + v[i]).join(', ')}">` + [0.25, 0.5, 0.75, 1].map(k => `<polygon class="gr" points="${poly(() => k)}"/>`).join('') + (prev ? `<polygon class="pv" points="${poly(i => prev[i] / 100)}"/>` : '') + `<polygon class="nw" points="${poly(i => v[i] / 100)}"/>` +
    t().axes.map((x, i) => { const [a, b] = pt(i, 1.2); return `<text x="${a}" y="${Number(b) + (i === 0 ? -2 : 4)}" text-anchor="middle">${x}<tspan x="${a}" dy="13" class="sc">${v[i]}</tspan></text>`; }).join('') + `</svg>`;
}
// 脳年齢の推移(折れ線)。若いほど上
function ageSvg(A) {
  const W = 280, H = 130, lo = Math.max(15, Math.min(...A.map(x => x[1])) - 4), hi = Math.min(74, Math.max(...A.map(x => x[1])) + 4), X = i => (A.length < 2 ? W / 2 : 34 + i * (W - 50) / (A.length - 1)), Y = a => 18 + (a - lo) / (hi - lo) * (H - 46), md = d => d.slice(5).replace('-', '/');
  const z = A.length - 1, b = A.reduce((m, x, i) => (x[1] < A[m][1] ? i : m), 0);
  return `<svg class="agel" viewBox="0 0 ${W} ${H}" role="img" aria-label="${A.map(x => md(x[0]) + ' ' + x[1]).join(', ')}">` + [lo, Math.round((lo + hi) / 2), hi].map(a => `<line x1="28" x2="${W - 8}" y1="${Y(a)}" y2="${Y(a)}"/><text x="24" y="${Y(a) + 4}" text-anchor="end">${a}</text>`).join('') +
    `<polyline points="${A.map((x, i) => X(i).toFixed(1) + ',' + Y(x[1]).toFixed(1)).join(' ')}"/>` + A.map((x, i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(x[1]).toFixed(1)}" r="${i === z ? 4.5 : 2.5}"/>`).join('') +
    [...new Set(z - b > 2 ? [b, z] : [z])].map(i => `<text class="lb" x="${Math.min(W - 20, X(i))}" y="${Y(A[i][1]) - 8}" text-anchor="middle">${A[i][1]}</text>`).join('') + `<text x="34" y="${H - 4}">${md(A[0][0])}</text>` + (z ? `<text x="${W - 8}" y="${H - 4}" text-anchor="end">${md(A[z][0])}</text>` : '') + `</svg>`;
}
function statsView() {
  const T = t(), pc = a => (a && a[0] ? Math.round(a[1] / a[0] * 100) : 0), now = P.st.m[ymNow()] || [0, 0], big = `<div class="shopcard"><strong>${T.stNow}</strong><p class="stbig">${fmt(T.stN, now[0])}${now[0] ? T.dot + fmt(T.stFirst, pc(now)) : ''}</p></div>`;
  let body;
  const rr = P.st.r, rad = rr.length < 10 ? `<div class="shopcard"><strong>${T.radar}</strong><p class="small">${fmt(T.radarFew, 10 - rr.length)}</p></div>` : `<div class="shopcard"><strong>${T.radar}</strong><div class="${P.pass ? '' : 'veil'}"${P.pass ? '' : ' aria-hidden="true"'}>${radarSvg(skills(rr.slice(-30)), rr.length >= 40 ? skills(rr.slice(0, -30)) : null)}</div>${P.pass ? `<p class="small">${T.radarNote}</p>` : ''}</div>`;
  if (!P.pass) body = rad + `<p class="nsum">${T.stLock}</p>` + (hasPlans() ? `<button class="go packb" data-a="shop">${T.seeP}</button>` : '');
  else {
    const ms = Array.from({ length: 6 }, (_, i) => ymShift(ymNow(), i - 5)), mx = Math.max(1, ...ms.map(m => (P.st.m[m] || [0])[0]));
    const rows = ms.map(m => { const a = P.st.m[m] || [0, 0]; return `<li><b>${m.slice(2).replace('-', '/')}</b><span class="bar"><i style="width:${a[0] / mx * 100}%"></i></span><small>${a[0]}${a[0] ? ` (${pc(a)}%)` : ''}</small></li>`; }).join('');
    const ages = P.ages.slice(-30), ageBox = ages.length ? `<div class="shopcard"><strong>${T.ageHist}</strong>${ageSvg(ages)}<p class="small">${T.ageNote}</p></div>` : '';
    const cs = Object.entries(P.st.c).filter(([, a]) => a[0] >= 3).sort((x, y) => pc(x[1]) - pc(y[1]) || y[1][0] - x[1][0]), li = L => L.map(([k, a]) => `<li><span>${flat(ph().c[k])}</span><small>${pc(a)}%</small></li>`).join('');
    const weak = cs.slice(0, 3), good = cs.slice(3).slice(-3).reverse();
    body = rad + ageBox + `<div class="shopcard"><strong>${T.stMonths}</strong><ul class="stat">${rows}</ul></div><div class="shopcard"><strong>${T.stWeak}</strong>${weak.length >= 3 ? `<ul class="stat c">${li(weak)}</ul>` : `<p class="small">${T.stFew}</p>`}</div>` + (good.length ? `<div class="shopcard"><strong>${T.stGood}</strong><ul class="stat c">${li(good)}</ul></div>` : '');
  }
  return `<main class="sub-view">${topBar(T.stats)}<div class="settings shop">${big}${body}</div></main>`;
}
// プラン: 1年(おすすめ)・1か月・ずっと・買い切り(広告なし)。値段・期間・自動更新・解約・規約をここに全部書く(App Store の決まり 3.1.2)
function shopView() {
  const T = t(), q = V.plans || {}, dis = V.buying ? ' disabled' : '', has = q.y || q.m || q.life;
  const plan = (id, name, sub, price, best) => (price ? `<button class="plan${best ? ' best' : ''}" data-a="plan" data-v="${id}"${dis}><span><b>${name}</b>${sub ? `<small>${sub}</small>` : ''}</span><em>${price}</em></button>` : '');
  const trial = q.trial ? fmt(T.trial, q.trial) : '';
  return `<main class="sub-view">${topBar(T.shop)}<div class="settings shop"><div class="shopcard${P.pass ? ' owned' : ''}"><strong>${T.pass_}</strong><ul class="perks">${T.passPerks.map(x => `<li>${x}</li>`).join('')}</ul>` +
    (P.pass ? `<p class="bought">✓ ${T.active}</p>${V.sub ? `<button class="ghost2" data-a="manage">${T.manage}</button>` : ''}` : has ? plan('yearly', T.year, [trial, q.ym ? fmt(T.perM, q.ym) : ''].filter(Boolean).join(T.dot), q.y, true) + plan('monthly', T.month, '', q.m) + plan('lifetime', T.life, T.lifeSub, q.life) + (q.y || q.m ? `<p class="small">${T.autoR}</p>` : '') : `<p class="small">${T.none}</p>`) + `</div>` +
    (P.premium ? '' : `<div class="shopcard">${plan('buy', T.premium, T.oneTime, V.price)}${plan('hints10', T.hintPack, '', V.hprice)}</div>`) + (P.exOwn || P.pass || !q.ex ? '' : `<div class="shopcard">${plan('ex', T.ex + ' 50', T.oneTime, q.ex)}</div>`) + (V.notice ? `<p class="notice">${V.notice}</p>` : '') +
    `<div class="links"><button data-a="restore"${dis}>${T.restore}</button><a href="#" data-a="open" data-v="terms">${T.terms}</a><a href="${CONFIG.privacyUrl}" data-a="open" data-v="privacy">${T.privacy}</a></div></div></main>`;
}
function calView() {
  const m = V.month || (V.month = new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), pad = m.getDay(), td = today();
  let cells = t().week.map(w => `<span class="wk">${w}</span>`).join('') + '<span></span>'.repeat(pad);
  for (let d = 1; d <= days; d++) { const k = ymd(new Date(m.getFullYear(), m.getMonth(), d)); const cls = `day${solved(k) ? ' done' : P.past[k] ? ' late' : ''}${k === td ? ' today' : ''}`; cells += canPast(k) && cleared() >= 3 ? `<button class="${cls} open" data-a="past" data-v="${k}">${d}</button>` : `<span class="${cls}">${d}</span>`; }
  const head = P.lang === 'ja' ? `${m.getFullYear()}年${m.getMonth() + 1}月` : m.toLocaleDateString(t().loc, { year: 'numeric', month: 'long' });
  return `<main class="sub-view${V.sheet === 'arch' ? ' archopen' : ''}">${topBar(t().cal)}<div class="calhead"><button class="icon" data-a="month" data-v="-1" aria-label="‹">‹</button><strong>${head}</strong><button class="icon" data-a="month" data-v="1" aria-label="›">›</button></div><div class="cal">${cells}</div><p class="streak">${t().streak(streak())}</p>${V.sheet === 'arch' ? sheetView() : cleared() >= 3 ? `<p class="nsum">${t().calNote}</p>` : ''}</main>`;
}
function setView() {
  const T = t(), seg = (a, opts, cur) => `<div class="seg">` + opts.map(([v, l]) => `<button data-a="${a}" data-v="${v}" class="${String(cur) === v ? 'on' : ''}">${l}</button>`).join('') + `</div>`;
  const rate = '';
  // 買い切りは枠で囲んだカードに(何が手に入るかを ✓ で3つ)
  const shop = Native.has() ? `<div class="shopcard${P.premium ? ' owned' : ''}"><strong>${T.premium}</strong>` + (P.premium ? `<p class="bought">✓ ${T.bought}</p></div>` : `<span class="once">${T.oneTime}</span><ul class="perks">${T.perks.map(x => `<li>${x}</li>`).join('')}</ul><div class="row"><button class="go" data-a="buy"${V.buying ? ' disabled' : ''}>${T.buy}${V.price ? ' ' + V.price : ''}</button><button class="ghost2" data-a="restore"${V.buying ? ' disabled' : ''}>${T.restore}</button></div></div>`) : '';
  const links = [Native.has() ? `<button data-a="rate">${T.rate}</button>` : '', Native.has() && V.privOpt ? `<button data-a="privopts">${T.privOpt}</button>` : '', Native.has() || CONFIG.privacyUrl ? `<a href="${CONFIG.privacyUrl || '#'}" data-a="open" data-v="privacy" target="_blank" rel="noopener">${T.privacy}</a>` : '', Native.has() || CONFIG.contactUrl ? `<a href="${CONFIG.contactUrl || '#'}" data-a="open" data-v="contact" target="_blank" rel="noopener">${T.contact}</a>` : '', `<button data-a="license">${T.license}</button>`].filter(Boolean).join('');
  return `<main class="sub-view">${topBar(T.set)}<div class="settings"><label>${T.size}</label>${seg('size', [['false', T.normal], ['true', T.large]], P.large)}` + (BGM.ok ? `<div class="pair"><div><label>${T.bgm}</label>${seg('bgm', [['true', T.on], ['false', T.off]], P.bgm)}</div><div><label>${T.sound}</label>${seg('sound', [['true', T.on], ['false', T.off]], P.sound)}</div></div>` : `<label>${T.sound}</label>${seg('sound', [['true', T.on], ['false', T.off]], P.sound)}`) + `<label>${T.lang}</label><div class="langs">` + LANGS.map(([v, l]) => `<button data-a="lang" data-v="${v}" class="${P.lang === v ? 'on' : ''}">${l}</button>`).join('') + `</div>${shop}${rate}${V.notice ? `<p class="notice">${V.notice}</p>` : ''}<div class="links">${links}</div></div>${V.sheet === 'license' ? sheetView() : ''}</main>`;
}
// 式が入りきらないときは、入るまで式を小さくする
function fit() {
  const b = document.querySelector('.board'); if (!b) return; const inner = b.firstElementChild; let s = 1.5;
  b.style.setProperty('--s', s);
  while (s > 0.45 && (inner.offsetHeight > b.clientHeight + 0.5 || inner.scrollWidth > b.clientWidth + 0.5)) { s -= 0.05; b.style.setProperty('--s', s); }
}
// 下の帯の広告(バナー): 問題を解く画面・プラン・設定には出さない(誤タップと購入の邪魔を防ぐ)。画面が低い機種にも出さない
const adView = () => Native.has() && !P.premium && innerHeight >= 660 && cleared() >= 3 && ['home', 'list', 'chap', 'cal', 'notes', 'pack', 'ex'].includes(V.view);
function render() {
  document.documentElement.lang = P.lang; document.documentElement.classList.toggle('large', !!P.large); document.title = t().doc;
  const v = { home: homeView, play: playView, list: listView, chap: chapView, cal: calView, set: setView, notes: notesView, pack: packView, ex: exView, shop: shopView, stats: statsView }[V.view];
  const bn = adView(); document.documentElement.classList.toggle('ad', bn); if (V.lastBn !== bn || V.lastView !== V.view) { V.lastBn = bn; V.lastView = V.view; Native.post('view', { name: V.view, banner: bn }); }
  if ((V.view === 'play' || V.view === 'cal' ? V.sheet : null) !== lastSheet) { lastSheet = V.view === 'play' || V.view === 'cal' ? V.sheet : null; sheetAt = Date.now(); }   // シートが出た時刻
  document.getElementById('app').innerHTML = v(); fit();
}
let lastSheet = null, sheetAt = 0;
// レビュー依頼: 気分がいい瞬間にだけ出す。間違えた直後・広告の直後・最初の12問のうちは出さない。
// 実際に出すかはiOSが決める(1年に3回まで)。こちらでも同じ節目では1回しか頼まない。
function maybeAskReview(c) {
  const done = cleared(), at = [];
  if (c.mode === 'stage' && c.tries === 0 && c.n % 30 === 0) at.push('chapter' + c.n / 30);   // 章の最後を一発で解いた
  if (c.mode === 'daily' && c.tries === 0 && [3, 7, 30].includes(streak())) at.push('streak' + streak());
  if (c.mode === 'endless' && c.n >= 15 && c.n === P.best) at.push('endless' + Math.floor(c.n / 15));
  if (c.mode === 'stage' && c.tries === 0 && c.n === 15) at.push('stage15');
  if (c.mode === 'ex' && c.tries <= 1 && c.n === 5) at.push('ex5');
  if (c.mode === 'rank' && c.result && c.result.age && c.result.best && c.pen === 0) at.push('age');
  const key = at.find(k => !P.asked.includes(k));
  if (!key || done < 12 || Date.now() - P.lastAsk < 30 * 864e5) return false;
  P.asked.push(key); P.lastAsk = Date.now(); save();
  setTimeout(() => Native.post('review'), 900);                                            // 正解の表示を見てから
  return true;
}
function win() {
  if (V.cur.mode === 'rank') return rankWin();
  const c = V.cur; c.won = true; c.msg = ''; c.bad = null; V.sheet = 'win'; V.copied = false;
  c.newNote = addNotes(rulesOf(c.p));                                                         // 新しい前提ならノートに(番号を見せる)
  if (c.mode === 'endless' || (c.mode === 'stage' && !P.stars[c.n]) || (c.mode === 'daily' && !solved(c.date)) || (c.mode === 'past' && !P.past[c.date]) || (c.mode === 'pack' && !P.pk[c.n]) || (c.mode === 'ex' && !P.ex[c.n])) {   // 成績
    const ok = c.tries === 0 && !c.hinted ? 1 : 0, add = (o, k) => { const a = o[k] || (o[k] = [0, 0]); if (a[0] < 99999) { a[0]++; a[1] += ok; } };
    const hard = c.p.t === 'ex' ? true : c.p.t === 'calc' ? c.p.eq.length > 2 || !!c.p.ops : c.p.eqs.some(q => q[0].length > 2 || q[2]);   // 応用: 3つ並ぶ式か、× − の入る問題
    P.st.r.push([Math.max(0, Math.min(300, Math.round((Date.now() - c.t0) / 1000))), (c.tries === 0 ? 1 : 0) + (c.hinted ? 0 : 2) + (hard ? 4 : 0)]); P.st.r = P.st.r.slice(-60);
    if (P.st.d[P.st.d.length - 1] !== today()) { P.st.d.push(today()); P.st.d = P.st.d.slice(-20); }
    add(P.st.m, ymNow()); for (const k of new Set(rulesOf(c.p).map(r => r.split('>')[0]))) add(P.st.c, k);
  }
  c.chClear = c.mode === 'stage' && c.n % 30 === 0 && !P.stars[c.n];                          // 章の最後を初めて解いた
  if (c.p.t === 'fill') c.sel = { c: c.p.ans[0], e: c.p.ans[1] };
  if (hsKey(c)) delete P.hs[hsKey(c)];
  if (c.mode === 'stage') { if (!P.stars[c.n]) P.stars[c.n] = c.tries === 0 ? 3 : c.tries === 1 ? 2 : 1; delete P.tries[c.n]; }   // 星は最初にクリアしたときの成績
  if (c.mode === 'stage') delete P.skip[c.n];
  if (c.mode === 'past' && !solved(c.date) && !P.past[c.date]) P.past[c.date] = Math.min(99, c.tries + 1) + (c.hinted ? 100 : 0);   // 連続記録には数えない
  if (c.mode === 'ex' && !P.ex[c.n]) P.ex[c.n] = c.tries === 0 ? 3 : c.tries === 1 ? 2 : 1;
  if (c.mode === 'pack' && !P.pk[c.n]) P.pk[c.n] = c.tries === 0 ? 3 : c.tries === 1 ? 2 : 1;
  if (c.mode === 'daily' && !solved(c.date)) { P.daily[c.date] = Math.min(99, c.tries + 1) + (c.hinted ? 100 : 0); P.dtry = { d: '', t: 0, h: false }; }
  if (c.mode === 'endless') { c.n++; if (c.n > P.best) P.best = c.n; }
  save(); bgmDuck(); tone([660, 880, 1320], 0.09); Native.post('haptic', { kind: 'success' }); const asked = Native.has() ? maybeAskReview(c) : false; Native.post('cleared', { mode: c.mode, review: asked });   // 評価を頼んだクリアでは全画面広告を出さない
}
// 惜しいときは「3つ中2つは合ってる」と先に言う(ニアミスはやる気になる)
function nearMsg(eqs, r) { const ok = eqs.filter(q => calc(q[0], [r], q[2]).v === q[1]).length; return ok > 0 && ok < eqs.length ? t().near(ok, eqs.length) : ''; }
function rankWin() {
  const c = V.cur; c.won = true; c.msg = ''; c.bad = null; addNotes(rulesOf(c.p)); tone([660, 880], 0.07); Native.post('haptic', { kind: 'success' });
  if (V.rk === 'blitz' || c.n < (V.rk === 'age' ? 5 : 9)) { render(); setTimeout(() => { if (V.cur === c && V.view === 'play' && !V.sheet) { start('rank', c.n + 1); render(); } }, 650); return; }   // つぎの問題へ自動で
  rkRun(false); const sec = Math.round(rkNow() + c.pen * 10), g = gradeOf(sec);
  if (V.rk === 'age') {
    const age = ageOf(sec), d = today(), last = P.ages[P.ages.length - 1];
    c.result = { sec, age, best: !P.ageBest || age < P.ageBest }; if (c.result.best) P.ageBest = age;
    if (last && last[0] === d) last[1] = Math.min(last[1], age); else { P.ages.push([d, age]); P.ages = P.ages.slice(-60); }
    V.sheet = 'ageres'; save(); bgmDuck(); tone([660, 880, 1320], 0.09); Native.post('cleared', { mode: 'rank', review: Native.has() ? maybeAskReview(c) : false }); render(); return;
  }
  c.result = { sec, g, best: P.rankBest < 0 || g < P.rankBest || (g === P.rankBest && sec < P.rankSec) };
  if (c.result.best) { P.rankBest = g; P.rankSec = sec; }
  V.sheet = 'rankres'; save(); tone([660, 880, 1320], 0.09); Native.post('cleared', { mode: 'rank', review: false }); render();
}
function miss(msg, bad) {
  if (V.cur.mode === 'rank') { const c = V.cur; c.pen++; c.msg = (V.rk === 'blitz' ? t().penBlitz : t().penNote) + (/^(ja|zh)/.test(P.lang) ? '。' : '. ') + msg; if (V.rk === 'blitz' && blitzLeft() <= 0) { blitzEnd(); return; } c.bad = bad || null; c.err = true; c.tries++; tone([196], 0.16); Native.post('haptic', { kind: 'error' }); return; }
  const c = V.cur; c.tries++; c.msg = msg; c.bad = bad || null; c.err = true;
  if (c.mode === 'stage' && !P.stars[c.n]) P.tries[c.n] = Math.min(99, c.tries);
  if (c.tries === 2 && !c.hinted && hintOk(c) && c.mode !== 'endless') c.msg += (/^(ja|zh)/.test(P.lang) ? '。' : '. ') + t().nudge;   // 2回まちがえたらヒントをすすめる
  if (c.mode === 'daily') P.dtry = { d: c.date, t: Math.min(99, c.tries), h: c.hinted };
  if (c.mode === 'endless') { c.over = true; V.sheet = 'over'; Native.post('over', { n: c.n }); }
  save(); tone([196], 0.16); Native.post('haptic', { kind: 'error' });
}
let swallow = false;
const a0 = el => el.dataset.a;
document.getElementById('app').addEventListener('click', ev => {
  const el = ev.target.closest('[data-a]'); if (!el || el.disabled || V.adOn) return;
  if (el.closest('.sheet') && Date.now() - sheetAt < 600) return;                           // シートが出た直後の二度押しで読まずに進まない
  if (V.wait && (el.closest('.sheet') || a0(el) === 'home')) return;                        // 動画を待っている間はシートのボタンもホームも押せない(報酬が消えないように)
  const a = el.dataset.a, v = el.dataset.v, c = V.cur, playing = c && !c.won && !c.over;
  if ((a === 'word' || a === 'unslot') && swallow) return;                                   // ドラッグを離した瞬間のクリックだけ無視する
  if (['word', 'exkey', 'exgo', 'exrule', 'unslot', 'emptyslot', 'decide', 'pick', 'opt', 'hint'].includes(a) && Date.now() < (V.readyAt || 0)) return;   // 問題の始めの0.5秒は効かない(「つぎへ」の二度押し対策)
  V.notice = '';
  if (a === 'home' && V.view === 'shop' && V.shopFrom && V.shopFrom !== 'shop') { V.view = V.shopFrom; V.shopFrom = null; render(); return; }
  if (a === 'home') { V.view = 'home'; V.sheet = null; V.promo = false; rkRun(false); }
  else if (a === 'daily') start('daily', 0);
  else if (a === 'stages') { if (cleared() >= 300) { V.view = 'list'; render(); return; } const n = nextStage(); if (WEB() && n > CONFIG.webStageLimit) { start('stage', CONFIG.webStageLimit); V.sheet = 'getapp'; } else start('stage', n); }
  else if (a === 'pack') { V.pw = 0; V.ym = ymNow(); V.view = 'pack'; V.sheet = null; }
  else if (a === 'pmonth') { const ym = ymShift(V.ym, Number(v)); if (ym >= PACK_FROM && ym <= ymNow()) V.ym = ym; }
  else if (a === 'packgo') { if (packCan(v)) start('pack', v); }
  else if (a === 'ex' || a === 'toex') { V.view = 'ex'; V.sheet = null; V.promo = false; }
  else if (a === 'explay') { if (Number(v) <= exOpen()) start('ex', Number(v)); }
  else if (a === 'exopen') askReward('ex');
  else if (a === 'pweek') V.pw = Number(v);
  else if (a === 'stats') V.view = 'stats';
  else if (a === 'packopen') askReward('pack', V.ym);
  else if (a === 'past') { if (P.pass || P.arch[v]) start('past', v); else { V.archDate = v; V.sheet = 'arch'; } }
  else if (a === 'archgo') askReward('arch', V.archDate);
  else if (a === 'tocal') { Native.post('breakpoint'); const [y, m] = c.date.split('-').map(Number); V.month = new Date(y, m - 1, 1); V.view = 'cal'; V.sheet = null; }
  else if (a === 'star3') askReward('star', c.n);
  else if (a === 'skip') { if (canSkip(c)) askReward('skip', c.n); }
  else if (a === 'more30') askReward('time');
  else if (a === 'shop') { V.shopFrom = V.view; V.view = 'shop'; V.sheet = V.shopFrom === 'play' ? V.sheet : null; Native.post('plans'); }
  else if (a === 'plan') { if (!V.buying) { V.buying = true; Native.post('purchase', v === 'buy' ? {} : { id: v }); } }
  else if (a === 'manage') Native.post('manage');
  else if (a === 'continue') { if (V.view === 'play' && c && c.mode === 'endless' && c.over && c.contUsed < 3) askReward('continue'); }
  else if (a === 'stage') { const n = Number(v); if (WEB() && n > CONFIG.webStageLimit) { start('stage', CONFIG.webStageLimit); V.sheet = 'getapp'; } else start('stage', n); }
  else if (a === 'endless') { if (V.view === 'play' && V.sheet === 'over') Native.post('breakpoint'); start('endless', 0); }
  else if (a === 'rank') { start('rank', 0); V.sheet = 'rankintro'; rkRun(false); RK.acc = 0; }
  else if (a === 'rankgo') { if (v !== 'age' && cleared() < 60) return; V.rk = v === 'blitz' || v === 'age' ? v : 'ten'; start('rank', 0); V.sheet = null; RK.acc = 0; RK.from = 0; RK.bonus = 0; rkRun(true); V.readyAt = Date.now() + 300; }
  else if (a === 'rankagain') { Native.post('breakpoint'); start('rank', 0); V.sheet = 'rankintro'; RK.acc = 0; }
  else if (a === 'rankshare') { const r = c.result, text = V.rk === 'age' ? fmt(t().ageShare, r.age) : V.rk === 'blitz' ? t().blitzShare(r.n) : t().rankShare(t().grades[r.g], fmtTime(r.sec)), full = CONFIG.shareUrl ? text + '\n' + CONFIG.shareUrl : text;
    if (!Native.post('share', { text: full })) { if (navigator.share) navigator.share({ text: full }).catch(() => {}); else { try { navigator.clipboard.writeText(full).then(() => { V.copied = true; render(); }, () => {}); } catch (e) {} } } }
  else if (a === 'list') V.view = 'list';
  else if (a === 'chap') { V.chap = Number(v); V.view = 'chap'; }
  else if (a === 'cal') { V.sheet = null; V.month = null; V.view = 'cal'; }
  else if (a === 'notes') { V.view = 'notes'; V.npage = Math.floor(Math.max(0, NOTE_KEYS.indexOf(P.notes[P.notes.length - 1])) / notesPer()); }
  else if (a === 'npage') V.npage = (V.npage | 0) + Number(v);
  else if (a === 'month') V.month = new Date(V.month.getFullYear(), V.month.getMonth() + Number(v), 1);
  else if (a === 'set') V.view = 'set';
  else if (a === 'lang') { P.lang = v; save(); }
  else if (a === 'size') { P.large = v === 'true'; save(); }
  else if (a === 'sound') { P.sound = v === 'true'; save(); }
  else if (a === 'bgm') { P.bgm = v === 'true'; save(); if (P.bgm) bgmStart(); else bgmStop(); }
  else if (a === 'buy') { if (!V.buying) { V.buying = true; Native.post('purchase'); } }
  else if (a === 'buyhints') { if (!V.buying) { V.buying = true; Native.post('purchase', { id: 'hints10' }); } }
  else if (a === 'restore') { if (!V.buying) { V.buying = true; Native.post('restore'); } }
  else if (a === 'rate') Native.post('writeReview');
  else if (a === 'privopts') Native.post('privacyOptions');
  else if (a === 'open') { if (Native.post('open', { what: v })) ev.preventDefault(); return; }
  else if (a === 'license') V.sheet = 'license';
  else if (a === 'getapp') { if (CONFIG.appStoreUrl) location.href = CONFIG.appStoreUrl; return; }
  else if (a === 'repair') askReward('streak');
  else if (a === 'closesheet') V.sheet = null;
  else if (a === 'gethint') askReward('hint');
  else if (a === 'next') { V.promo = false; sfx('next'); Native.post('breakpoint'); if (c.mode === 'stage') { const n = Math.min(300, c.n + 1); if (WEB() && n > CONFIG.webStageLimit) V.sheet = 'getapp'; else start('stage', n); } else if (c.mode === 'ex') { if (c.n < 50 && c.n + 1 <= exOpen()) start('ex', c.n + 1); else { V.view = 'ex'; V.sheet = null; } } else if (c.mode === 'pack') { const ym = c.n.slice(0, 7), i = Number(c.n.slice(8)) + 1; if ((i <= 30 || i % 10 !== 1) && packCan(ym + '-' + i)) start('pack', ym + '-' + i); else { V.ym = ym; V.view = 'pack'; V.sheet = null; } } else { const n = c.n, used = c.contUsed; start('endless', n); V.cur.contUsed = used; } }
  else if (a === 'share') {
    const p = c.p, eq = p.eqs[0], n = c.tries + 1, sq = '🟥'.repeat(Math.min(4, n - 1)) + '🟩';
    const text = t().shareText(dailyNo(c.date), `${eqText(eq[0], eq[2])} = ${eq[1]}`, sq, n, c.hinted, streak());
    const full = CONFIG.shareUrl ? text + '\n' + CONFIG.shareUrl : text;
    if (!Native.post('share', { text: full })) {
      if (navigator.share) navigator.share({ text: full }).catch(() => {});
      else { try { navigator.clipboard.writeText(full).then(() => { V.copied = true; render(); }, () => {}); } catch (e) {} }
    }
  }
  else if (!playing) return;
  else if (a === 'pick') { const i = Number(v), p = c.p; if (i === p.ans) win(); else { c.out.push(i); const f = failing(p.eqs, p.choices[i]); miss(nearMsg(p.eqs, p.choices[i]) + explain(p.eqs[f.i][0], p.choices[i], p.eqs[f.i][2]), f); } }
  else if (a === 'opt') {
    const i = Number(v), p = c.p;
    if (i === p.ans) win();
    else { c.out.push(i); const s0 = calc(p.eq, p.rules, p.ops).steps[0], n0 = p.eq.length - s0.a.length + 1; miss(p.eq.length > 2 ? t().firstStep(`${eqShort(p.eq.slice(0, n0), p.ops)} → ${s0.a[0]}`, byLabel(p, s0.by)) : t().wrongCalc); }
  }
  else if (a === 'exrule') { if (!c.rfix) { c.pickR = Number(v); c.msg = ''; sfx('place'); } }
  else if (a === 'excell') { if (!c.fix[Number(v)]) c.cell = Number(v); }
  else if (a === 'exkey') {
    const i = c.cell, op = c.p.k === 'op'; c.msg = ''; if (c.fix[i]) { render(); return; }
    if (v === 'del') { c.in[i] = c.in[i].slice(0, -1); sfx('lift'); }
    else { c.in[i] = op ? (c.in[i] === '0' ? v : (c.in[i] + v).slice(0, 3)) : v; sfx('place'); if (!op) { const nx = c.in.findIndex((x, k) => x === '' && !c.fix[k]); if (nx >= 0) c.cell = nx; } }   // 記号は1けた。入れたら次の空きへ
  }
  else if (a === 'exgo') { if (c.in.every(x => x !== '') && (c.p.k !== 'both' || c.pickR !== null)) { const key = c.in.join() + '|' + c.pickR; if (c.lastWrong !== key) { c.lastWrong = key; exGo(c); } } }
  else if (a === 'word') { const k = v[0]; if (!(c.lock && k === 'c')) { c.sel[k] = v.slice(2); c.msg = ''; c.bad = null; sfx('place'); } }
  else if (a === 'unslot') { if (c.lock && v === 'c') c.err = false, c.msg = t().lockedByHint; else { sfx('lift'); c.sel[v] = null; c.msg = ''; c.bad = null; } }
  else if (a === 'emptyslot') c.err = false, c.msg = v === 'c' ? t().tapBlue : t().tapOrange;
  else if (a === 'decide') {
    const r = [c.sel.c, c.sel.e]; if (!r[0] || !r[1]) return; const f = failing(c.p.eqs, r);
    if (!f) win(); else if (c.lastWrong === r.join('>')) { c.msg = explain(c.p.eqs[f.i][0], r, c.p.eqs[f.i][2]); c.bad = f; } else { c.lastWrong = r.join('>'); miss(nearMsg(c.p.eqs, r) + explain(c.p.eqs[f.i][0], r, c.p.eqs[f.i][2]), f); }
  }
  else if (a === 'hint') {
    if (Date.now() - (V.hintAt || 0) < 500) return; V.hintAt = Date.now();               // 二度押しで2個減らない
    const kind = nextHint(c), T = t(), p = c.p;
    if (!kind) { c.err = false; c.msg = T.noMoreHint; render(); return; }
    if (kind === 'condFree') { sfx('hint'); c.sel.c = p.ans[0]; c.lock = true; c.err = false, c.msg = T.hintCond(flat(ph().c[p.ans[0]])); c.bad = null; render(); return; }
    if (!P.premium && P.hints <= 0) V.sheet = 'nohint';
    else {
      if (kind === 'exR') { c.pickR = p.oi; c.rfix = true; c.err = false; c.msg = T.exHintR; }
      else if (kind === 'exD') {
        c.err = false;
        if (p.k === 'op') c.msg = `${T.exForm}: ${opHint(p)}`;   // 謎の計算は、☆ の正体をそのまま見せる
        else { const i = c.fix.findIndex(x => !x); c.in[i] = String(p.ans[i]); c.fix[i] = true; c.cell = Math.max(0, c.fix.findIndex(x => !x)); c.msg = fmt(T.exHint, SYM[i]); }
      }
      else if (kind === 'cond') { c.sel.c = p.ans[0]; c.lock = true; c.err = false, c.msg = T.hintCond(flat(ph().c[p.ans[0]])); }                 // 正しい条件カードを入れる
      else if (kind === 'dropE') { c.sel.c = p.ans[0]; c.lock = true; const h = p.hand.find(x => x[0] === 'e' && x.slice(2) !== p.ans[1] && !c.gone.includes(x)); c.gone.push(h); if (c.sel.e === h.slice(2)) c.sel.e = null; c.err = false, c.msg = T.hintDrop; }   // ちがう効果カードを1枚消す
      else if (kind === 'eff') { c.sel.c = p.ans[0]; c.sel.e = p.ans[1]; c.lock = true; c.err = false, c.msg = T.hintEff(flat(ph().e[p.ans[1]])); }   // 最後のヒント: 正しい効果カードも入れる
      else { const n = (p.choices || p.opts).length; for (let i = 0; i < n; i++) if (i !== p.ans && !c.out.includes(i)) { c.out.push(i); break; } c.err = false, c.msg = T.hintDrop; }
      c.hinted = true; c.bad = null; if (!P.premium) P.hints--; keepHint(c); sfx('hint');
      if (c.mode === 'daily') P.dtry = { d: c.date, t: c.tries, h: true };
      save();
    }
  }
  render();
});
// カードのドラッグ（タップでも置ける）
let drag = null;
function endDrag() { if (!drag) return; if (drag.g) drag.g.remove(); drag.el.classList.remove('lifting'); document.querySelectorAll('.over').forEach(e => e.classList.remove('over')); drag = null; }
const slotAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest('.slot'); };
document.getElementById('app').addEventListener('pointerdown', ev => {
  if (drag) return;                                                                          // 2本目の指は無視する
  const el = ev.target.closest('.word, .slot.full'); if (!el || el.disabled || ev.button > 0 || !V.cur || V.cur.won || V.cur.over) return;
  const from = el.classList.contains('slot') ? el.dataset.k : null;
  if (from === 'c' && V.cur.lock) return;
  drag = { k: from || el.dataset.v[0], w: from ? V.cur.sel[from] : el.dataset.v.slice(2), from, el, x: ev.clientX, y: ev.clientY, on: false, pid: ev.pointerId };
});
window.addEventListener('pointermove', ev => {
  if (!drag || ev.pointerId !== drag.pid) return;
  if (!drag.on) {
    if (Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 12) return;
    const r = drag.el.getBoundingClientRect(); drag.on = true; drag.dx = drag.x - r.left; drag.dy = drag.y - r.top;
    drag.g = drag.el.cloneNode(true); drag.g.classList.add('ghost-card'); drag.g.style.width = r.width + 'px'; drag.g.style.height = r.height + 'px';
    document.body.appendChild(drag.g); drag.el.classList.add('lifting');
  }
  drag.g.style.transform = `translate(${ev.clientX - drag.dx}px,${ev.clientY - drag.dy}px)`;
  const s = slotAt(ev.clientX, ev.clientY);
  document.querySelectorAll('.over').forEach(e => { if (e !== s) e.classList.remove('over'); });
  if (s && s.dataset.k === drag.k && !drag.from) s.classList.add('over');
});
window.addEventListener('pointerup', ev => {
  if (!drag || ev.pointerId !== drag.pid) return;
  if (!drag.on) { drag = null; return; }
  const s = slotAt(ev.clientX, ev.clientY), d = drag, c = V.cur; endDrag(); swallow = true; setTimeout(() => { swallow = false; }, 0);
  if (c && !c.won && !c.over) {
    const k = s ? s.dataset.k : null;
    if (!d.from && k === d.k && !(c.lock && k === 'c')) { c.sel[k] = d.w; c.msg = ''; c.bad = null; sfx('place'); }      // 手札から自分の枠へ
    else if (d.from && k !== d.from && !(c.lock && d.from === 'c')) { c.sel[d.from] = null; c.msg = ''; c.bad = null; sfx('lift'); }                   // 枠の外へ出したら手札に戻る
  }
  render();
});
window.addEventListener('pointercancel', ev => { if (drag && ev.pointerId === drag.pid) { endDrag(); render(); } });
window.addEventListener('resize', fit);
render();
