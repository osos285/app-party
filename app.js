/**
 * Lamma Party App - Unified Modular Game Engine (10 Games)
 * Supports up to 30 Solo Players + Team Mode
 * Includes Intro "How to Play" screen per game, Pre-game Turn Handoff screen,
 * Role Contrast / Improv prompts, Secret Gesture custom timer & 3 attempts,
 * Taboo Card where 1 describer explains without forbidden words while others guess
 * (with wrong-guess elimination per card), Non-repeating session cards (up to 50 max per round),
 * timer end sound alert, step-by-step navigation back stack, and automatic final results.
 */

const MAX_CARDS_PER_ROUND = 50;

const GAME_CATALOG = [
  {
    id: 'cat_01',
    file: 'data/cat_01.json',
    title: 'الإيفيه من فيلم إيه؟',
    icon: '🎬',
    engine: 'pass_the_turn',
    themeColor: '#f59e0b',
    rulesTitle: 'طريقة لعب: الإيفيه من فيلم إيه؟',
    rulesSteps: [
      'تختار اللعبة لاعباً عشوائياً ليبدأ الجولة ويمسك الهاتف.',
      'يقرأ اللاعب الإفيه الظاهر على الشاشة بصوت عالٍ لباقي اللاعبين.',
      'أول لاعب يخمن اسم الفيلم أو المسلسل بشكل صحيح يضغط القارئ على اسمه.',
      'يحصل الفائز على (+1 نقطة) وينتقل إليه الهاتف ليقرأ الإفيه التالي!'
    ]
  },
  {
    id: 'cat_02',
    file: 'data/cat_02.json',
    title: 'شخصية من فيلم أو مسلسل',
    icon: '🎭',
    engine: 'pass_the_turn',
    themeColor: '#ec4899',
    rulesTitle: 'طريقة لعب: شخصية من فيلم أو مسلسل',
    rulesSteps: [
      'يبدأ لاعب تختاره اللعبة عشوائياً لقراءة وصف أو تلميح الشخصية.',
      'يتنافس باقي اللاعبين على معرفة اسم الشخصية والعمل الفني.',
      'يختار القارئ اسم اللاعب الذي أجاب إجابة صحيحة من القائمة.',
      'تُضاف (+1 نقطة) للفائز وينتقل إليه الدور لقراءة الكارت التالي.'
    ]
  },
  {
    id: 'cat_03',
    file: 'data/cat_03.json',
    title: '  كمل  الحكمهّ/المثل / المقوله ',
    icon: '🎵',
    engine: 'pass_the_turn',
    themeColor: '#8b5cf6',
    rulesTitle: 'طريقة لعب: كمّل المثل أو المقولة',
    rulesSteps: [
      'تختار اللعبة لاعباً عشوائياً ليقرأ بداية الجملة أو مقطع الأغنية.',
      'من يكمل الجملة أو الأغنية بشكل صحيح أولاً يفوز بالجولة.',
      'يضغط القارئ على اسم اللاعب الفائز لإعطائه (+1 نقطة) وتمرير الدور له.'
    ]
  },
  {
    id: 'cat_04',
    file: 'data/cat_04.json',
    title: 'معلومات عامة',
    icon: '🧠',
    engine: 'pass_the_turn',
    themeColor: '#06b6d4',
    rulesTitle: 'طريقة لعب: معلومات عامة',
    rulesSteps: [
      'يبدأ لاعب عشوائي بقراءة سؤال المعلومات العامة بصوت واضح.',
      'أسرع لاعب يجيب إجابة صحيحة يختاره القارئ من القائمة.',
      'يحصل الفائز على (+1 نقطة) ويصبح هو مقدم السؤال التالي.'
    ]
  },
  {
    id: 'cat_05',
    file: 'data/cat_05.json',
    title: 'مخرج الفيلم أو المسلسل',
    icon: '🎥',
    engine: 'pass_the_turn',
    themeColor: '#10b981',
    rulesTitle: 'طريقة لعب: مخرج الفيلم أو المسلسل',
    rulesSteps: [
      'يقرأ اللاعب المختار عشوائياً اسم الفيلم أو المسلسل الظاهر أمامه.',
      'اللاعب الذي يعرف اسم المخرج أولاً يحصل على نقطة الجولة.',
      'اضغط على اسم الفائز لإضافة (+1 نقطة) ونقل الدور إليه.'
    ]
  },
  {
    id: 'cat_06',
    file: 'data/cat_06.json',
    title: 'بدون كلام',
    icon: '🤐',
    engine: 'pass_the_turn',
    themeColor: '#f97316',
    rulesTitle: 'طريقة لعب: بدون كلام',
    rulesSteps: [
      'يمسك اللاعب الذي عليه الدور الهاتف ويشاهد الفيلم أو الشخصية أو الكلمة سراً.',
      'يقوم بتمثيل المطلوب بالإشارة والحركة فقط دون نطق أي كلمة أو صوت.',
      'عندما يخمن أحد اللاعبين الإجابة، يضغط الممثّل على اسمه لمنحه (+1 نقطة) وتمرير الدور إليه.'
    ]
  },
  {
    id: 'cat_07',
    file: 'data/cat_07.json',
    title: 'الظروف حكمت',
    icon: '🔀',
    engine: 'pass_the_turn',
    themeColor: '#a855f7',
    rulesTitle: 'طريقة لعب: الظروف حكمت',
    rulesSteps: [
      'يأخذ اللاعب الدور ويقرأ الشخصية الأصلية والوظيفة الغريبة اللي فرضتها الظروف.',
      'يمثّل اللاعب التناقض ده بالصوت والأداء والارتجال قدام باقي القعدة.',
      'أحلى إفيه أو أسرع تكملة مضحكة تكسب (+1 نقطة) وينتقل الدور لصاحبها.'
    ]
  },
  {
    id: 'cat_08',
    file: 'data/cat_08.json',
    title: 'الحركة السرية',
    icon: '🕵️',
    engine: 'secret_gesture',
    themeColor: '#ef4444',
    rulesTitle: 'طريقة لعب: الحركة السرية',
    rulesSteps: [
      'تختار اللعبة لاعباً واحداً عشوائياً ليخرج مؤقتاً ولا يرى الشاشة.',
      'تظهر الحركة السرية لباقي اللاعبين، ويجب عليهم فعلها باستمرار أثناء تبادل الأسئلة.',
      'يحدد اللاعبون مدة المؤقت (1، 2، 3، أو 5 دقائق) ثم يعود اللاعب الخارج للمراقبة والاستنتاج.',
      'للاعب الخارج 3 محاولات فقط لتخمين الحركة: إن عرفها يكسب (+1 نقطة)، وإن فشل في الثلاث يُخصم منه (-1 نقطة).'
    ]
  },
  {
    id: 'cat_09',
    file: 'data/cat_09.json',
    title: 'وصف الكلمة بدون الممنوع',
    icon: '🚫',
    engine: 'taboo_describe',
    themeColor: '#e11d48',
    rulesTitle: 'طريقة لعب: وصف الكلمة بدون الممنوع',
    rulesSteps: [
      'يأخذ لاعب واحد الدور ليكون الواصف، وتظهر الكلمة ومعها 3 كلمات ممنوع نطقها أثناء الشرح.',
      'باقي اللاعبين يحاولون تخمين الكلمة بسرعة بناءً على شرح الواصف.',
      'إذا قال أحد اللاعبين تخميناً خاطئاً، يتم اختيار اسمه ليخرج من التخمين في الكارت الحالي.',
      'أول من يخمن الكلمة صح يضغط الواصف على اسمه فيأخذ (+1 نقطة) ويتحول الدور إليه.'
    ]
  },
  {
    id: 'cat_10',
    file: 'data/cat_10.json',
    title: 'سلّم أو اغمز',
    icon: '😉',
    engine: 'pass_the_turn',
    themeColor: '#14b8a6',
    rulesTitle: 'طريقة لعب: سلّم أو اغمز',
    rulesSteps: [
      'تختار اللعبة لاعباً عشوائياً ليمسك الهاتف ويقرأ الصفة سراً (مثل: أكتر حد ذكي، أكتر حد بياكل...).',
      'يقوم اللاعب بتنفيذ الحركة على الشخص المقصود في القعدة: يسلّم عليه لو قريب أو يغمز له لو بعيد.',
      'بعد التنفيذ، يختار اسمه من القائمة ليحصل على (+1 نقطة) وينتقل إليه الدور ليرى الصفة التالية.'
    ]
  }
];

