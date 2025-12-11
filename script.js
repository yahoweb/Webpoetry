let currentPoemText = "";
let currentPoemTitle = "";
let currentLanguage = "ko";
const savedStories = [];

const LANGUAGE_PLACEHOLDERS = {
  ko: "예시:\n친구: 지금 어디야?\n나: 곧 도착해.\n친구: 얼른 와!",
  en: "Example:\nFriend: Should we play or not?\nYou: Do it or not.\nFriend: lololol",
  zh: "示例：\n朋友：你到哪儿了？\n我：快到了。\n朋友：等你！",
  ja: "例：\n友達：今どこ？\n私：もうすぐ。\n友達：待ってるね。"
};

const VIRTUAL_KEY_SETS = {
  zh: [
    "你",
    "好",
    "是",
    "在",
    "了",
    "不",
    "我",
    "们",
    "有",
    "啊",
    "吗",
    "的",
    "想",
    "聊",
    "晚",
    "安",
    "一起",
    "现在",
    "马上",
    "等",
    "见",
    "！",
    "？",
    "。",
    "，"
  ],
  ja: [
    "あ",
    "い",
    "う",
    "え",
    "お",
    "か",
    "き",
    "く",
    "け",
    "こ",
    "さ",
    "し",
    "す",
    "せ",
    "そ",
    "た",
    "ち",
    "つ",
    "て",
    "と",
    "な",
    "に",
    "ぬ",
    "ね",
    "の",
    "は",
    "ひ",
    "ふ",
    "へ",
    "ほ",
    "ま",
    "み",
    "む",
    "め",
    "も",
    "や",
    "ゆ",
    "よ",
    "ら",
    "り",
    "る",
    "れ",
    "ろ",
    "わ",
    "を",
    "ん",
    "ー",
    "。",
    "、",
    "！",
    "？"
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  setupGlobalBackground(); // 모든 페이지에 배경 적용
  setupHeaderNavigation(); // 헤더 네비게이션 추가
  setupIntro();
  setupPoemPage();
  setupMakePage();
  setupGlobalNav();
  setupLanguageSelect();
});

/* =========================================
   INTRO: 친구 소개 페이지
========================================= */

// 친구 데이터 (사용자가 사진과 정보를 추가할 예정)
const FRIENDS_DATA = [
  {
    name: "Sang",
    description: "Recently discharged from the military",
    image: "assets/sang.jpeg" // 사진 경로를 여기에 지정해주세요
  },
  {
    name: "Jin",
    description: "Coin addiction",
    image: "assets/jin.jpeg" // 사진 경로를 여기에 지정해주세요
  },
  {
    name: "Hyun",
    description: "What does he really do..",
    image: "assets/hyun.jpeg" // 사진 경로를 여기에 지정해주세요
  },
  {
    name: "Ha",
    description: "Bright and cute",
    image: "assets/ha.jpeg" // 사진 경로를 여기에 지정해주세요
  },
  {
    name: "Hyuk",
    description: "Lock climbing addiction",
    image: "assets/hyuk.jpeg" // 사진 경로를 여기에 지정해주세요
  },
  {
    name: "Yeop",
    description: "A friend of 14 years",
    image: "assets/yeop.jpeg" // 사진 경로를 여기에 지정해주세요
  },
  {
    name: "Chang",
    description: "A high school teacher",
    image: "assets/chang.JPG" // 사진 경로를 여기에 지정해주세요
  },
  {
    name: "Yoon",
    description: "It's me",
    image: "assets/yoon.jpeg" // 사진 경로를 여기에 지정해주세요
  },

  {
    name: "Sub",
    description: "Department of Social Welfare",
    image: "assets/sub.jpeg" // 사진 경로를 여기에 지정해주세요
  }
  // 필요한 만큼 친구를 추가하세요
];

function setupIntro() {
  // 기존 타이핑 효과 (index.html의 intro-hero용)
  const hero = document.querySelector(".intro-hero");
  const titleEl = hero ? hero.querySelector("[data-intro-text]") : null;

  if (titleEl) {
    const fullText = titleEl.getAttribute("data-intro-text") || "";
    let index = 0;
    const timer = setInterval(() => {
      titleEl.textContent = fullText.slice(0, index);
      index++;
      if (index > fullText.length) clearInterval(timer);
    }, 60);
  }

  // 친구 소개 페이지 설정 (intro.html)
  setupFriendsPage();
}

function setupFriendsPage() {
  const friendsGrid = document.getElementById("friendsGrid");
  if (!friendsGrid) {
    console.log("friendsGrid not found - not on intro page");
    return; // intro.html이 아니면 종료
  }

  console.log("Setting up friends page with", FRIENDS_DATA.length, "friends");

  // 기존 내용 제거
  friendsGrid.innerHTML = "";

  // 친구 카드 생성
  FRIENDS_DATA.forEach((friend, index) => {
    console.log("Creating card for:", friend.name);
    const friendCard = document.createElement("div");
    friendCard.className = "friend-card";
    friendCard.style.animationDelay = `${index * 0.15}s`;

    const friendImage = document.createElement("div");
    friendImage.className = "friend-image";
    
    const img = document.createElement("img");
    img.src = friend.image;
    img.alt = friend.name;
    img.onerror = function() {
      // 이미지 로드 실패 시 placeholder 표시
      this.style.display = "none";
      friendImage.innerHTML = '<div class="friend-placeholder">📷</div>';
    };
    
    friendImage.appendChild(img);

    const friendInfo = document.createElement("div");
    friendInfo.className = "friend-info";

    const friendName = document.createElement("h3");
    friendName.className = "friend-name";
    friendName.textContent = friend.name;

    const friendDesc = document.createElement("p");
    friendDesc.className = "friend-description";
    friendDesc.textContent = friend.description;

    friendInfo.appendChild(friendName);
    friendInfo.appendChild(friendDesc);

    friendCard.appendChild(friendImage);
    friendCard.appendChild(friendInfo);

    friendsGrid.appendChild(friendCard);
  });
}

