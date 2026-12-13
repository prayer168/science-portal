const deck = [
  [
    "南區策略聯盟｜三年級自然",
    "廚房裡的科學",
    [
      "看不見的食鹽，真的消失了嗎？",
      "一節 40 分鐘的公開授課｜陳賢宗老師"
    ],
    1
  ],
  [
    "學習目標",
    "用觀察支持自己的想法",
    [
      "說出公平比較需要維持的條件",
      "記下食鹽與太白粉加水後的實際現象",
      "用一項乾燥樣本證據解釋食鹽是否仍存在"
    ],
    4
  ],
  [
    "40 分鐘流程",
    "時間留給學生動手",
    [
      "0–5 簡短說課、觀察提問　｜　5–10 預測",
      "10–25 小組實驗　｜　25–34 比對證據",
      "34–40 個人出口題、收拾與洗手"
    ],
    6
  ],
  [
    "小組實驗",
    "兩杯水，換一種材料",
    [
      "A 杯食鹽　｜　B 杯太白粉",
      "每杯 50 mL 常溫水、1 平匙、各攪 20 圈",
      "使用同型杯與分開的攪拌棒，各靜置 2 分鐘"
    ],
    9
  ],
  [
    "全班討論",
    "清澈的杯子裡可能還有鹽",
    [
      "先分享兩杯的實測結果",
      "再比較教師預製的鹽水與清水乾燥樣本",
      "看到什麼差異？這項差異支持什麼想法？"
    ],
    11
  ],
  [
    "學習證據",
    "從紙本紀錄看見思考",
    [
      "個人預測、兩杯實測、出口題",
      "我看到……，所以我認為……",
      "觀課時留意孩子如何用觀察修正原想法"
    ],
    15
  ],
  [
    "備課與安全",
    "先試做，再帶進教室",
    [
      "同批材料課前試做，先分裝並標示",
      "不品嚐、不直接嗅聞，操作後洗手",
      "砂糖、過濾與互動教材可作課後延伸"
    ],
    17
  ]
];
let n=0;const $=id=>document.getElementById(id);function draw(){let [k,t,b,image]=deck[n];const imagePath='assets/slides/'+String(image).padStart(2,'0')+'.webp';document.querySelector('.slide-frame').style.backgroundImage=`linear-gradient(90deg, rgba(8,33,43,.94) 0%, rgba(8,33,43,.83) 42%, rgba(8,33,43,.08) 100%), url("${imagePath}")`;document.getElementById('slide-art-link').href=imagePath;$('slide-kicker').textContent=k;$('slide-title').textContent=t;$('slide-copy').replaceChildren(...b.map(line=>{let p=document.createElement('p');p.textContent=line;return p}));$('slide-count').textContent=String(n+1).padStart(2,'0')+' / '+deck.length;$('slide-label').textContent=`第 ${n+1} 張，共 ${deck.length} 張`;$('prev').disabled=n===0;$('next').disabled=n===deck.length-1}function move(d){n=Math.max(0,Math.min(deck.length-1,n+d));draw()}$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);document.addEventListener('keydown',e=>{if(!document.getElementById('slides').classList.contains('active')||e.target.matches('input,textarea,select'))return;if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)});draw();