// Fallback sample cards in case a JSON file is empty or missing items during testing
const FALLBACK_CARDS = {
  cat_01: [
    { main_prompt: '«أنا مش قصير أوزعة.. أنا طويل وأهبل!»', answer: 'فيلم الناظر' },
    { main_prompt: '«اللي خايف يروّح.. إحنا داخلين على أيام سودة»', answer: 'إبراهيم الأبيض' }
  ],
  cat_02: [
    { main_prompt: 'شخصية «اللمبي» الشهيرة قدمها الفنان محمد سعد لأول مرة في فيلم إيه؟', answer: 'الناظر (2000)' },
    { main_prompt: 'شخصية «حزلقوم» ظهرت لأول مرة في فيلم إيه؟', answer: 'لا تراجع ولا استسلام' }
  ],
  cat_03: [
    { main_prompt: 'كمّل الأغنية: «على رمش عيونها...»', answer: 'اللي سحروني.. قلبي داب' },
    { main_prompt: 'كمّل المثل: «اللي اختشوا...»', answer: 'ماتوا' }
  ],
  cat_04: [
    { main_prompt: 'ما هو أكبر كوكب في المجموعة الشمسية؟', answer: 'المشتري' },
    { main_prompt: 'كم عدد قارات العالم؟', answer: '7 قارات' }
  ],
  cat_05: [
    { main_prompt: 'من أخرج فيلم «عسل أسود»؟', answer: 'خالد مرعي' },
    { main_prompt: 'من أخرج فيلم «الفيل الأزرق»؟', answer: 'مروان حامد' }
  ],
  cat_06: [
    { main_prompt: 'شخص يحاول إمساك بالون طائر في الهواء', answer: 'تمثيل صامت' },
    { main_prompt: 'أكل طعام حار جداً بدون مياه', answer: 'تمثيل صامت' }
  ],
  cat_07: [
    {
      main_prompt: 'مغني أفراح والظروف خلته يشتغل غطاس مجاري — احكي عن شغلك كإنك بتغني موال في فرح',
      answer: 'يا ليل يا غطاس.. والبالوعة بتنادينا!'
    },
    {
      main_prompt: 'مقدم برنامج في «شركة المراويني المحدودة» والظروف خلته يشتغل بياع بطاطا على عربية',
      answer: 'تحقيق عاجل: البطاطا سخنة ومشوية على أعلى معايير المراويني!'
    },
    {
      main_prompt: 'نباتشي فرح في حفل زفاف «بوجي وطمطم» والظروف خلته يشتغل حلاق رجالي في نص الفرح',
      answer: 'أحلى تنعيم دقن على أنغام زفة بوجي وطمطم!'
    },
    {
      main_prompt: 'معلق ماتشات كورة والظروف خلته يشتغل كوافير حريمي',
      answer: 'استشوار خطير في الزاوية التسعين.. وجووووول في السشوار!'
    },
    {
      main_prompt: 'مذيع نشرة أخبار والظروف خلته يشتغل منادي سيارات في شارع مزدحم',
      answer: 'عاجل من قلب الشارع: ارجع سنة لورا.. هات الشمال شوية!'
    },
    {
      main_prompt: 'شيف مطعم 5 نجوم والظروف خلته يشتغل سائق توكتوك',
      answer: 'تتبيلة ملفوفة في ربع ساعة.. والطريق متبل بالزحمة!'
    }
  ],
  cat_08: [
    { main_prompt: 'لمس الأنف بطرف الإصبع أثناء الكلام', answer: 'لمس الأنف' },
    { main_prompt: 'تعديل الياقة أو الأكمام كل شوية', answer: 'تعديل الملابس' },
    { main_prompt: 'الرمش بالعينين بسرعة قبل كل سؤال أو إجابة', answer: 'الرمش السريع' }
  ],
  cat_09: [
    {
      main_prompt: 'حصان',
      forbidden_words: ['سباق', 'فارس', 'صهيل'],
      required_count: 1
    },
    {
      main_prompt: 'بحر',
      forbidden_words: ['رملة', 'شماسي', 'مياه زرقاء'],
      required_count: 1
    },
    {
      main_prompt: 'سينما',
      forbidden_words: ['فيلم', 'فشار', 'شاشة'],
      required_count: 1
    },
    {
      main_prompt: 'قهوة',
      forbidden_words: ['فنجان', 'بن', 'كافيين'],
      required_count: 1
    }
  ],
  cat_10: [
    { main_prompt: 'سلّم أو اغمز على: أكتر حد بياكل في القعدة 🍔' },
    { main_prompt: 'سلّم أو اغمز على: أكتر حد قاعد على التليفون 📱' },
    { main_prompt: 'سلّم أو اغمز على: أكتر حد ذكي في القعدة 🧠' },
    { main_prompt: 'سلّم أو اغمز على: أكتر حد دمه خفيف 😂' }
  ]
};

// Global Application State
const state = {
  mode: 'solo', // 'solo' | 'teams'
  players: [
    { id: 'p1', name: 'لاعب 1', score: 0, right: 0, wrong: 0 },
    { id: 'p2', name: 'لاعب 2', score: 0, right: 0, wrong: 0 }
  ],
  teams: [
    { id: 't1', name: 'الفريق الأزرق', score: 0, members: [] },
    { id: 't2', name: 'الفريق الأحمر', score: 0, members: [] }
  ],
  activeGame: null,
  cards: [],
  cardIndex: 0,
  currentTurnPlayerIndex: 0,
  showAnswer: false,
  // Secret gesture state
  outsiderPlayerIndex: 0,
  gestureRevealed: false,
  gestureAttemptsLeft: 3,
  gestureDurationSec: 120,
  gestureTimerLeft: 120,
  gestureTimerRunning: false,
  gestureInterval: null,
  // Taboo describe state (single describer + guessers with wrong-guess elimination)
  tabooFlipped: false,
  tabooEliminatedIndices: [],
  // Notice banner for round alerts
  statusNotice: ''
};