/* =========================================
   GLOBAL: 글라스 배경 (모든 페이지)
========================================= */

function setupGlobalBackground() {
  // Background setup only - mouse tracking removed
}

/* =========================================
   GLOBAL: 헤더 네비게이션 (모든 페이지)
========================================= */

function setupHeaderNavigation() {
  const topBarInner = document.querySelector(".top-bar-inner");
  if (!topBarInner) return;

  // 현재 페이지 확인
  let path = location.pathname || "";
  let filename = path.split("/").pop();
  if (!filename || !filename.includes(".html")) {
    filename = "index.html";
  }

  // 페이지 정보
  const pages = [
    { name: "Easter Egg", file: "easter-egg.html", label: "EGG" },
    { name: "Intro", file: "index.html", label: "INTRO" },
    { name: "Friends", file: "intro.html", label: "FRIENDS" },
    { name: "Language", file: "language-select.html", label: "LANG" },
    { name: "Poems", file: "poem.html", label: "POEMS" },
    { name: "Make", file: "make.html", label: "MAKE" }
  ];

  // 네비게이션 버튼 생성
  const navContainer = document.createElement("nav");
  navContainer.className = "header-nav";
  navContainer.setAttribute("aria-label", "Page navigation");

  pages.forEach((page) => {
    const button = document.createElement("button");
    button.className = "header-nav-btn";
    button.textContent = page.label;
    button.setAttribute("aria-label", `Go to ${page.name} page`);
    
    // 현재 페이지 표시
    if (filename === page.file) {
      button.classList.add("active");
      button.setAttribute("aria-current", "page");
    } else {
      button.addEventListener("click", () => {
        window.location.href = page.file;
      });
    }

    navContainer.appendChild(button);
  });

  // 브랜드와 네비게이션을 함께 표시
  topBarInner.appendChild(navContainer);
}

/* =========================================
   POEM PAGE: 타일 그리드 + 모달 + NEXT
========================================= */

/* =========================================
   POEM DATA: 한국어/영어 버전별 시 데이터
========================================= */

// 한국어 시 데이터
const POEMS_KO = [
  {
    title: "롤",
    lines: [
      "할래말래",
      "할래말래할래말래",
      "할래말래할래말래",
      "할래말래할래말래할래말래할래말래할래말래할래말래",
      "할래말래할래말래할래말래할래말래할래말래할래말래",
      "ㅋㅋㅋㅋㅋㅋㅋㅋ",
      "애들 안할뜻",
      "왜…"
    ],
    image: "assets/1.jpeg",
    caption: "채팅 1",
    lang: "ko"
  },
  {
    title: "디스코드",
    lines: [
      "디스코드 하고싶다",
      "디스코드 진짜 재밌는데..",
      "아무도.. 없나?"
    ],
    image: "assets/2.jpeg",
    caption: "채팅 2",
    lang: "ko"
  },
  {
    title: "롤 2",
    lines: [
      "대마유시",
      "너무 잘하네",
      "오늘은 원딜인가",
      "성진이 구마유시 1센티 궁으로",
      "암베사 궁 피하는거 봤나",
      "ㅇㅇ",
      "그냥 잘하네",
      "근데",
      "오너가",
      "미쳤네"
    ],
    image: "assets/3.jpeg",
    caption: "채팅 3",
    lang: "ko"
  },
  {
    title: "봉사",
    lines: [
      "왜 현혈함?",
      "뭐 뽐내고싶음?",
      "ㄴㄴ 그냥 하는거",
      "내가 한명은 리스폰 시킬 수 있을뜻",
      "니 힐러임? ㅋㅋㅋㅋ",
      "닥터!!!!!"
    ],
    image: "assets/4.jpeg",
    caption: "채팅 4",
    lang: "ko"
  },
  {
    title: "타투",
    lines: [
      "@김성진 총 타투 지우기",
      "@신주엽 코인하기",
      "아 왜",
      "나 왜",
      "내 타투 왜",
      "니 왜",
      "왜!!!!!"
    ],
    image: "assets/5.jpeg",
    caption: "채팅 5",
    lang: "ko"
  },
  {
    title: "공부",
    lines: [
      "공부해라",
      "왜 나만!",
      "왜 나만 공부해",
      "왜 나만!",
      "겨울에 일본이나 가자",
      "귀여워요",
      "?",
      "뽀뽀할래요?"
    ],
    image: "assets/6.jpeg",
    caption: "채팅 6",
    lang: "ko"
  },
  {
    title: "운전",
    lines: [
      "눈이 안 좋아서 밤에 운전이 어려움",
      "앞이 안 보이는데",
      "어케 앞으로 감?",
      "걍 쌍라 키셈",
      "김성진은 차 앞유리에 김 서리면",
      "손으로 닦기로 유명함",
      "ㅋㅋㅋㅋㅋㅋㅋ",
      "뭐하노"
    ],
    image: "assets/7.jpeg",
    caption: "채팅 7",
    lang: "ko"
  },
  {
    title: "운전 2",
    lines: [
      "눈이 안 좋아져서",
      "빛이 번짐",
      "앞으로 안가는거같아",
      "전조등 킴?",
      "켜야함?",
      "뭐 니 스텔스임?",
      "근데 살아있잖아",
      "무섭네"
    ],
    image: "assets/8.JPG",
    caption: "채팅 8",
    lang: "ko"
  },
  {
    title: "운전 3",
    lines: [
      "대구가면 게이가 다 데려다줘서",
      "너무 좋다",
      "내가 운전하면",
      "피곤해",
      "태아도.",
      "태아.도."
    ],
    image: "assets/9.jpeg",
    caption: "채팅 9",
    lang: "ko"
  },
  {
    title: "윤규호",
    lines: [
      "규호",
      "나 씻는중",
      "아 내 오이!!!",
      "오이 상한다!",
      "왜그러는데!!!",
      "",
      "ㅋㅋㅋㅋㅋ",
      "생긴거 존나 웃기네",
      "진짜 다르다",
      "달라",
      "생긴게 다르다",
      "규호야 니는 절대 우산 사지 마라"
    ],
    image: "assets/10.jpeg",
    caption: "채팅 10",
    lang: "ko"
  },
  {
    title: "만남",
    lines: [
      "일요일에 몇 시에 만날 거?",
      "엄마가 찜닭 해줄지 물어봤는데 시간 안되면",
      "괜찮다고 하게",
      "Sunday에도 만나나",
      "일요일에 만나는 거 아니였음?",
      "금요일 아님?",
      "??",
      "아 만나지마"
    ],
    image: "assets/11.jpeg",
    caption: "채팅 11",
    lang: "ko"
  },
  {
    title: "과제",
    lines: [
      "니들이랑 이야기한거",
      "과제로 할게",
      "미안하다",
      "니 뭐 과제가",
      "친구들",
      "사회적으로 매장 시키기임?",
      "ㅋㅋㅋㅋㅋ",
      "니 뭐 쫄리나?",
      "ㅋㅋㅋㅋㅋㅋ",
      "해보셈 윤규호"
    ],
    image: "assets/12.jpeg",
    caption: "채팅 12",
    lang: "ko"
  },
  {
    title: "청산",
    lines: [
      "청산이",
      "사람을 미치게 만드는거 같은데",
      "청산이 이렇게 무섭다",
      "청산가리 ㄷㄷ",
      "코니도 벌써 10퍼 떨어짐",
      "아",
      "걍",
      "죽을게"
    ],
    image: "assets/13.jpeg",
    caption: "채팅 13",
    lang: "ko"
  },
  {
    title: "롤 3",
    lines: [
      "윤규호 5세트 티스코드 봄?",
      "문도 첫판  ㅋㅋㅋ",
      "우린 5세트라고 긴장하고 보는데",
      "정작 당사자들은 스킬도 모르는데",
      "ㅋㅋㅋㅋㅋㅋㅋㅋ",
      "나 진짜",
      "심장 쫄리는데",
      "지들은",
      "걍 해",
      "이러고있네",
      "ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ"
    ],
    image: "assets/14.jpeg",
    caption: "채팅 14",
    lang: "ko"
  },
  {
    title: "부당거래",
    lines: [
      "예!!!!!! 하면 될것이지",
      "이장면 아냐?",
      "구구구구구구구국선변호사요??",
      "구구구구구구구국선변호사요??",
      "저기요",
      "ㅋㅋㅋㅋㅋ",
      "부당거래 진짜 재밌음"
    ],
    image: "assets/15.jpeg",
    caption: "채팅 15",
    lang: "ko"
  },
  {
    title: "만남 2.",
    lines: [
      "지금 그거 생각하니깐 개웃기네",
      "남자 3명이 자전거 3대 끌고",
      "세현아 놀자!!",
      "ㅋㅋㅋㅋㅋ",
      "그걸 보는 누나는 무슨 생각했을가",
      "뭐긴 걍",
      "저능아 집단이지"
    ],
    image: "assets/16.jpeg",
    caption: "채팅 16",
    lang: "ko"
  }
];

