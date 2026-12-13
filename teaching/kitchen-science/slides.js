const deck = [
  [
    "0–2 分｜教師導學",
    "廚房裡的科學",
    [
      "今天當廚房偵探：看看兩種材料，找出加水後的不同。",
      "安全約定：不品嚐、不直接嗅聞，實驗後洗手。"
    ],
    "先看、先想：你真的看到了什麼？",
    1
  ],
  [
    "2–4 分｜學生自學｜學習單 1",
    "1. 我想問什麼？",
    [
      "看看食鹽和太白粉，看看它們的顆粒。",
      "用「把……放進水裡，會……嗎？」寫出一個能試做的問題。"
    ],
    "你的問題，可以靠眼睛觀察或實驗來回答嗎？",
    7
  ],
  [
    "4–7 分｜學生自學｜學習單 2",
    "2. 我先提出假設",
    [
      "用「如果……，我猜……，因為……」寫出猜想。",
      "可以先圈你猜較清澈的杯子，再畫或寫理由。"
    ],
    "還沒做之前，你怎麼猜？為什麼？",
    4
  ],
  [
    "7–10 分｜組內共學｜學習單 3",
    "3. 小組設計實驗",
    [
      "每人說一個想法。小組決定要換什麼、保持什麼一樣、看什麼變化。",
      "先寫你們的設計，再聽老師一起核對。"
    ],
    "水量如果不同，能說差異只跟材料有關嗎？",
    9
  ],
  [
    "10–14 分｜組內共學＋教師導學｜學習單 3",
    "一起核對三種變因",
    [
      "操縱變因｜我們只換材料：A 食鹽、B 太白粉。",
      "控制變因｜同杯型、常溫水各 50 mL、各 1 平匙、各攪 20 圈、各靜置 2 分鐘。",
      "應變變因｜看水的外觀，以及顆粒或沉澱。"
    ],
    "哪一項是我們改的？哪一項是我們觀察的？",
    9
  ],
  [
    "14–25 分｜組內共學｜學習單 4",
    "4. 動手做，照實記錄",
    [
      "① 量水、貼標籤，A 加食鹽、B 加太白粉，各 1 平匙。",
      "② 用不同攪拌棒各攪 20 圈，先寫下你看到的。",
      "③ 各靜置 2 分鐘，再看杯中和杯底，寫字或畫圖。"
    ],
    "結果跟原先猜的一樣嗎？不同，也要照實記錄。",
    10
  ],
  [
    "25–31 分｜組間互學｜學習單 5",
    "5. 和隔壁組比一比",
    [
      "兩組輪流說：「我們看到……」。聽完再問一個問題。",
      "在紙上記下另一組的一項結果，以及相同或不同之處。"
    ],
    "兩組看得不一樣時，先比對哪一個條件？",
    8
  ],
  [
    "31–35 分｜教師導學｜學習單 6",
    "6. 找食鹽還在的證據",
    [
      "看兩個乾燥樣本：原本是鹽水；原本是清水。",
      "比較留下了什麼，把差異記在學習單。"
    ],
    "哪一盤原先加過鹽？這個差異支持什麼想法？",
    11
  ],
  [
    "35–40 分｜小組練說與發表｜學習單 7",
    "7. 用證據說我的發現",
    [
      "每人先寫：「我看到……，所以我認為……」。",
      "組內輪流練說，再請代表用 30 秒發表。",
      "發表完收好學習單，清理桌面並洗手。"
    ],
    "你用哪個樣本的哪一項觀察支持你的答案？",
    15
  ]
];
let currentSlide = 0;
const getSlideElement = id => document.getElementById(id);
const previousSlideButton = getSlideElement('prev');
const nextSlideButton = getSlideElement('next');

function displaySlide() {
    const [stage, title, steps, prompt, photo] = deck[currentSlide];
    const imagePath = 'assets/slides/' + String(photo).padStart(2, '0') + '.webp';
    document.querySelector('.slide-frame').style.setProperty('--slide-image', `url("${imagePath}")`);
    getSlideElement('slide-art-link').href = imagePath;
    getSlideElement('slide-kicker').textContent = stage;
    getSlideElement('slide-title').textContent = title;
    getSlideElement('slide-copy').replaceChildren(...steps.map(step => {
        const paragraph = document.createElement('p');
        paragraph.textContent = step;
        return paragraph;
    }));
    getSlideElement('slide-prompt').textContent = prompt;
    const slideNumber = currentSlide + 1;
    getSlideElement('slide-count').textContent = `${String(slideNumber).padStart(2, '0')} / ${deck.length}`;
    getSlideElement('slide-label').textContent = `第 ${slideNumber} 張，共 ${deck.length} 張`;
    previousSlideButton.disabled = currentSlide === 0;
    nextSlideButton.disabled = slideNumber === deck.length;
    if (typeof fitScreen === 'function') requestAnimationFrame(fitScreen);
}

function moveSlide(offset) {
    currentSlide = Math.max(0, Math.min(deck.length - 1, currentSlide + offset));
    displaySlide();
}

previousSlideButton.addEventListener('click', () => moveSlide(-1));
nextSlideButton.addEventListener('click', () => moveSlide(1));
document.addEventListener('keydown', event => {
    if (!getSlideElement('slides').classList.contains('active') ||
        event.target.matches('input, textarea, select')) return;
    if (event.key === 'ArrowRight') moveSlide(1);
    if (event.key === 'ArrowLeft') moveSlide(-1);
});
displaySlide();