// Inject Dedicated Scoped Styles for the 10 Game Engines & Intro Modals
function injectAppStyles() {
  if (document.getElementById('party-app-engine-styles')) return;
  const style = document.createElement('style');
  style.id = 'party-app-engine-styles';
  style.textContent = `
    :root {
      --bg-dark: #0f172a;
      --bg-card: #1e293b;
      --bg-elevated: #334155;
      --text-main: #f8fafc;
      --text-muted: #94a3b8;
      --accent: #f59e0b;
      --success: #22c55e;
      --danger: #ef4444;
      --radius: 18px;
    }
    * { box-sizing: border-box; font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif; }
    body {
      margin: 0;
      background: var(--bg-dark);
      color: var(--text-main);
      direction: rtl;
      min-height: 100vh;
    }
    #app, .app-shell {
      max-width: 680px;
      margin: 0 auto;
      padding: 16px;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .pa-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: var(--bg-card);
      padding: 12px 16px;
      border-radius: var(--radius);
      border: 1px solid rgba(255,255,255,0.08);
    }
    .pa-title { font-size: 1.2rem; font-weight: 800; margin: 0; }
    .pa-btn {
      border: none;
      border-radius: 12px;
      padding: 10px 16px;
      font-size: 0.95rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.12s ease, opacity 0.15s ease;
      background: var(--bg-elevated);
      color: var(--text-main);
    }
    .pa-btn:active { transform: scale(0.97); }
    .pa-btn-primary { background: var(--accent); color: #0f172a; }
    .pa-btn-success { background: var(--success); color: #052e16; }
    .pa-btn-danger { background: var(--danger); color: #fff; }
    .pa-btn-sm { padding: 6px 12px; font-size: 0.85rem; }
    .pa-card {
      background: var(--bg-card);
      border-radius: var(--radius);
      padding: 20px;
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: 0 10px 25px rgba(0,0,0,0.25);
    }
    .pa-mode-switch {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      background: var(--bg-dark);
      padding: 6px;
      border-radius: 14px;
    }
    .pa-mode-switch button.active {
      background: var(--accent);
      color: #0f172a;
    }
    .pa-player-row {
      display: flex;
      gap: 8px;
      margin-bottom: 8px;
      align-items: center;
    }
    .pa-input {
      flex: 1;
      background: var(--bg-dark);
      border: 1px solid rgba(255,255,255,0.15);
      color: var(--text-main);
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 0.95rem;
    }
    .pa-games-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }
    .pa-game-tile {
      background: var(--bg-card);
      border: 2px solid rgba(255,255,255,0.08);
      border-radius: var(--radius);
      padding: 16px 12px;
      text-align: center;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      transition: transform 0.15s ease, border-color 0.2s ease;
    }
    .pa-game-tile:hover { transform: translateY(-2px); }
    .pa-game-icon { font-size: 2rem; }
    .pa-game-name { font-weight: 800; font-size: 0.95rem; line-height: 1.3; }
    .pa-badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
      background: rgba(255,255,255,0.1);
    }
    .pa-rules-list {
      padding-right: 20px;
      line-height: 1.7;
      color: #e2e8f0;
    }
    .pa-rules-list li { margin-bottom: 8px; }
    .pa-turn-banner {
      background: linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.05));
      border: 1px solid rgba(245,158,11,0.4);
      padding: 12px 16px;
      border-radius: 14px;
      text-align: center;
    }
    .pa-prompt-box {
      font-size: 1.55rem;
      font-weight: 800;
      text-align: center;
      line-height: 1.75;
      padding: 36px 22px;
      min-height: 210px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: var(--bg-dark);
      border-radius: 18px;
      margin: 14px 0;
      border: 1px dashed rgba(255,255,255,0.18);
    }
    .pa-answer-box {
      margin-top: 12px;
      padding: 24px 18px;
      min-height: 125px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      background: rgba(34, 197, 94, 0.14);
      border: 2px solid #22c55e;
      border-radius: 16px;
      font-size: 1.45rem;
      font-weight: 900;
      line-height: 1.65;
      color: #86efac;
    }
    .pa-notice-box {
      background: rgba(245, 158, 11, 0.14);
      border: 1px solid rgba(245, 158, 11, 0.45);
      color: #fde68a;
      padding: 10px 14px;
      border-radius: 12px;
      margin-bottom: 12px;
      font-size: 0.92rem;
      font-weight: 700;
      text-align: center;
    }
    .pa-winners-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 8px;
      margin-top: 10px;
    }
    .pa-winner-btn {
      background: var(--bg-elevated);
      color: var(--text-main);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 12px;
      padding: 10px 8px;
      font-weight: 700;
      cursor: pointer;
      text-align: center;
    }
    .pa-winner-btn:hover:not(:disabled) { background: var(--success); color: #052e16; }
    .pa-flip-card {
      background: linear-gradient(145deg, #1e293b, #0f172a);
      border: 2px solid #e11d48;
      border-radius: 20px;
      padding: 24px;
      text-align: center;
      cursor: pointer;
      margin: 12px 0;
    }
    .pa-forbidden-list {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      margin: 14px 0;
    }
    .pa-forbidden-pill {
      background: rgba(239, 68, 68, 0.2);
      border: 1px solid #ef4444;
      color: #fca5a5;
      padding: 6px 14px;
      border-radius: 999px;
      font-weight: 800;
    }
    .pa-scoreboard-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 12px;
      border-bottom: 1px solid rgba(255,255,255,0.07);
    }
    .pa-scoreboard-item:last-child { border-bottom: none; }
  `;
  document.head.appendChild(style);
}

// Get or Create Root Mount Container
function getRoot() {
  const root = document.getElementById('app') || document.querySelector('.app-shell') || document.body;
  if (root === document.body) {
    const wrapper = document.createElement('div');
    wrapper.id = 'app';
    document.body.innerHTML = '';
    document.body.appendChild(wrapper);
    return wrapper;
  }
  return root;
}

// Shuffle Array Utility
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Load JSON Data for a Selected Game
async function loadGameCards(gameMeta) {
  try {
    const res = await fetch(`${gameMeta.file}?t=${Date.now()}`);
    if (!res.ok) throw new Error('HTTP error');
    const data = await res.json();
    const list = Array.isArray(data) ? data : (data.cards || []);
    if (list.length > 0) return shuffle(list);
  } catch (e) {
    console.warn(`Using fallback cards for ${gameMeta.id}:`, e);
  }
  return shuffle(FALLBACK_CARDS[gameMeta.id] || []);
}

// Stop Active Timers
function cleanupActiveSensors() {
  if (state.gestureInterval) {
    clearInterval(state.gestureInterval);
    state.gestureInterval = null;
  }
}

// ==========================================
// TIMER AUDIO FILE ALERT & STEP-BY-STEP NAVIGATION
// ==========================================
let timerAudio = null;