// 영어 시 데이터 (나중에 사용자가 제공할 예정)
const POEMS_EN = [
  // 1번 - 원래 영어 버전 (사용자가 번역한 내용 유지)
  {
    title: "league of legends",
    lines: ["Do it or not", "Do it or not", "Do it or not, Do it or not", "Do it or not Do it or not Do it or not Do it or not", "Do it or not Do it or not Do it or not Do it or not", "Do it or not Do it or not Do it or not Do it or not", "ㅋㅋㅋㅋㅋㅋㅋ", "I guess they don't want to do it ."],
    image: "assets/1.jpeg",
    caption: "Chat 1",
    lang: "en"
  },
  // 2번
  {
    title: "Discord",
    lines: ["I want to do Discord", "DIscord is really fun", "anyone….?"],
    image: "assets/2.jpeg",
    caption: "Chat 2",
    lang: "en"
  },
  // 3번
  {
    title: "league of legends 2",
    lines: ["Daemayusi", "he is really good", "today AD?", "JIN, did you see him dodge with 1cm ult?", "yes", " just different", "But", "owner", " crazy"],
    image: "assets/3.jpeg",
    caption: "Chat 3",
    lang: "en"
  },
  // 4번
  {
    title: "healer",
    lines: ["Why blood donation?", "what do you want to show off?", "No, I'm just doing it", "I think i could save one with this", "지랄, Are you a healer?", " DOCTOR!!!!!!"],
    image: "assets/4.jpeg",
    caption: "chat 4",
    lang: "en"
  },
  // 5번
  {
    title: "Tattoo",
    lines: ["@JIN remove gun tattoo", "@Yeop do coin", "why", "why me", "my tattoo why", " you why", " WHY !!!!!!!"],
    image: "assets/5.jpeg",
    caption: "Chat 5",
    lang: "en"
  },
  // 6번
  {
    title: "Studying",
    lines: ["Do study", "Study.", "Why am I the only one!", "Why am I the only one studying", "Why am I the only one!", "Let's go to Japan in winter", " Your cute", " Do you want to kiss? "],
    image: "assets/6.jpeg",
    caption: "Chat 6",
    lang: "en"
  },
  // 7번
  {
    title: "Driving",
    lines: ["It's hard to drive at night because my eyesight is bad", "I can't see", "How do I go forward? LOL", "use light", "if fog in Jin's car window", " He's famous for wiping it with his hand", " ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ", " What are you doing?"],
    image: "assets/7.jpeg",
    caption: "Chat 7",
    lang: "en"
  },
  // 8번
  {
    title: "Driving 2",
    lines: ["Because my eyes are not good", "The light spread", "I don't think I'm moving forward", "Headlight?", "Should I turn it on?", "What, you're stealth?", "But it's still alive", "It's scary "],
    image: "assets/8.JPG",
    caption: "Chat 8",
    lang: "en"
  },
  // 9번
  {
    title: "Driving 3",
    lines: ["When I go to Daegu, all the Sub take me there", "It's so good", "If i drive", "tired", "give me ride.", " give me.ride"],
    image: "assets/9.jpeg",
    caption: "Chat 9",
    lang: "en"
  },
  // 10번
  {
    title: "Gyuho Yoon",
    lines: ["Gyuho", "What, I'm in shower", "Oh!! my cucumber!!!", "My cucumber is going to bad", "Ah.. Sibal!!!!"],
    image: "assets/10.jpeg",
    caption: "Chat 10",
    lang: "en"
  },
  // 11번
  {
    title: "Meeting",
    lines: ["What time are we going to meet on Sunday?", "My mom asked if I would make jjimdak,", "but if I don't have time I will say it's okay.", "Are we seeing 일요일?", "Didn't we meet on Sunday?", "", " Isn't it Friday?", "??", " 아 걍 만나지마"],
    image: "assets/11.jpeg",
    caption: "Chat 11",
    lang: "en"
  },
  // 12번
  {
    title: "Task",
    lines: ["What I talked about with you guys", "I'll do it as task....", "I'm sorry", "does your taks", "Are you burying your friends", " in society?", " LOL", " What are you afraid of?", "LOL", " DO IT YOON."],
    image: "assets/12.jpeg",
    caption: "Chat 12",
    lang: "en"
  },
  // 13번 - 한국어 버전에서 추가
  {
    title: "Liquidated",
    lines: [
      "liquidated",
      "makes people crazy",
      "liquidated is so scary",
      "liquidated is scary",
      "Coni is already 10% down",
      "Ah",
      "Just",
      "Die"
    ],
    image: "assets/13.jpeg",
    caption: "Chat 13",
    lang: "en"
  },
  // 14번 - 한국어 버전에서 추가
  {
    title: "League of legends 3",
    lines: [
      "Yoon did you see 5 set T'scode?",
      "Moondo first game siba",
      "We are tense because of 5 set",
      "The actual players don't even know the skills",
      "LOL",
      "I was really scared",
      "They are just",
      "Doing it",
      "LOL"
    ],
    image: "assets/14.jpeg",
    caption: "Chat 14",
    lang: "en"
  },
  // 15번 - 한국어 버전에서 추가
  {
    title: "Unfair trading",
    lines: [
      "just say yes!!!!!! I will do it",
      "do you know this scene?",
      "LLLLLLLLL Lawyer??",
      "LLLLLLLLLLLawyer??",
      "Excuse me",
      "LOL",
      "Unfair trading is really fun"
    ],
    image: "assets/15.jpeg",
    caption: "Chat 15",
    lang: "en"
  },
  // 16번 - 한국어 버전에서 추가
  {
    title: "Meeting 2.",
    lines: [
      "I'm thinking about that now and it's funny",
      "Three men are pulling three bicycles",
      "Hyun, let's play!!",
      "LOL",
      "What did the sister think when she saw that?",
      "What's wrong with you?",
      "we're all dumbasses"
    ],
    image: "assets/16.jpeg",
    caption: "Chat 16",
    lang: "en"
  }
];

