// A Hanukkah quiz: twenty questions. The right answers light the eight candles,
// and all twenty light the whole menorah.
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  // the first answer in each list is the right one; they are shuffled on screen
  const QUESTIONS = [
    { q: 'באיזה תאריך עברי מתחיל חג החנוכה?', a: ['כ״ה בכסלו', 'י״ד באדר', 'ט״ו בשבט', 'י׳ בתשרי'], fact: 'החג נמשך שמונה ימים, מכ״ה בכסלו.' },
    { q: 'מי היה הכהן שפתח במרד נגד היוונים?', a: ['מתתיהו', 'בר כוכבא', 'גדעון', 'עזרא'], fact: 'מתתיהו ובניו, ובהם יהודה המכבי, הובילו את המרד.' },
    { q: 'נגד איזה מלך מרדו המכבים?', a: ['אנטיוכוס', 'פרעה', 'אחשוורוש', 'נבוכדנצר'], fact: 'אנטיוכוס הרביעי גזר גזרות על היהודים.' },
    { q: 'לפי המסורת, לכמה זמן היה אמור להספיק פך השמן שנמצא?', a: ['ליום אחד', 'לשלושה ימים', 'לשבוע', 'לחודש'], fact: 'והוא דלק שמונה ימים: זה נס פך השמן.' },
    { q: 'איך קוראים לנר שמדליקים בעזרתו את שאר הנרות?', a: ['שמש', 'ראש', 'מכבי', 'נר תמיד'], fact: 'לחנוכייה יש שמונה קנים ועוד שמש.' },
    { q: 'כמה נרות מדליקים בסך הכול בכל ימי החג, כולל השמש?', a: ['44', '36', '64', '8'], fact: '36 נרות חנוכה ועוד 8 פעמים שמש.' },
    { q: 'מה מסמלת האות פ׳ על הסביבון בארץ ישראל?', a: ['פה', 'פך', 'פורים', 'פלא'], fact: 'נס גדול היה פה. מחוץ לארץ כתוב ש׳, כלומר ״שם״.' },
    { q: 'למה נוהגים לאכול סופגניות ולביבות?', a: ['כי הן מטוגנות בשמן, זכר לנס', 'כי הן מתוקות כמו הניצחון', 'כי אין בהן קמח', 'כי כך אכלו במדבר'], fact: 'המאכלים המטוגנים מזכירים את נס פך השמן.' },
    { q: 'איך נקראת המשפחה של מתתיהו ובניו?', a: ['בית חשמונאי', 'בית דוד', 'בית הלל', 'בית שאול'], fact: 'החשמונאים הנהיגו את המרד, ואחר כך גם שלטו ביהודה.' },
    { q: 'מאיזה יישוב יצא המרד?', a: ['מודיעין', 'יריחו', 'חברון', 'צפת'], fact: 'מתתיהו פתח במרד ביישוב מודיעין.' },
    { q: 'באיזו עיר עמד בית המקדש?', a: ['ירושלים', 'טבריה', 'באר שבע', 'שכם'], fact: 'המכבים שבו לירושלים ולבית המקדש.' },
    { q: 'מה עשו המכבים כשחזרו לבית המקדש?', a: ['טיהרו אותו וחנכו את המזבח', 'בנו אותו מעץ', 'העבירו אותו לעיר אחרת', 'סגרו אותו לשנה'], fact: 'מכאן שם החג: חנוכת המזבח.' },
    { q: 'אילו אותיות כתובות על הסביבון בארץ ישראל?', a: ['נ, ג, ה, פ', 'נ, ג, ה, ש', 'א, ב, ג, ד', 'ח, נ, כ, ה'], fact: 'ראשי תיבות של ״נס גדול היה פה״.' },
    { q: 'מה מסמלת האות ג׳ על הסביבון?', a: ['גדול', 'גיבור', 'גאולה', 'גשם'], fact: 'נ׳ היא נס, וג׳ היא גדול.' },
    { q: 'איזו מילה מסמלת האות ה׳ על הסביבון?', a: ['היה', 'הלל', 'הנה', 'הוד'], fact: 'נס גדול היה פה.' },
    { q: 'איזה שיר נהוג לשיר אחרי הדלקת הנרות?', a: ['מעוז צור', 'חד גדיא', 'שושנת יעקב', 'אדון הסליחות'], fact: '״מעוז צור ישועתי״ מזכיר ישועות רבות, ובהן נס חנוכה.' },
    { q: 'לפי בית הלל, שכך אנחנו נוהגים, כמה נרות חנוכה מדליקים בלילה הראשון?', a: ['נר אחד, ובכל לילה מוסיפים', 'שמונה, ובכל לילה פוחתים', 'ארבעה בכל לילה', 'שניים, ובכל לילה מכפילים'], fact: 'בית שמאי אמרו להתחיל בשמונה ולפחות. אנחנו נוהגים כבית הלל.' },
    { q: 'כמה ברכות מברכים בהדלקת הנר בלילה הראשון?', a: ['שלוש', 'אחת', 'שתיים', 'שבע'], fact: '״להדליק נר״, ״שעשה ניסים״ ו״שהחיינו״.' },
    { q: 'איזה קטע מוסיפים בחנוכה בתפילה ובברכת המזון?', a: ['על הניסים', 'יעלה ויבוא', 'נשמת כל חי', 'תפילת הדרך'], fact: '״על הניסים״ מספר את סיפור הנס והניצחון.' },
    { q: 'למה נוהגים להניח את החנוכייה בחלון או בפתח?', a: ['כדי לפרסם את הנס', 'כדי לחמם את הבית', 'כדי להאיר את הרחוב לנהגים', 'כדי שהנרות יכבו מהר'], fact: 'המצווה היא לפרסם את הנס, שאחרים יראו את האור.' }
  ];

  /* ---------- the menorah: eight candles and the shamash ---------- */
  const spots = [40, 90, 140, 190, 310, 360, 410, 460];
  const candle = (x, y, id) => `<g class="candle" id="${id}"><rect x="${x - 9}" y="${y - 54}" width="18" height="54" rx="5"/><path class="wick" d="M${x} ${y - 54}v-9"/>` +
    `<g class="flame"><path class="outer" d="M${x} ${y - 104}c20 24 16 42 0 42s-20-18 0-42z"/><path class="inner" d="M${x} ${y - 85}c9 12 7 21 0 21s-9-9 0-21z"/></g></g>`;
  $('menorah').innerHTML = '<svg viewBox="0 0 500 270">' +
    '<g class="gold">' + [210, 160, 110, 60].map((r) => `<path class="arm" d="M${250 - r} 140 C${250 - r} ${140 + r * 0.52} ${250 + r} ${140 + r * 0.52} ${250 + r} 140"/>`).join('') +
    '<path class="stem" d="M250 118 V250"/><path class="foot" d="M180 258 Q250 224 320 258 Z"/>' +
    spots.map((x) => `<rect class="cup" x="${x - 15}" y="134" width="30" height="13" rx="5"/>`).join('') + '<rect class="cup" x="235" y="107" width="30" height="13" rx="5"/></g>' +
    // candles are added from right to left, as on Hanukkah
    spots.slice().reverse().map((x, i) => candle(x, 134, 'c' + i)).join('') + candle(250, 107, 'shamash') + '</svg>';
  $('shamash').classList.add('lit');

  let at = 0, right = 0, mistakes = [];
  const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const show = (id) => { for (const s of ['start', 'quiz', 'end']) $(s).hidden = s !== id; };

  function ask() {
    const item = QUESTIONS[at];
    $('count').textContent = `שאלה ${at + 1} מתוך ${QUESTIONS.length}`;
    $('fill').style.width = (at / QUESTIONS.length) * 100 + '%';
    $('question').textContent = item.q;
    $('fact').textContent = '';
    $('next').hidden = true;
    $('answers').replaceChildren(...shuffle(item.a).map((text, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'answer a' + i;
      b.textContent = text;
      b.addEventListener('click', () => answer(b, text));
      return b;
    }));
    const card = $('quiz');
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
  }

  function answer(button, text) {
    const item = QUESTIONS[at], good = text === item.a[0];
    for (const b of $('answers').children) {
      b.disabled = true;
      if (b.textContent === item.a[0]) b.classList.add('good');
    }
    if (good) {
      right++;
      for (let i = 0; i < Math.floor((right * 8) / QUESTIONS.length); i++) $('c' + i).classList.add('lit');
    }
    else { button.classList.add('bad'); mistakes.push(item); }
    $('fact').textContent = (good ? 'נכון! ' : 'לא הפעם. ') + item.fact;
    $('fill').style.width = ((at + 1) / QUESTIONS.length) * 100 + '%';
    $('next').textContent = at === QUESTIONS.length - 1 ? 'לתוצאות' : 'לשאלה הבאה';
    $('next').hidden = false;
    $('next').focus({ preventScroll: true });
  }

  function finish() {
    show('end');
    $('verdict').textContent = right === QUESTIONS.length ? 'מושלם! כל החנוכייה דולקת 🎉' : right >= 13 ? 'כל הכבוד! 👏' : 'יפה שניסיתם! אפשר שוב 🙂';
    $('score').textContent = `עניתם נכון על ${right} מתוך ${QUESTIONS.length}`;
    $('review').replaceChildren(...mistakes.map((m) => {
      const li = document.createElement('li');
      li.textContent = `${m.q} התשובה: ${m.a[0]}`;
      return li;
    }));
    if (right >= 13) rain();
  }

  function rain() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 36; i++) {
      const d = document.createElement('span');
      d.className = 'drop';
      d.textContent = ['🍩', '🕯️', '✨', '💛'][i % 4];
      d.style.left = Math.random() * 100 + 'vw';
      d.style.animationDelay = Math.random() * 1.2 + 's';
      d.style.fontSize = 20 + Math.random() * 22 + 'px';
      document.body.append(d);
      setTimeout(() => d.remove(), 5200);
    }
  }

  function begin() {
    at = 0; right = 0; mistakes = [];
    for (let i = 0; i < 8; i++) $('c' + i).classList.remove('lit');
    show('quiz');
    ask();
  }
  $('go').addEventListener('click', begin);
  $('again').addEventListener('click', begin);
  $('next').addEventListener('click', () => { at++; if (at === QUESTIONS.length) finish(); else ask(); });

  for (let i = 0; i < 60; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = Math.random() * 3 + 's';
    $('sky').append(s);
  }
})();