function unlockTimerAudio() {
  try {
    if (!timerAudio) {
      timerAudio = new Audio('alarm.mp3');
      timerAudio.preload = 'auto';
    }
    timerAudio.currentTime = 0;
    timerAudio.play().then(() => {
      timerAudio.pause();
      timerAudio.currentTime = 0;
    }).catch(() => {});
  } catch (e) {}
}

function playTimerEndSound() {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([250, 120, 250, 120, 400]);
    }
    if (!timerAudio) {
      timerAudio = new Audio('alarm.mp3');
      timerAudio.preload = 'auto';
    }
    timerAudio.currentTime = 0;
    timerAudio.play().catch((err) => {
      console.warn('Audio file play blocked or failed:', err);
    });
  } catch (e) {
    console.warn('Timer sound playback skipped:', e);
  }
}

const navHistory = [];
let isNavigatingBack = false;

function pushScreen(renderFn, args = [], recordHistory = true) {
  if (recordHistory && !isNavigatingBack) {
    const last = navHistory[navHistory.length - 1];
    const serializedArgs = JSON.stringify(args);
    if (!last || last.fn !== renderFn || JSON.stringify(last.args) !== serializedArgs) {
      navHistory.push({ fn: renderFn, args });
    }
  }
  isNavigatingBack = false;
  renderFn(...args);
}

function goBackOneStep() {
  cleanupActiveSensors();
  state.gestureTimerRunning = false;

  if (navHistory.length > 1) {
    navHistory.pop();
    const prev = navHistory[navHistory.length - 1];
    isNavigatingBack = true;
    prev.fn(...prev.args);
  } else {
    navHistory.length = 0;
    pushScreen(renderHome, [], true);
  }
}

window.addEventListener('popstate', () => {
  if (navHistory.length > 1) {
    goBackOneStep();
    history.pushState({ paStep: navHistory.length }, '');
  }
});

// ==========================================
// 1. HOME SCREEN (PLAYERS / TEAMS + 10 GAMES)
// ==========================================
function renderHome() {
  cleanupActiveSensors();
  state.statusNotice = '';
  const root = getRoot();

  const playersHtml = state.mode === 'solo'
    ? `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <strong>اللاعبون (${state.players.length} / 30)</strong>
        <button class="pa-btn pa-btn-primary pa-btn-sm" id="btn-add-player" ${state.players.length >= 30 ? 'disabled' : ''}>+ إضافة لاعب</button>
      </div>
      <div style="max-height:220px; overflow-y:auto; padding-left:4px;">
        ${state.players.map((p, idx) => `
          <div class="pa-player-row">
            <span class="pa-badge">${idx + 1}</span>
            <input class="pa-input player-name-input" data-idx="${idx}" value="${p.name}" placeholder="اسم اللاعب" />
            ${state.players.length > 2 ? `<button class="pa-btn pa-btn-danger pa-btn-sm btn-remove-player" data-idx="${idx}">✕</button>` : ''}
          </div>
        `).join('')}
      </div>
    `
    : `
      <div style="margin-bottom:10px;"><strong>أسماء الفريقين المتنافسين</strong></div>
      ${state.teams.map((t, idx) => `
        <div class="pa-player-row">
          <span class="pa-badge">${idx === 0 ? 'فريق 1' : 'فريق 2'}</span>
          <input class="pa-input team-name-input" data-idx="${idx}" value="${t.name}" placeholder="اسم الفريق" />
        </div>
      `).join('')}
    `;

  root.innerHTML = `
    <header class="pa-header">
      <h1 class="pa-title">🎉 لمّة</h1>
      <button class="pa-btn pa-btn-sm" id="btn-open-leaderboard">🏆 النقاط</button>
    </header>

    <section class="pa-card">
      <div class="pa-mode-switch" style="margin-bottom:14px;">
        <button class="pa-btn ${state.mode === 'solo' ? 'active' : ''}" id="btn-mode-solo">👤 لعيبة منفردة (حتى 30)</button>
        <button class="pa-btn ${state.mode === 'teams' ? 'active' : ''}" id="btn-mode-teams">👥 نظام الفرق</button>
      </div>
      ${playersHtml}
    </section>

    <section>
      <h2 style="font-size:1.05rem; margin:0 0 10px;">اختر اللعبة:</h2>
      <div class="pa-games-grid">
        ${GAME_CATALOG.map(g => `
          <div class="pa-game-tile" data-game-id="${g.id}" style="border-color:${g.themeColor}55;">
            <div class="pa-game-icon">${g.icon}</div>
            <div class="pa-game-name">${g.title}</div>
            <span class="pa-badge">شرح + لعب</span>
          </div>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('btn-mode-solo').onclick = () => { state.mode = 'solo'; renderHome(); };
  document.getElementById('btn-mode-teams').onclick = () => { state.mode = 'teams'; renderHome(); };
  document.getElementById('btn-open-leaderboard').onclick = () => pushScreen(renderLeaderboard, [false, false]);

  const addBtn = document.getElementById('btn-add-player');
  if (addBtn) {
    addBtn.onclick = () => {
      if (state.players.length < 30) {
        const n = state.players.length + 1;
        state.players.push({
          id: `p_${Date.now()}_${n}`,
          name: `لاعب ${n}`,
          score: 0,
          right: 0,
          wrong: 0
        });
        renderHome();
      }
    };
  }

  document.querySelectorAll('.player-name-input').forEach(inp => {
    inp.oninput = (e) => {
      const idx = Number(e.target.dataset.idx);
      state.players[idx].name = e.target.value.trim() || `لاعب ${idx + 1}`;
    };
  });

  document.querySelectorAll('.btn-remove-player').forEach(btn => {
    btn.onclick = (e) => {
      const idx = Number(e.target.dataset.idx);
      state.players.splice(idx, 1);
      renderHome();
    };
  });

  document.querySelectorAll('.team-name-input').forEach(inp => {
    inp.oninput = (e) => {
      const idx = Number(e.target.dataset.idx);
      state.teams[idx].name = e.target.value.trim() || `فريق ${idx + 1}`;
    };
  });

  document.querySelectorAll('.pa-game-tile').forEach(tile => {
    tile.onclick = () => {
      const gameMeta = GAME_CATALOG.find(x => x.id === tile.dataset.gameId);
      if (gameMeta) pushScreen(openGameIntro, [gameMeta]);
    };
  });
}