// 임시 시 데이터 (사용자가 제공할 때까지)
const TEMP_POEMS = [
  {
    title: "league of legends",
    lines: ["Do it or not", "Do it or not", "Do it or not, Do it or not", "Do it or not Do it or not Do it or not Do it or not", "Do it or not Do it or not Do it or not Do it or not", "Do it or not Do it or not Do it or not Do it or not", "ㅋㅋㅋㅋㅋㅋㅋ", "I guess they don't want to do it ."],
    image: "assets/1.jpeg",
    caption: "Chat 1"
  },
  {
    title: "Discord",
    lines: ["I want to do Discord", "DIscord is really fun", "anyone….?"],
    image: "assets/2.jpeg",
    caption: "Chat 2"
  },
  {
    title: "league of legends 2",
    lines: ["Daemayusi", "he is really good", "today AD?", "JIN, did you see him dodge with 1cm ult?", "yes", " just different", "But", "owner", " crazy"],
    image: "assets/3.jpeg",
    caption: "Chat 3"
  },
  {
    title: "healer",
    lines: ["Why blood donation?", "what do you want to show off?", "No, I'm just doing it", "I think i could save one with this", "지랄, Are you a healer?", " DOCTOR!!!!!!"],
    image: "assets/4.jpeg",
    caption: "chat 4"
  },
  {
    title: "Tattoo",
    lines: ["@JIN remove gun tattoo", "@Yeop do coin", "why", "why me", "my tattoo why", " you why", " WHY !!!!!!!"],
    image: "assets/5.jpeg",
    caption: "Chat 5"
  },
  {
    title: "Studying",
    lines: ["Do study", "Study.", "Why am I the only one!", "Why am I the only one studying", "Why am I the only one!", "Let's go to Japan in winter", " Your cute", " Do you want to kiss? "],
    image: "assets/6.jpeg",
    caption: "Chat 6"
  },
  {
    title: "운전",
    lines: ["It's hard to drive at night because my eyesight is bad", "I can't see", "How do I go forward? LOL", "use light", "if fog in Jin's car window", " He's famous for wiping it with his hand", " ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ", " What are you doing?"],
    image: "assets/7.jpeg",
    caption: "Chat 7"
  },
  {
    title: "Driving 2",
    lines: ["Because my eyes are not good", "The light spread", "I don't think I'm moving forward", "Headlight?", "Should I turn it on?", "What, you're stealth?", "But it's still alive", "It's scary "],
    image: "assets/8.JPG",
    caption: "Chat 8"
  },
  {
    title: "운전 3",
    lines: ["대구가면 게이가 다 데려다줘서", "너무 좋다", "내가 운전하면", "피곤해", "태아도.", " 태아.도"],
    image: "assets/9.jpeg",
    caption: "Chat 9"
  },
  {
    title: "Gyuho Yoon",
    lines: ["Gyuho", "What, I'm in shower", "Oh!! my cucumber!!!", "My cucumber is going to bad", "Ah.. Sibal!!!!"],
    image: "assets/10.jpeg",
    caption: "Chat 10"
  },
  {
    title: "Meeting",
    lines: ["What time are we going to meet on Sunday?", "My mom asked if I would make jjimdak,", "but if I don't have time I will say it's okay.", "Are we seeing 일요일?", "Didn't we meet on Sunday?", "", " Isn't it Friday?", "??", " 아 걍 만나지마"],
    image: "assets/11.jpeg",
    caption: "Chat 11"
  },
  {
    title: "과제",
    lines: ["니들이랑 이야기한거", "과제로 할게...", "미안하다", "니 뭐 과제가 ", "친구들", " 사회적으로 매장시키기임?", " ㅋㅋㅋㅋㅋㅋㅋㅋ", " 니 뭐 쫄리나?", "ㅋㅋㅋㅋㅋㅋ", " 해보셈 윤규호"],
    image: "assets/12.jpeg",
    caption: "Chat 12"
  }
];

function setupPoemPage() {
  // URL 파라미터에서 언어 읽기
  const urlParams = new URLSearchParams(window.location.search);
  const lang = urlParams.get("lang") || "ko"; // 기본값은 한국어

  // 언어별 시 데이터 설정
  let poems = [];
  if (lang === "ko" && POEMS_KO.length > 0) {
    poems = POEMS_KO;
  } else if (lang === "en" && POEMS_EN.length > 0) {
    poems = POEMS_EN;
  } else {
    // 임시 데이터 사용 (사용자가 제공할 때까지)
    poems = TEMP_POEMS;
  }

  // 카드 생성
  const grid = document.getElementById("poemMediaGrid");
  if (!grid) return;

  grid.innerHTML = ""; // 기존 내용 제거

  // 언어별 카드 생성
  poems.forEach((poem, index) => {
    const figure = document.createElement("figure");
    figure.className = "poem-media-item";
    figure.setAttribute("tabindex", "0");
    figure.setAttribute("role", "button");
    figure.setAttribute("data-title", poem.title);
    figure.setAttribute("data-lines", poem.lines.join("|"));
    figure.setAttribute("data-lang", lang);
    
    // makePage 플래그가 있으면 data 속성 추가
    if (poem.makePage) {
      figure.setAttribute("data-make-page", "true");
    }

    const img = document.createElement("img");
    img.src = poem.image;
    img.alt = poem.caption;
    figure.appendChild(img);

    const figcaption = document.createElement("figcaption");
    figcaption.textContent = poem.caption;
    figure.appendChild(figcaption);

    grid.appendChild(figure);
  });

  const items = Array.from(document.querySelectorAll(".poem-media-item"));
  if (!items.length) return;

  const modal = document.getElementById("poemModal");
  const titleEl = modal ? modal.querySelector(".chat-header-title") : null;
  const subtitleEl = modal ? modal.querySelector(".chat-header-subtitle") : null;
  const messagesEl = document.getElementById("chatMessages");
  const closeBtn = modal ? modal.querySelector(".poem-modal-close") : null;

  if (!modal || !titleEl || !subtitleEl || !messagesEl) return;

  let typingTimeout = null;
  let isTyping = false;

  const openModalForItem = (item, index) => {
    const title = item.dataset.title || item.querySelector("figcaption")?.textContent || "Untitled";
    const lines = (item.dataset.lines || "").split("|").filter((line) => line.trim() !== "");

    titleEl.textContent = title;
    subtitleEl.textContent = `Poem ${String(index + 1).padStart(2, "0")}`;
    messagesEl.innerHTML = "";
    
    modal.classList.add("is-open");
    
    // 타이핑 애니메이션 시작
    isTyping = true;
    let currentLine = 0;

    const showNextLine = () => {
      if (currentLine >= lines.length) {
        isTyping = false;
        return;
      }

      const messageDiv = document.createElement("div");
      messageDiv.className = "chat-message visible";
      if (currentLine === lines.length - 1) {
        messageDiv.classList.add("typing");
      }

      const bubble = document.createElement("div");
      bubble.className = "chat-bubble";
      
      const text = document.createElement("span");
      text.className = "chat-text";
      text.textContent = lines[currentLine];
      bubble.appendChild(text);

      if (currentLine === lines.length - 1 && isTyping) {
        const indicator = document.createElement("span");
        indicator.className = "typing-indicator";
        bubble.appendChild(indicator);
        setTimeout(() => {
          indicator.remove();
          messageDiv.classList.remove("typing");
        }, 500);
      }

      messageDiv.appendChild(bubble);
      messagesEl.appendChild(messageDiv);

      // 스크롤을 맨 아래로
      messagesEl.scrollTop = messagesEl.scrollHeight;

      currentLine++;
      
      if (currentLine < lines.length) {
        const delay = Math.max(300, Math.min(800, lines[currentLine - 1]?.length * 20 || 400));
        typingTimeout = setTimeout(showNextLine, delay);
      } else {
        isTyping = false;
      }
    };

    // 첫 줄 표시 시작
    setTimeout(showNextLine, 300);
  };

  const closeModal = () => {
    if (typingTimeout) {
      clearTimeout(typingTimeout);
      typingTimeout = null;
    }
    isTyping = false;
    modal.classList.remove("is-open");
    messagesEl.innerHTML = "";
  };

  items.forEach((item, index) => {
    // makePage 플래그가 있으면 make.html로 이동
    if (item.dataset.makePage === "true") {
      item.addEventListener("click", () => {
        window.location.href = "make.html";
      });
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          window.location.href = "make.html";
        }
      });
    } else {
      // 일반 시 카드는 모달 열기
      item.addEventListener("click", () => openModalForItem(item, index));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModalForItem(item, index);
        }
      });
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function setupGlobalNav() {
  const nextFixed = document.querySelector(".next-fixed");
  const prevFixed = document.querySelector(".prev-fixed");
  
  console.log("setupGlobalNav called");
  console.log("Next button found:", nextFixed);
  console.log("Prev button found:", prevFixed);
  
  if (!nextFixed && !prevFixed) {
    console.log("No navigation buttons found, returning");
    return;
  }

  // 경로 확인 - 여러 형태 지원
  let path = location.pathname || "";
  let filename = path;
  
  // 절대 경로나 상대 경로에서 파일명 추출
  if (path.includes("/")) {
    filename = path.split("/").pop();
  }
  if (!filename || filename === "") {
    filename = "index.html";
  }
  
  // 파일명이 .html로 끝나지 않으면 index.html로 설정
  if (!filename.includes(".html")) {
    filename = "index.html";
  }
  
  console.log("Current pathname:", location.pathname);
  console.log("Current href:", location.href);
  console.log("Extracted filename:", filename);

  let nextTarget = "intro.html";
  let prevTarget = "make.html";

  if (filename === "index.html") {
    nextTarget = "intro.html";
    prevTarget = "easter-egg.html"; // 소개페이지에서 PREV 누르면 이스터에그로 이동
    console.log("On index.html page - Prev target set to:", prevTarget);
  } else if (filename === "intro.html") {
    nextTarget = "language-select.html";
    prevTarget = "index.html"; // 친구 소개 페이지에서 PREV 누르면 소개페이지로
  } else if (filename === "easter-egg.html") {
    nextTarget = "index.html";
    prevTarget = "make.html";
  } else if (filename === "language-select.html") {
    nextTarget = ""; // 언어 선택 후 자동 이동
    prevTarget = "intro.html";
  } else if (filename === "poem.html") {
    nextTarget = "make.html";
    prevTarget = "language-select.html";
  } else if (filename === "make.html") {
    nextTarget = ""; // 마지막 페이지이므로 NEXT 버튼 없음
    prevTarget = "poem.html";
  }

  console.log("Navigation targets - Next:", nextTarget, "Prev:", prevTarget);

  // 이벤트 리스너 추가
  // make.html은 NEXT 버튼이 없으므로 숨김 처리
  if (filename === "make.html" && nextFixed) {
    nextFixed.style.display = "none";
  }
  
  if (nextFixed && nextTarget) {
    // 기존 클릭 핸들러 제거 후 새로 추가
    const newNext = nextFixed.cloneNode(true);
    if (nextFixed.parentNode) {
      nextFixed.parentNode.replaceChild(newNext, nextFixed);
    }
    
    const nextHandler = function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log("Next button clicked! Navigating to:", nextTarget);
      console.log("Current location:", window.location.href);
      window.location.href = nextTarget;
      return false;
    };
    
    newNext.addEventListener("click", nextHandler);
    // onclick 속성도 추가 (더 확실하게)
    newNext.onclick = nextHandler;
    
    console.log("Next button event listener attached to:", newNext);
  }

  if (prevFixed) {
    // 기존 클릭 핸들러 제거 후 새로 추가
    const newPrev = prevFixed.cloneNode(true);
    if (prevFixed.parentNode) {
      prevFixed.parentNode.replaceChild(newPrev, prevFixed);
    }
    
    const prevHandler = function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log("Prev button clicked! Navigating to:", prevTarget);
      console.log("Current location:", window.location.href);
      console.log("Target URL:", prevTarget);
      window.location.href = prevTarget;
      return false;
    };
    
    newPrev.addEventListener("click", prevHandler);
    // onclick 속성도 추가 (더 확실하게)
    newPrev.onclick = prevHandler;
    
    console.log("Prev button event listener attached to:", newPrev);
    console.log("Prev button will navigate to:", prevTarget);
  }
}