// ==========================================
// 2. INTRO "HOW TO PLAY" & PRE-GAME TURN HANDOFF
// ==========================================
async function openGameIntro(gameMeta) {
  cleanupActiveSensors();
  state.activeGame = gameMeta;
  state.statusNotice = '';
  const rawCards = await loadGameCards(gameMeta);
  state.cards = rawCards.slice(0, MAX_CARDS_PER_ROUND);
  state.cardIndex = 0;

  const root = getRoot();

  root.innerHTML = `
    <header class="pa-header">
      <button class="pa-btn pa-btn-sm" id="btn-back-home">← رجوع</button>
      <h1 class="pa-title">${gameMeta.icon} ${gameMeta.title}</h1>
      <span></span>
    </header>

    <section class="pa-card" style="border-top: 4px solid ${gameMeta.themeColor};">
      <h2 style="margin-top:0; color:${gameMeta.themeColor};">📖 ${gameMeta.rulesTitle}</h2>
      <ol class="pa-rules-list">
        ${gameMeta.rulesSteps.map(step => `<li>${step}</li>`).join('')}
      </ol>

      <div style="margin-top:8px;">
        <span class="pa-badge">عدد كروت الجولة: ${state.cards.length} كارت (بدون تكرار)</span>
      </div>

      <button class="pa-btn pa-btn-primary" id="btn-start-engine" style="width:100%; padding:14px; font-size:1.05rem; margin-top:14px;">
        🚀 فهمت، تحديد اللاعب الأول
      </button>
    </section>
  `;

  document.getElementById('btn-back-home').onclick = () => goBackOneStep();
  document.getElementById('btn-start-engine').onclick = () => {
    launchGameEngine(gameMeta);
  };
}

function renderTurnHandoffScreen() {
  cleanupActiveSensors();
  if (state.cardIndex >= state.cards.length) {
    pushScreen(renderLeaderboard, [false, true]);
    return;
  }

  const root = getRoot();
  const game = state.activeGame;
  const roster = state.mode === 'solo' ? state.players : state.teams;
  const isGesture = game.engine === 'secret_gesture';
  const activeIdx = (isGesture ? state.outsiderPlayerIndex : state.currentTurnPlayerIndex) % roster.length;
  const targetPlayer = roster[activeIdx];

  const roleLabel = isGesture
    ? 'اللاعب الخارج في الجولة الأولى هو:'
    : game.engine === 'taboo_describe'
      ? 'الواصف اللي هيبدأ الدور هو:'
      : 'اللاعب اللي هيبدأ الدور هو:';

  const readyButtonText = isGesture
    ? `🚪 ${targetPlayer.name} يخرج بعيداً — جهّز الجولة`
    : `📱 أنا ${targetPlayer.name}، أظهر الكارت الأول`;

  root.innerHTML = `
    <header class="pa-header">
      <button class="pa-btn pa-btn-sm" id="btn-handoff-back">← رجوع</button>
      <h1 class="pa-title">${game.icon} ${game.title}</h1>
      <span></span>
    </header>

    <section class="pa-card" style="text-align:center; padding:28px 20px;">
      <span class="pa-badge" style="margin-bottom:14px;">تحضير قبل بداية اللعب</span>

      <div style="font-size:0.95rem; color:var(--text-muted); margin-top:8px;">${roleLabel}</div>
      <div style="font-size:2rem; font-weight:900; color:var(--accent); margin:12px 0 8px;">
        ${isGesture ? '🚪' : '🎤'} ${targetPlayer.name}
      </div>

      <p style="font-size:0.95rem; color:#cbd5e1; line-height:1.7; max-width:440px; margin:12px auto 22px;">
        ${isGesture
          ? 'خلي الكل يشوف مين اللاعب الخارج الأول، وبعدين اطلبوا منه يبعد قبل إظهار الحركة السرية.'
          : 'سلّم الموبايل لـ ' + targetPlayer.name + ' دلوقتي، الكارت لسه مخفي عشان محدش يشوفه قبل ما يمسك الجهاز.'}
      </p>

      <div style="display:flex; flex-direction:column; gap:10px;">
        <button class="pa-btn pa-btn-primary" id="btn-handoff-ready" style="width:100%; padding:14px; font-size:1.05rem;">
          ${readyButtonText}
        </button>
        <button class="pa-btn pa-btn-sm" id="btn-handoff-reroll" style="width:100%; padding:10px;">
          🎲 اختيار لاعب آخر عشوائياً
        </button>
      </div>
    </section>
  `;

  document.getElementById('btn-handoff-back').onclick = () => goBackOneStep();

  document.getElementById('btn-handoff-reroll').onclick = () => {
    if (roster.length <= 1) return;
    let nextIdx = Math.floor(Math.random() * roster.length);
    if (nextIdx === activeIdx) {
      nextIdx = (activeIdx + 1) % roster.length;
    }
    if (isGesture) {
      state.outsiderPlayerIndex = nextIdx;
    } else {
      state.currentTurnPlayerIndex = nextIdx;
    }
    renderTurnHandoffScreen();
  };

  document.getElementById('btn-handoff-ready').onclick = () => {
    state.statusNotice = '';
    if (game.engine === 'pass_the_turn') {
      state.showAnswer = false;
      pushScreen(renderPassTheTurnEngine, [], true);
    } else if (game.engine === 'secret_gesture') {
      state.gestureRevealed = false;
      state.gestureAttemptsLeft = 3;
      state.gestureTimerLeft = state.gestureDurationSec;
      state.gestureTimerRunning = false;
      pushScreen(renderSecretGestureEngine, [], true);
    } else if (game.engine === 'taboo_describe') {
      state.tabooFlipped = false;
      state.tabooEliminatedIndices = [];
      pushScreen(renderTabooDescribeEngine, [], true);
    }
  };
}

// Route to Specific Game Engine via Turn Handoff
function launchGameEngine(gameMeta) {
  if (state.cardIndex >= state.cards.length) {
    pushScreen(renderLeaderboard, [false, true]);
    return;
  }

  const roster = state.mode === 'solo' ? state.players : state.teams;
  const randomIdx = Math.floor(Math.random() * roster.length);

  if (gameMeta.engine === 'secret_gesture') {
    state.outsiderPlayerIndex = randomIdx;
  } else {
    state.currentTurnPlayerIndex = randomIdx;
  }

  pushScreen(renderTurnHandoffScreen, [], true);
}

function advanceNonRepeatingCard(nextStepFn) {
  state.cardIndex++;
  if (state.cardIndex >= state.cards.length) {
    pushScreen(renderLeaderboard, [false, true]);
  } else {
    nextStepFn();
  }
}

// ==========================================
// ENGINE A: PASS THE TURN (cat_01..07, cat_10)
// ==========================================
function renderPassTheTurnEngine() {
  if (state.cardIndex >= state.cards.length) {
    pushScreen(renderLeaderboard, [false, true]);
    return;
  }

  const root = getRoot();
  const game = state.activeGame;
  const roster = state.mode === 'solo' ? state.players : state.teams;
  const currentHolder = roster[state.currentTurnPlayerIndex % roster.length];
  const card = state.cards[state.cardIndex];

  const isWinkGame = game.id === 'cat_10';
  const isSilentGame = game.id === 'cat_06';
  const isRoleplayGame = game.id === 'cat_07';

  const actionInstruction = isWinkGame
    ? 'اقرأ الصفة سراً، ثم سلّم أو اغمز للشخص المقصود واضغط على اسمه:'
    : isSilentGame
      ? 'مثّل المكتوب بدون كلام، واضغط على اسم اللي يجاوب صح:'
      : isRoleplayGame
        ? 'مثّل التناقض بين الشخصية والوظيفة الجديدة، واضغط على اسم صاحب أحلى إفيه:'
        : 'اقرأ المطلوب بصوت عالٍ، واضغط على اسم اللاعب اللي يجاوب صح:';

  root.innerHTML = `
    <header class="pa-header">
      <button class="pa-btn pa-btn-sm" id="btn-exit-game">← رجوع</button>
      <h1 class="pa-title">${game.icon} ${game.title}</h1>
      <button class="pa-btn pa-btn-sm" id="btn-scores-now">🏆 النقاط</button>
    </header>

    <div class="pa-turn-banner">
      <div style="font-size:0.85rem; color:var(--text-muted);">الدور الآن مع:</div>
      <div style="font-size:1.3rem; font-weight:900; color:var(--accent);">🎤 ${currentHolder.name}</div>
    </div>

    <section class="pa-card">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="pa-badge">كارت ${state.cardIndex + 1} من ${state.cards.length}</span>
        <button class="pa-btn pa-btn-sm" id="btn-skip-card">تخطي الكارت ↻</button>
      </div>

      <div class="pa-prompt-box">${card.main_prompt || card.answer}</div>

      ${card.answer && !isWinkGame ? `
        <div style="text-align:center; margin-bottom:14px;">
          <button class="pa-btn pa-btn-sm" id="btn-toggle-ans" style="padding:10px 18px; font-size:0.95rem;">
            ${state.showAnswer ? (isRoleplayGame ? '🙈 إخفاء إفيه الفكرة' : '🙈 إخفاء الإجابة') : (isRoleplayGame ? '🎭 إظهار إفيه / فكرة للكارت' : '👁️ إظهار الإجابة للمقدم')}
          </button>
          ${state.showAnswer ? `
            <div class="pa-answer-box">
              ${isRoleplayGame ? '🎭' : '✅'} ${card.answer}
            </div>
          ` : ''}
        </div>
      ` : ''}

      <p style="font-size:0.9rem; color:var(--text-muted); margin:12px 0 6px;">${actionInstruction}</p>
      <div class="pa-winners-grid">
        ${roster.map((p, idx) => `
          <button class="pa-winner-btn" data-winner-idx="${idx}">
            ${p.name} <br><small style="opacity:0.75;">(${p.score} نقطة)</small>
          </button>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('btn-exit-game').onclick = () => goBackOneStep();
  document.getElementById('btn-scores-now').onclick = () => pushScreen(renderLeaderboard, [true, false]);
  document.getElementById('btn-skip-card').onclick = () => {
    state.showAnswer = false;
    advanceNonRepeatingCard(renderPassTheTurnEngine);
  };

  const toggleAnsBtn = document.getElementById('btn-toggle-ans');
  if (toggleAnsBtn) {
    toggleAnsBtn.onclick = () => {
      state.showAnswer = !state.showAnswer;
      renderPassTheTurnEngine();
    };
  }

  document.querySelectorAll('.pa-winner-btn').forEach(btn => {
    btn.onclick = () => {
      const winnerIdx = Number(btn.dataset.winnerIdx);
      roster[winnerIdx].score += 1;
      state.currentTurnPlayerIndex = winnerIdx;
      state.showAnswer = false;
      advanceNonRepeatingCard(renderPassTheTurnEngine);
    };
  });
}

// ==========================================
// ENGINE C: SECRET GESTURE (cat_08)
// ==========================================
function startNewSecretGestureRound() {
  if (state.cardIndex >= state.cards.length) {
    pushScreen(renderLeaderboard, [false, true]);
    return;
  }
  cleanupActiveSensors();
  const roster = state.mode === 'solo' ? state.players : state.teams;
  state.outsiderPlayerIndex = Math.floor(Math.random() * roster.length);
  state.gestureRevealed = false;
  state.gestureAttemptsLeft = 3;
  state.gestureTimerLeft = state.gestureDurationSec;
  state.gestureTimerRunning = false;
  pushScreen(renderSecretGestureEngine, [], false);
}