/* =========================================
   LANGUAGE SELECT PAGE
========================================= */

function setupLanguageSelect() {
  const langBtns = document.querySelectorAll(".language-btn");
  if (!langBtns.length) return;

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang) {
        window.location.href = `poem.html?lang=${lang}`;
      }
    });
  });
}

/* =========================================
   MAKE PAGE: 대화 → 시, 폰트, 프린트/다운로드
========================================= */

function setupMakePage() {
  const convertBtn = document.getElementById("convertBtn");
  const exportPngBtn = document.getElementById("exportPngBtn");
  const fontRadios = document.querySelectorAll("input[name='fontChoice']");
  const languageSelect = document.getElementById("languageSelect");
  const virtualKeyboard = document.getElementById("virtualKeyboard");
  const textarea = document.getElementById("chatInput");
  const titleInput = document.getElementById("poemTitleInput");

  if (!textarea || !fontRadios.length) return;

  let convertTimer = null;
  textarea.addEventListener("input", () => {
    if (convertTimer) clearTimeout(convertTimer);
    convertTimer = setTimeout(() => {
      generatePoem({ silent: true });
    }, 200);
  });

  if (titleInput) {
    titleInput.addEventListener("input", () => {
      if (convertTimer) clearTimeout(convertTimer);
      convertTimer = setTimeout(() => {
        generatePoem({ silent: true });
      }, 200);
    });
  }

  if (convertBtn) {
    convertBtn.addEventListener("click", () => {
      if (generatePoem({ silent: false })) {
        pushStoryCard();
      }
    });
  }

  fontRadios.forEach((r) => {
    r.addEventListener("change", (e) => {
      handleFontChange(e);
    });
    // 초기 선택된 폰트 적용
    if (r.checked) {
      handleFontChange({ target: r });
    }
  });

  if (exportPngBtn) exportPngBtn.addEventListener("click", openLetterPreview);

  if (languageSelect) {
    languageSelect.addEventListener("change", (event) => {
      updateLanguageUI(event.target.value);
      generatePoem({ silent: true });
    });
    updateLanguageUI(languageSelect.value);
  } else {
    updateLanguageUI(currentLanguage);
  }

  if (virtualKeyboard && !virtualKeyboard.dataset.bound) {
    virtualKeyboard.addEventListener("click", handleVirtualKeyboardClick);
    virtualKeyboard.dataset.bound = "true";
  }

  renderStoryCollection();
}

function generatePoem({ silent = false } = {}) {
  const textarea = document.getElementById("chatInput");
  const output = document.getElementById("poemOutput");
  if (!textarea || !output) return false;

  const raw = (textarea.value || "").trim();

  if (!raw) {
    if (!silent) {
      alert("Please paste some chat text first.");
    }
    output.innerHTML = '<p class="placeholder">Generated poem will appear here.</p>';
    currentPoemText = "";
    return false;
  }

  output.setAttribute("data-language", currentLanguage);
  const langAttrMap = { ko: "ko", en: "en", zh: "zh-Hans", ja: "ja" };
  output.setAttribute("lang", langAttrMap[currentLanguage] || "en");

  const lines = raw.split(/\n+/);

  const systemLike = [
    /invited .* to the chat/i,
    /left the chat/i,
    /joined the chat/i,
    /changed the group name/i,
    /missed voice call/i,
    /missed video call/i,
    /unsent a message/i,
    /deleted a message/i,
    /^-{3,}.*-{3,}$/,
    /^\d{4}[./-]\d{1,2}[./-]\d{1,2}/,
    /오전\s*\d{1,2}:\d{2}|오후\s*\d{1,2}:\d{2}/,
  ];

  const poemLines = lines
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .filter((line) => !systemLike.some((re) => re.test(line)))
    .map((line) => {
      const nameMsg =
        /^\s*[\[\(]?\s*([^\]\):\-]{1,40}?)\s*[\]\)]?\s*[:\-]\s*(.+)$/.exec(
          line
        );
      if (nameMsg) {
        const name = nameMsg[1].trim();
        const msg = nameMsg[2].trim();
        return `${name}: ${msg}`;
      }
      const bracketed =
        /^\s*[\[\(]\s*([^\]\)]+?)\s*[\]\)]\s+(.+)$/.exec(line);
      if (bracketed) {
        const name = bracketed[1].trim();
        const msg = bracketed[2].trim();
        return `${name}: ${msg}`;
      }
      return line;
    });

  if (!poemLines.length) {
    if (!silent) {
      alert("There is almost nothing to turn into a poem. Try adding more lines.");
    }
    output.innerHTML = '<p class="placeholder">Generated poem will appear here.</p>';
    currentPoemText = "";
    return false;
  }

  const finalLines = [...poemLines];
  const titleInput = document.getElementById("poemTitleInput");
  const poemTitle = titleInput ? titleInput.value.trim() : "";
  currentPoemTitle = poemTitle;
  
  output.innerHTML = "";
  
  // 제목이 있으면 제목 추가
  if (poemTitle) {
    const titleElement = document.createElement("h4");
    titleElement.className = "poem-title";
    titleElement.textContent = poemTitle;
    output.appendChild(titleElement);
  }
  
  finalLines.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    output.appendChild(p);
  });

  currentPoemText = finalLines.join("\n");
  return true;
}

function pushStoryCard() {
  const output = document.getElementById("poemOutput");
  if (!output || !currentPoemText) return;

  const titleInput = document.getElementById("poemTitleInput");
  const poemTitle = titleInput ? titleInput.value.trim() : "";
  const title = poemTitle || `Poem ${String(savedStories.length + 1).padStart(2, "0")}`;
  const snippet = currentPoemText.split("\n").slice(0, 3).join("\n");
  const html = output.innerHTML;
  const lang = output.getAttribute("lang") || "en";

  savedStories.unshift({
    id: Date.now(),
    title,
    snippet,
    html,
    text: currentPoemText,
    poemTitle: poemTitle,
    lang,
  });
  renderStoryCollection();
}