function renderSecretGestureEngine() {
  if (state.cardIndex >= state.cards.length) {
    pushScreen(renderLeaderboard, [false, true]);
    return;
  }

  const root = getRoot();
  const game = state.activeGame;
  const roster = state.mode === 'solo' ? state.players : state.teams;
  const outsider = roster[state.outsiderPlayerIndex % roster.length];
  const card = state.cards[state.cardIndex];

  const mins = String(Math.floor(state.gestureTimerLeft / 60)).padStart(2, '0');
  const secs = String(state.gestureTimerLeft % 60).padStart(2, '0');

  root.innerHTML = `
    <header class="pa-header">
      <button class="pa-btn pa-btn-sm" id="btn-exit-gesture">← رجوع</button>
      <h1 class="pa-title">${game.icon} ${game.title}</h1>
      <button class="pa-btn pa-btn-sm" id="btn-gesture-scores">🏆 النقاط</button>
    </header>

    <section class="pa-card" style="text-align:center;">
      ${state.statusNotice ? `<div class="pa-notice-box">${state.statusNotice}</div>` : ''}

      <div style="display:flex; justify-content:center; margin-bottom:8px;">
        <span class="pa-badge">كارت ${state.cardIndex + 1} من ${state.cards.length}</span>
      </div>

      <div style="background:rgba(239,68,68,0.18); border:1px solid #ef4444; padding:14px; border-radius:14px; margin-bottom:14px;">
        <div style="font-size:0.9rem; color:#fca5a5;">اللاعب الخارج من اللعبة في هذه الجولة:</div>
        <div style="font-size:1.5rem; font-weight:900; margin-top:4px;">🚪 ${outsider.name}</div>
        <small style="color:var(--text-muted);">اطلبوا من ${outsider.name} يبعد شوية قبل كشف الحركة لباقي اللاعبين</small>
      </div>

      ${!state.gestureRevealed ? `
        <button class="pa-btn pa-btn-primary" id="btn-reveal-gesture" style="width:100%; padding:14px;">
          👁️ إظهار الحركة السرية لباقي اللاعبين
        </button>
      ` : `
        <div class="pa-prompt-box" style="border-color:#ef4444;">
          🤫 الحركة السرية:<br>
          <span style="color:#fbbf24;">${card.main_prompt}</span>
        </div>

        <div style="margin:12px 0;">
          <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:6px;">اختر مدة التايمر:</div>
          <div style="display:flex; justify-content:center; gap:6px; margin-bottom:10px;">
            ${[60, 120, 180, 300].map(sec => `
              <button class="pa-btn pa-btn-sm btn-set-gtime ${state.gestureDurationSec === sec ? 'pa-btn-primary' : ''}" data-sec="${sec}">
                ${sec / 60} د
              </button>
            `).join('')}
          </div>
          <div style="font-size:2rem; font-weight:900; margin:6px 0;" id="gesture-clock">${mins}:${secs}</div>
          <button class="pa-btn pa-btn-primary pa-btn-sm" id="btn-toggle-gtimer">
            ${state.gestureTimerRunning ? '⏸️ إيقاف مؤقت' : '▶️ تشغيل التايمر'}
          </button>
        </div>

        <hr style="border-color:rgba(255,255,255,0.1); margin:16px 0;">

        <div>
          <strong>محاولات تخمين ${outsider.name}:</strong>
          <div style="font-size:1.3rem; margin:8px 0;">
            ${'❤️'.repeat(state.gestureAttemptsLeft)}${'🖤'.repeat(3 - state.gestureAttemptsLeft)}
            (${state.gestureAttemptsLeft} من 3)
          </div>
          <div style="display:flex; gap:10px; margin-top:12px;">
            <button class="pa-btn pa-btn-success" id="btn-gesture-guessed" style="flex:1; padding:12px;">
              ✅ عرف الحركة! (+1 نقطة)
            </button>
            <button class="pa-btn pa-btn-danger" id="btn-gesture-wrong-try" style="flex:1; padding:12px;">
              ❌ تخمين غلط
            </button>
          </div>
        </div>
      `}
    </section>
  `;

  document.getElementById('btn-exit-gesture').onclick = () => goBackOneStep();
  document.getElementById('btn-gesture-scores').onclick = () => pushScreen(renderLeaderboard, [true, false]);

  const revealBtn = document.getElementById('btn-reveal-gesture');
  if (revealBtn) {
    revealBtn.onclick = () => {
      state.statusNotice = '';
      state.gestureRevealed = true;
      renderSecretGestureEngine();
    };
  }

  document.querySelectorAll('.btn-set-gtime').forEach(btn => {
    btn.onclick = () => {
      cleanupActiveSensors();
      state.gestureDurationSec = Number(btn.dataset.sec);
      state.gestureTimerLeft = state.gestureDurationSec;
      state.gestureTimerRunning = false;
      renderSecretGestureEngine();
    };
  });

  const toggleTimerBtn = document.getElementById('btn-toggle-gtimer');
  if (toggleTimerBtn) {
    toggleTimerBtn.onclick = () => {
      unlockTimerAudio();
      if (state.gestureTimerRunning) {
        cleanupActiveSensors();
        state.gestureTimerRunning = false;
        renderSecretGestureEngine();
      } else {
        state.gestureTimerRunning = true;
        state.gestureInterval = setInterval(() => {
          state.gestureTimerLeft--;
          const m = String(Math.floor(state.gestureTimerLeft / 60)).padStart(2, '0');
          const s = String(state.gestureTimerLeft % 60).padStart(2, '0');
          const clock = document.getElementById('gesture-clock');
          if (clock) clock.textContent = `${m}:${s}`;
          if (state.gestureTimerLeft <= 0) {
            cleanupActiveSensors();
            state.gestureTimerRunning = false;
            playTimerEndSound();
            state.statusNotice = '⏰ انتهى الوقت! على اللاعب الخارج تقديم تخمينه المتبقي.';
            renderSecretGestureEngine();
          }
        }, 1000);
        renderSecretGestureEngine();
      }
    };
  }

  const guessedBtn = document.getElementById('btn-gesture-guessed');
  if (guessedBtn) {
    guessedBtn.onclick = () => {
      outsider.score += 1;
      state.statusNotice = `🎉 برافو ${outsider.name}! (+1 نقطة) — بدأت الجولة التالية.`;
      advanceNonRepeatingCard(startNewSecretGestureRound);
    };
  }

  const wrongTryBtn = document.getElementById('btn-gesture-wrong-try');
  if (wrongTryBtn) {
    wrongTryBtn.onclick = () => {
      state.gestureAttemptsLeft--;
      if (state.gestureAttemptsLeft <= 0) {
        outsider.score -= 1;
        state.statusNotice = `❌ استنفد ${outsider.name} المحاولات الثلاث وتم خصم (-1 نقطة) — بدأت الجولة التالية.`;
        advanceNonRepeatingCard(startNewSecretGestureRound);
      } else {
        state.statusNotice = `❌ محاولة خاطئة، متبقي ${state.gestureAttemptsLeft} محاولات لـ ${outsider.name}.`;
        renderSecretGestureEngine();
      }
    };
  }
}