function renderStoryCollection() {
  const grid = document.getElementById("storyCardGrid");
  if (!grid) return;

  if (!savedStories.length) {
    grid.innerHTML = '<p class="story-empty">아직 저장된 카드가 없습니다. 시를 생성하면 자동으로 여기에 쌓입니다.</p>';
    return;
  }

  grid.innerHTML = savedStories
    .map((story) => {
      const safeSnippet = story.snippet.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      return `
        <article class="story-card" data-id="${story.id}" tabindex="0" role="button">
          <h4 class="story-card-title">${story.title}</h4>
          <pre class="story-card-preview">${safeSnippet}</pre>
          <div class="story-card-meta">${story.lang.toUpperCase()}</div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".story-card").forEach((card) => {
    const id = Number(card.dataset.id);
    card.addEventListener("click", () => loadStoryIntoEditor(id));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        loadStoryIntoEditor(id);
      }
    });
  });
}

function loadStoryIntoEditor(id) {
  const story = savedStories.find((item) => item.id === id);
  if (!story) return;

  const textarea = document.getElementById("chatInput");
  const languageSelect = document.getElementById("languageSelect");
  const titleInput = document.getElementById("poemTitleInput");
  if (!textarea) return;

  currentLanguage = story.lang || "en";
  if (languageSelect) {
    languageSelect.value = currentLanguage;
  }
  updateLanguageUI(currentLanguage);

  if (titleInput && story.poemTitle) {
    titleInput.value = story.poemTitle;
    currentPoemTitle = story.poemTitle;
  }

  textarea.value = story.text;
  generatePoem({ silent: true });
}

function handleFontChange(e) {
  const value = e.target.value;
  const output = document.getElementById("poemOutput");
  if (!output) return;

  output.classList.remove("font-a", "font-b", "font-c", "font-d");
  output.classList.add(value);
}

async function openLetterPreview() {
  const output = document.getElementById("poemOutput");
  if (!output || !output.childElementCount) {
    alert("Generate a poem first, then you can view the letter preview.");
    return;
  }

  const poemHtml = output.innerHTML;
  const langAttr = output.getAttribute("lang") || "en";

  const letterHtml = `<!DOCTYPE html>
  <html lang="${langAttr}">
    <head>
      <meta charset="UTF-8" />
      <title>Poem Letter Preview</title>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
      <link href="https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
      <style>
        :root {
          color-scheme: light;
        }
        @page {
          size: Letter;
          margin: 0;
        }
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        body {
          margin: 0;
          height: 100vh;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: "Roboto Mono", "IBM Plex Mono", ui-monospace, monospace;
          color: #000000;
        }
        .letter {
          width: 8.5in;
          height: 11in;
          background: #ffffff;
          border: 2px solid #000000;
          padding: 2.8in 1.6in;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          position: relative;
        }
        .letter-content {
          position: relative;
          z-index: 1;
          width: 100%;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .letter .poem-title {
          font-family: "Roboto Mono", "IBM Plex Mono", ui-monospace, monospace;
          font-weight: 700;
          font-size: 1.75rem;
          letter-spacing: 0.02em;
          margin-bottom: 2rem;
          color: #000000;
          text-align: center;
        }
        .letter h1 {
          font-family: "Roboto Mono", "IBM Plex Mono", ui-monospace, monospace;
          font-weight: 700;
          font-size: 1.75rem;
          letter-spacing: 0.02em;
          margin-bottom: 2rem;
          color: #000000;
          text-transform: uppercase;
        }
        .letter .poem {
          width: 100%;
          font-family: "Roboto Mono", "IBM Plex Mono", ui-monospace, monospace;
          font-size: 1.05rem;
          line-height: 1.8;
          letter-spacing: 0.01em;
          text-align: center;
        }
        .letter .poem p {
          margin: 0.4rem 0;
          text-align: center;
        }
        .letter .poem p:first-child {
          margin-top: 0;
        }
        .letter .poem p:last-child {
          margin-bottom: 0;
        }
        .letter-footer {
          width: 100%;
          text-align: center;
          font-size: 0.8rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #666666;
          font-family: "Roboto Mono", "IBM Plex Mono", ui-monospace, monospace;
          font-weight: 400;
          margin-top: 2rem;
        }
        @media print {
          body {
            background: #ffffff;
          }
          .letter {
            border: none;
            box-shadow: none;
          }
        }
      </style>
    </head>
    <body>
      <div class="letter">
        <div class="letter-content">
          <div class="poem">${poemHtml}</div>
        </div>
        <div class="letter-footer">Web Poetry &mdash; KakaoTalk Web Poetry</div>
      </div>
      <script>
        window.addEventListener('load', () => {
          setTimeout(() => {
            window.focus();
            window.print();
          }, 250);
        });
      <\/script>
    </body>
  </html>`;

  const previewWindow = window.open("", "_blank", "width=900,height=1100");
  if (!previewWindow) {
    alert("Pop-up blocked. Please allow pop-ups for this site to see the letter preview.");
    return;
  }

  previewWindow.document.open();
  previewWindow.document.write(letterHtml);
  previewWindow.document.close();
}

function updateLanguageUI(language) {
  currentLanguage = language || "ko";
  const textarea = document.getElementById("chatInput");
  const output = document.getElementById("poemOutput");
  const placeholder = LANGUAGE_PLACEHOLDERS[currentLanguage] || LANGUAGE_PLACEHOLDERS.en;

  if (textarea) {
    const isActive = document.activeElement === textarea;
    const selectionStart = textarea.selectionStart ?? textarea.value.length;
    const selectionEnd = textarea.selectionEnd ?? textarea.value.length;
    textarea.placeholder = placeholder;
    if (isActive && selectionStart !== null && selectionEnd !== null) {
      textarea.setSelectionRange(selectionStart, selectionEnd);
    }
  }

  if (output) {
    const langAttrMap = { ko: "ko", en: "en", zh: "zh-Hans", ja: "ja" };
    output.setAttribute("data-language", currentLanguage);
    output.setAttribute("lang", langAttrMap[currentLanguage] || "en");
  }

  renderVirtualKeyboard(currentLanguage);
}

function renderVirtualKeyboard(language) {
  const container = document.getElementById("virtualKeyboardContainer");
  const keyboard = document.getElementById("virtualKeyboard");
  if (!container || !keyboard) return;

  if (language === "zh" || language === "ja") {
    container.classList.add("is-visible");
    container.setAttribute("aria-hidden", "false");
    const keys = VIRTUAL_KEY_SETS[language] || [];
    const keyButtons = keys
      .map((char) => `<button type="button" data-char="${char}">${char}</button>`)
      .join("");
    keyboard.innerHTML = `${keyButtons}<button type="button" data-action="space">Space</button><button type="button" data-action="backspace">←</button>`;
  } else {
    container.classList.remove("is-visible");
    container.setAttribute("aria-hidden", "true");
    keyboard.innerHTML = "";
  }
}

function insertAtCursor(textarea, text) {
  if (!textarea) return;
  const start = textarea.selectionStart ?? textarea.value.length;
  const end = textarea.selectionEnd ?? textarea.value.length;
  const before = textarea.value.slice(0, start);
  const after = textarea.value.slice(end);
  textarea.value = `${before}${text}${after}`;
  const newPos = start + text.length;
  textarea.focus();
  textarea.setSelectionRange(newPos, newPos);
}

function handleVirtualKeyboardClick(event) {
  const btn = event.target.closest("button");
  if (!btn) return;
  const textarea = document.getElementById("chatInput");
  if (!textarea) return;

  const { action, char: charValue } = btn.dataset;
  if (action === "backspace") {
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    if (start === end && start > 0) {
      textarea.value = textarea.value.slice(0, start - 1) + textarea.value.slice(end);
      const newPos = start - 1;
      textarea.focus();
      textarea.setSelectionRange(newPos, newPos);
    } else if (start !== end) {
      const min = Math.min(start, end);
      const max = Math.max(start, end);
      textarea.value = textarea.value.slice(0, min) + textarea.value.slice(max);
      textarea.focus();
      textarea.setSelectionRange(min, min);
    }
    return;
  }

  if (action === "space") {
    insertAtCursor(textarea, " ");
    return;
  }

  if (charValue) {
    insertAtCursor(textarea, charValue);
  }
}