// ==========================================
// ENGINE D: TABOO SINGLE DESCRIBER & GUESSERS (cat_09)
// ==========================================
function renderTabooDescribeEngine() {
  if (state.cardIndex >= state.cards.length) {
    pushScreen(renderLeaderboard, [false, true]);
    return;
  }

  const root = getRoot();
  const game = state.activeGame;
  const roster = state.mode === 'solo' ? state.players : state.teams;
  const describerIdx = state.currentTurnPlayerIndex % roster.length;
  const describer = roster[describerIdx];
  const card = state.cards[state.cardIndex];

  if (!Array.isArray(state.tabooEliminatedIndices)) {
    state.tabooEliminatedIndices = [];
  }

  const forbidden = card.forbidden_words || ['كلمة 1', 'كلمة 2', 'كلمة 3'];

  root.innerHTML = `
    <header class="pa-header">
      <button class="pa-btn pa-btn-sm" id="btn-exit-taboo">← رجوع</button>
      <h1 class="pa-title">${game.icon} ${game.title}</h1>
      <button class="pa-btn pa-btn-sm" id="btn-taboo-scores">🏆 النقاط</button>
    </header>

    <div class="pa-turn-banner">
      <div style="font-size:0.85rem; color:var(--text-muted);">الواصف الآن (ممنوع يقول الكلمات الممنوعة):</div>
      <div style="font-size:1.35rem; font-weight:900; color:var(--accent);">🎤 ${describer.name}</div>
    </div>

    <section class="pa-card" style="text-align:center;">
      ${state.statusNotice ? `<div class="pa-notice-box">${state.statusNotice}</div>` : ''}

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span class="pa-badge">كارت ${state.cardIndex + 1} من ${state.cards.length}</span>
        <button class="pa-btn pa-btn-sm" id="btn-skip-taboo">تخطي الكارت ↻</button>
      </div>

      <div class="pa-flip-card" id="btn-flip-taboo-card">
        <div style="font-size:0.85rem; color:var(--text-muted);">الكلمة المطلوب تخمينها:</div>
        <div style="font-size:2.1rem; font-weight:900; margin:8px 0;">${card.main_prompt}</div>

        ${!state.tabooFlipped ? `
          <div style="margin-top:12px; color:#fda4af; font-weight:700;">👆 اضغط على الكارت لإظهار الكلمات الممنوعة على الواصف</div>
        ` : `
          <hr style="border-color:rgba(255,255,255,0.12); margin:12px 0;">
          <div style="font-size:0.88rem; color:#fca5a5;">🚫 ممنوع على ${describer.name} نطق الكلمات دي وهو بيشرح:</div>
          <div class="pa-forbidden-list">
            ${forbidden.map(w => `<span class="pa-forbidden-pill">${w}</span>`).join('')}
          </div>
        `}
      </div>

      <div style="margin-top:14px; text-align:right;">
        <strong style="font-size:0.95rem;">✅ اضغط على اسم أول واحد يخمن الكلمة صح (+1 نقطة):</strong>
        <div class="pa-winners-grid">
          ${roster.map((p, idx) => {
            if (idx === describerIdx) return '';
            const isOut = state.tabooEliminatedIndices.includes(idx);
            return `
              <button class="pa-winner-btn btn-taboo-guess-right" data-idx="${idx}" ${isOut ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''}>
                ${p.name} ${isOut ? '🚫' : ''}<br>
                <small style="opacity:0.75;">(${p.score} نقطة)</small>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div style="margin-top:16px; text-align:right;">
        <strong style="font-size:0.95rem; color:#fca5a5;">❌ لو حد قال تخمين غلط، اختار اسمه يخرج من الكارت ده:</strong>
        <div class="pa-winners-grid">
          ${roster.map((p, idx) => {
            if (idx === describerIdx) return '';
            const isOut = state.tabooEliminatedIndices.includes(idx);
            return `
              <button class="pa-btn pa-btn-sm ${isOut ? 'pa-btn-danger' : ''} btn-taboo-guess-wrong" data-idx="${idx}">
                ${isOut ? `خرج: ${p.name} (إرجاع)` : `استبعاد ${p.name}`}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <button class="pa-btn pa-btn-danger" id="btn-describer-fouled" style="width:100%; margin-top:16px; padding:12px;">
        🚫 الواصف (${describer.name}) قال كلمة ممنوعة — كارت جديد
      </button>
    </section>
  `;

  document.getElementById('btn-exit-taboo').onclick = () => goBackOneStep();
  document.getElementById('btn-taboo-scores').onclick = () => pushScreen(renderLeaderboard, [true, false]);
  document.getElementById('btn-flip-taboo-card').onclick = () => {
    state.tabooFlipped = !state.tabooFlipped;
    renderTabooDescribeEngine();
  };

  document.getElementById('btn-skip-taboo').onclick = () => {
    state.tabooFlipped = false;
    state.tabooEliminatedIndices = [];
    state.currentTurnPlayerIndex = (describerIdx + 1) % roster.length;
    advanceNonRepeatingCard(renderTabooDescribeEngine);
  };

  document.querySelectorAll('.btn-taboo-guess-right').forEach(btn => {
    btn.onclick = () => {
      const winnerIdx = Number(btn.dataset.idx);
      roster[winnerIdx].score += 1;
      state.tabooFlipped = false;
      state.tabooEliminatedIndices = [];
      state.currentTurnPlayerIndex = winnerIdx;
      state.statusNotice = `🎉 برافو ${roster[winnerIdx].name}! خمّن صح (+1 نقطة) والدور بقى معاه.`;
      advanceNonRepeatingCard(renderTabooDescribeEngine);
    };
  });

  document.querySelectorAll('.btn-taboo-guess-wrong').forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.idx);
      const pos = state.tabooEliminatedIndices.indexOf(idx);
      if (pos === -1) {
        state.tabooEliminatedIndices.push(idx);
        state.statusNotice = `❌ ${roster[idx].name} جاوب غلط وخرج من تخمين الكارت ده.`;
      } else {
        state.tabooEliminatedIndices.splice(pos, 1);
        state.statusNotice = `↩️ تم إرجاع ${roster[idx].name} للتخمين.`;
      }
      renderTabooDescribeEngine();
    };
  });

  document.getElementById('btn-describer-fouled').onclick = () => {
    state.tabooFlipped = false;
    state.tabooEliminatedIndices = [];
    state.currentTurnPlayerIndex = (describerIdx + 1) % roster.length;
    state.statusNotice = `🚫 ${describer.name} نطق كلمة ممنوعة! انتقل الدور والكارت التالي.`;
    advanceNonRepeatingCard(renderTabooDescribeEngine);
  };
}

// ==========================================
// 3. LEADERBOARD & SCORE SUMMARY SCREEN
// ==========================================
function renderLeaderboard(returnToActiveGame = false, isFinished = false) {
  cleanupActiveSensors();
  state.statusNotice = '';
  const root = getRoot();
  const sortedPlayers = [...state.players].sort((a, b) => b.score - a.score);
  const sortedTeams = [...state.teams].sort((a, b) => b.score - a.score);

  const topSolo = sortedPlayers[0];
  const topTeam = sortedTeams[0];
  const winnerBanner = isFinished
    ? `
      <div class="pa-turn-banner">
        <div style="font-size:0.9rem; color:var(--text-muted);">🏁 انتهت الجولة!</div>
        <div style="font-size:1.3rem; font-weight:900; color:#fbbf24; margin-top:4px;">
          ${state.mode === 'solo'
            ? `👑 الأكثر نقاطاً: ${topSolo ? `${topSolo.name} (${topSolo.score} نقطة)` : ''}`
            : `🏆 الفريق المتصدر: ${topTeam ? `${topTeam.name} (${topTeam.score} نقطة)` : ''}`}
        </div>
      </div>
    `
    : '';

  root.innerHTML = `
    <header class="pa-header">
      <button class="pa-btn pa-btn-sm" id="btn-lb-back">${returnToActiveGame ? '← استكمال' : '← رجوع'}</button>
      <h1 class="pa-title">🏆 لوحة النقاط والنتائج</h1>
      <button class="pa-btn pa-btn-danger pa-btn-sm" id="btn-reset-scores">تصفير</button>
    </header>

    ${winnerBanner}

    <section class="pa-card">
      <h2 style="margin-top:0; font-size:1.05rem;">👤 ترتيب اللاعبين المنفردين</h2>
      ${sortedPlayers.map((p, idx) => `
        <div class="pa-scoreboard-item">
          <div>
            <strong>${idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}.`} ${p.name}</strong>
            ${(p.right || p.wrong) ? `<small style="color:var(--text-muted); margin-right:8px;">(صح: ${p.right || 0} | غلط: ${p.wrong || 0})</small>` : ''}
          </div>
          <span class="pa-badge" style="background:var(--accent); color:#0f172a;">${p.score} نقطة</span>
        </div>
      `).join('')}
    </section>

    <section class="pa-card">
      <h2 style="margin-top:0; font-size:1.05rem;">👥 ترتيب الفرق</h2>
      ${sortedTeams.map((t, idx) => `
        <div class="pa-scoreboard-item">
          <strong>${idx === 0 ? '🏆' : '🏅'} ${t.name}</strong>
          <span class="pa-badge" style="background:var(--accent); color:#0f172a;">${t.score} نقطة</span>
        </div>
      `).join('')}
    </section>
  `;

  document.getElementById('btn-lb-back').onclick = () => {
    if (returnToActiveGame && state.activeGame && state.cardIndex < state.cards.length) {
      goBackOneStep();
    } else if (navHistory.length > 1) {
      goBackOneStep();
    } else {
      pushScreen(renderHome, [], true);
    }
  };

  document.getElementById('btn-reset-scores').onclick = () => {
    state.players.forEach(p => { p.score = 0; p.right = 0; p.wrong = 0; });
    state.teams.forEach(t => { t.score = 0; });
    renderLeaderboard(returnToActiveGame, isFinished);
  };
}

// Initialize App on Load
document.addEventListener('DOMContentLoaded', () => {
  injectAppStyles();
  history.replaceState({ paStep: 1 }, '');
  history.pushState({ paStep: 2 }, '');
  pushScreen(renderHome, [], true);
});