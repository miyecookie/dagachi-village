const STORAGE_KEY = "dagachiVillageMissionHub";

const lessons = [
  { id: 1, title: "설계단 입단 시험", emoji: "🌱" },
  { id: 2, title: "전문가 조사 임무", emoji: "🔎" },
  { id: 3, title: "해결 회의", emoji: "💡" },
  { id: 4, title: "마을 건설 작전", emoji: "🏗️" },
  { id: 5, title: "최종 인증", emoji: "🏆" },
];

const lessonOneSteps = [
  "🔍 단서 1",
  "🔍 단서 2",
  "🔍 단서 3",
  "💡 원인 발견",
  "🎖 후보생 인증",
  "📝 설계단 일지",
  "🏆 입단 완료",
];

const lessonTwoSteps = [
  "📨 긴급 임무",
  "🧭 마을 탐색",
  "📋 제보 완료",
  "🤝 관점 선택",
  "🛡️ 규칙 확인",
  "🎯 조사 임무",
  "📝 조사 일지",
  "🏆 임무 완료",
];

const lessonThreeSteps = [
  "🏛 회의 소집",
  "🧭 관점 확인",
  "🤝 회의 규칙",
  "🎯 회의 임무",
  "📝 모둠 기록",
  "🌱 개인 성찰",
  "🏆 회의 완료",
];

const lessonFourSteps = [
  "🏗️ 작전 시작",
  "📋 해결안 확인",
  "🧭 설계 규칙",
  "🧩 역할 정하기",
  "🎯 제작 임무",
  "🔍 중간 점검",
  "🏁 최종 점검",
  "🏆 작전 완료",
];

const lessonFiveSteps = [
  "🏆 발표의 날",
  "🎤 발표 점검",
  "🎯 발표 임무",
  "🌟 아이디어 기록",
  "🌱 최종 일지",
  "🌟 성장 선택",
  "🎖️ 최종 인증",
  "🎉 프로젝트 완료",
];

const cases = [
  {
    icon: "👵",
    title: "할머니의 이야기",
    quote: "버스 안내 글씨가 너무 작아서 어디로 가야 하는지 알 수 없었어요.",
    question: "할머니가 불편을 겪은 가장 알맞은 까닭은 무엇일까요?",
    choices: [
      { answerId: "consideration", text: "시설이 다양한 사람을 고려하지 못했다", isCorrect: true },
      { answerId: "dislike_bus", text: "할머니가 버스를 싫어했다", isCorrect: false },
      { answerId: "slow_bus", text: "버스가 너무 천천히 왔다", isCorrect: false },
    ],
  },
  {
    icon: "♿",
    title: "휠체어 이용 주민의 이야기",
    quote: "도서관 입구에 계단만 있어서 들어갈 수 없었어요.",
    question: "이 문제를 해결하려면 무엇을 먼저 생각해야 할까요?",
    choices: [
      { answerId: "movement", text: "도서관을 이용하는 다양한 사람들의 이동 방법", isCorrect: true },
      { answerId: "book_cover", text: "책의 표지를 더 예쁘게 만드는 방법", isCorrect: false },
      { answerId: "library_name", text: "도서관 이름을 바꾸는 방법", isCorrect: false },
    ],
  },
  {
    icon: "🧒",
    title: "어린이의 이야기",
    quote: "공원 안내판이 너무 어려운 말로 쓰여 있어요.",
    question: "어린이가 안내판을 이해하기 어려웠던 이유로 알맞은 것은 무엇일까요?",
    choices: [
      { answerId: "plain_language", text: "안내판이 여러 나이와 이해 수준을 충분히 고려하지 못했다", isCorrect: true },
      { answerId: "dislike_park", text: "어린이가 공원을 좋아하지 않았다", isCorrect: false },
      { answerId: "same_color", text: "안내판의 색깔이 모두 같았다", isCorrect: false },
    ],
  },
];

const residentClues = [
  {
    id: "child",
    icon: "👶",
    name: "어린이",
    label: "어린이 주민",
    message: "공원 안내판의 말이 너무 어려워서 무슨 뜻인지 알기 어려워요.",
  },
  {
    id: "elderly",
    icon: "👵",
    name: "노인",
    label: "노인 주민",
    message: "버스 안내 글씨가 너무 작아서 어디로 가야 하는지 알 수 없었어요.",
  },
  {
    id: "disabled",
    icon: "🧑‍🦽",
    name: "장애인",
    label: "장애인 주민",
    message: "도서관 입구에 계단만 있어서 혼자서는 들어갈 수 없어요.",
  },
  {
    id: "multicultural",
    icon: "🌏",
    name: "다문화",
    label: "다문화 가정 주민",
    message: "공공시설 이용 안내문이 한국어로만 적혀 있어 내용을 이해하기 어려워요.",
  },
  {
    id: "pregnant",
    icon: "🤰",
    name: "임산부",
    label: "임산부 주민",
    message: "잠시 쉬고 싶은데 앉을 수 있는 공간이 부족해요.",
  },
];

const mapObjects = [
  { id: "school", icon: "🏫", label: "학교", x: 12, y: 18, kind: "place" },
  { id: "library", icon: "📚", label: "도서관", x: 76, y: 18, kind: "place" },
  { id: "bus", icon: "🚌", label: "버스정류장", x: 16, y: 78, kind: "place" },
  { id: "park", icon: "🌳", label: "공원", x: 82, y: 76, kind: "place" },
  { id: "clinic", icon: "🏥", label: "보건소", x: 46, y: 18, kind: "place" },
  { id: "home", icon: "🏠", label: "주택가", x: 47, y: 76, kind: "place" },
  { id: "book", icon: "📖", label: "책", x: 63, y: 37, kind: "object" },
  { id: "chair", icon: "🪑", label: "의자", x: 58, y: 61, kind: "object" },
  { id: "board", icon: "📌", label: "게시판", x: 28, y: 34, kind: "object" },
  { id: "trash", icon: "🗑", label: "쓰레기통", x: 31, y: 86, kind: "object" },
  { id: "tree", icon: "🌳", label: "나무", x: 89, y: 56, kind: "object" },
  { id: "door", icon: "🚪", label: "문", x: 88, y: 28, kind: "object" },
  { id: "sign", icon: "🪧", label: "안내판", x: 70, y: 85, kind: "object" },
  { id: "cat", icon: "🐱", label: "고양이", x: 36, y: 66, kind: "object" },
  { id: "clue-child", icon: "🪧", label: "안내판", x: 83, y: 64, kind: "clue", clueId: "child" },
  { id: "clue-elderly", icon: "🪧", label: "안내판", x: 17, y: 64, kind: "clue", clueId: "elderly" },
  { id: "clue-disabled", icon: "🚪", label: "문", x: 76, y: 31, kind: "clue", clueId: "disabled" },
  { id: "clue-multicultural", icon: "📌", label: "게시판", x: 21, y: 24, kind: "clue", clueId: "multicultural" },
  { id: "clue-pregnant", icon: "🪑", label: "벤치", x: 47, y: 31, kind: "clue", clueId: "pregnant" },
];

const objectMessages = [
  "📖\n다가치 마을 인기 도서\n「계단을 오르는 달팽이」\n\n흥미롭지만 이번 임무와는 관련이 없습니다.",
  "🪑\n누군가 방금까지 앉아 있었던 것 같습니다.\n\n하지만 단서는 발견되지 않았습니다.",
  "🗑\n설계도가 나올 줄 알았지만 바나나 껍질만 발견했습니다.",
  "📌\n이번 주 마을 장터 안내문입니다.\n\n주민 제보는 아닌 것 같습니다.",
  "🐱\n고양이가 당신을 빤히 쳐다봅니다.\n\n\"야옹\"\n\n아쉽게도 주민 제보는 아닙니다.",
  "🔍\n수상한 단서를 발견한 줄 알았지만 영수증이었습니다.",
  "🚪\n문은 굳게 닫혀 있습니다.\n\n아직 열쇠보다 단서가 더 필요합니다.",
  "🌳\n나뭇잎이 바람에 흔들립니다.\n\n단서는 아니지만 탐험 분위기는 훌륭합니다.",
];

const sourceChecklistItems = [
  { id: "author", text: "자료를 만든 기관이나 사람이 분명한가?" },
  { id: "date", text: "자료의 날짜가 확인되는가?" },
  { id: "not_ad", text: "광고나 개인 의견만 있는 자료는 아닌가?" },
  { id: "compare", text: "다른 자료와 비교해도 내용이 크게 다르지 않은가?" },
  { id: "link", text: "출처 링크를 공동 문서에 남겼는가?" },
  { id: "clear_source", text: "출처가 불분명한 파일이나 자료는 사용하지 않았는가?" },
  { id: "privacy", text: "개인정보를 요구하는 사이트를 이용하지 않았는가?" },
];

const productionRoles = [
  {
    id: "layout",
    icon: "🗺️",
    title: "배치 담당",
    description: "마을 공간과 시설의 위치를 정리합니다.",
  },
  {
    id: "explain",
    icon: "✍️",
    title: "설명 담당",
    description: "각 시설이 왜 필요한지 설명을 작성합니다.",
  },
  {
    id: "design",
    icon: "🎨",
    title: "디자인 담당",
    description: "색, 그림, 아이콘 등 보기 좋은 표현을 담당합니다.",
  },
  {
    id: "check",
    icon: "🔍",
    title: "점검 담당",
    description: "설계 규칙이 잘 반영되었는지 확인합니다.",
  },
];

const midFeedbackItems = [
  { id: "problem", text: "우리가 선택한 문제를 해결하고 있나요?" },
  { id: "perspectives", text: "여러 사람의 입장이 반영되었나요?" },
  { id: "usable", text: "누구나 이용할 수 있도록 설계했나요?" },
  { id: "clear", text: "설명이 쉽고 친절한가요?" },
];

const finalDesignItems = [
  { id: "solution", text: "해결 방안이 설계안에 분명하게 드러나나요?" },
  { id: "universal", text: "모두를 위한 공간으로 디자인되어 있나요?" },
  { id: "explain", text: "각 시설의 설명이 이해하기 쉽게 작성되었나요?" },
  { id: "team", text: "모둠원이 모두 설계 내용을 설명할 수 있나요?" },
  { id: "presentation", text: "발표 준비가 되었나요?" },
];

const presentationCheckItems = [
  { id: "solution", text: "우리 모둠의 문제 해결 방안을 설명할 수 있나요?" },
  { id: "features", text: "마을 설계의 특징을 설명할 수 있나요?" },
  { id: "universal", text: "유니버설 디자인 요소를 설명할 수 있나요?" },
  { id: "team", text: "모둠원과 발표 방식을 정했나요?" },
];

const growthOptions = [
  {
    id: "care",
    text: "다른 사람의 입장을 더 잘 생각하게 되었어요.",
    badge: "🌱 배려 탐색가",
    description: "다른 사람의 입장을 이해하고\n배려하는 힘을 키운 설계단원",
  },
  {
    id: "problem",
    text: "문제의 원인을 더 깊이 살펴보게 되었어요.",
    badge: "🔍 문제 발견가",
    description: "문제의 원인을 깊이 탐색하고\n해결 방향을 찾은 설계단원",
  },
  {
    id: "cooperate",
    text: "친구들의 의견을 듣고 조정하는 힘이 생겼어요.",
    badge: "🤝 협력 조정가",
    description: "친구들의 의견을 존중하며\n함께 해결 방안을 만들어낸 설계단원",
  },
  {
    id: "creative",
    text: "새로운 해결 아이디어를 떠올리는 힘이 생겼어요.",
    badge: "🏗️ 창의 설계자",
    description: "새로운 해결 아이디어를 제안하며\n마을 설계에 기여한 설계단원",
  },
  {
    id: "citizen",
    text: "여러 사람을 함께 생각하는 태도가 생겼어요.",
    badge: "🌏 모두의 시민",
    description: "여러 사람의 입장을 함께 고려하며\n모두를 위한 마을을 설계한 설계단원",
  },
];

const perspectives = [
  {
    id: "child",
    icon: "👶",
    title: "어린이 대변인",
    description: "아이들의 목소리를 전달하는 역할",
    missionLine: "이제 어린이의 입장에서\n마을을 조사하세요.",
  },
  {
    id: "elderly",
    icon: "👵",
    title: "노인 관찰자",
    description: "노인의 입장에서 불편함을 발견하는 역할",
    missionLine: "이제 노인의 입장에서\n마을을 조사하세요.",
  },
  {
    id: "disabled",
    icon: "🧑‍🦽",
    title: "장애인 접근성 탐험가",
    description: "누구나 이용할 수 있는 환경을 살펴보는 역할",
    missionLine: "이제 장애인 주민의 입장에서\n마을을 조사하세요.",
  },
  {
    id: "multicultural",
    icon: "🌏",
    title: "다문화 연결자",
    description: "다양한 언어와 문화의 관점에서 생각하는 역할",
    missionLine: "이제 다문화 가정 주민의 입장에서\n마을을 조사하세요.",
  },
  {
    id: "pregnant",
    icon: "🤰",
    title: "임산부 배려 설계사",
    description: "배려가 필요한 상황을 발견하는 역할",
    missionLine: "이제 임산부 주민의 입장에서\n마을을 조사하세요.",
  },
];

const defaultLessonTwo = {
  step: "intro",
  collectedClues: [],
  activeClueId: "",
  feedback: "",
  player: { x: 50, y: 50 },
  perspectiveId: "",
  rulesConfirmed: false,
  missionStarted: false,
  journalNew: "",
  journalImportant: "",
  sourceChecklist: [],
};

const defaultLessonThree = {
  step: "intro",
  perspectiveViewed: false,
  rulesConfirmed: false,
  meetingStarted: false,
  groupProblem: "",
  groupSolution: "",
  personalListening: "",
  personalHelpful: "",
};

const defaultLessonFour = {
  step: "intro",
  solutionViewed: false,
  rulesConfirmed: false,
  role: "",
  productionStarted: false,
  midChecks: [],
  midFeedback: "",
  finalChecks: [],
  villageName: "",
  villagePride: "",
};

const defaultLessonFive = {
  step: "intro",
  presentationChecks: [],
  presentationStarted: false,
  impressiveIdea: "",
  comparisonLearning: "",
  changedThinking: "",
  futureView: "",
  contribution: "",
  growthId: "",
};

const defaultState = {
  teamName: "",
  currentLesson: 1,
  completedLessons: [false, false, false, false, false],
  badges: [],
  titles: [],
  progress: 0,
  lessonOneStep: 0,
  reflection: "",
  role: "",
  lessonTwo: { ...defaultLessonTwo },
  lessonThree: { ...defaultLessonThree },
  lessonFour: { ...defaultLessonFour },
  lessonFive: { ...defaultLessonFive },
};

let state = loadState();
let activeLessonId = 1;

const homeView = document.querySelector("#homeView");
const lessonView = document.querySelector("#lessonView");
const creditsView = document.querySelector("#creditsView");
const lessonCards = document.querySelector("#lessonCards");
const lookBackPanel = document.querySelector("#lookBackPanel");
const creditsPanel = document.querySelector("#creditsPanel");
const progressPercent = document.querySelector("#progressPercent");
const progressFill = document.querySelector("#progressFill");
const currentLessonText = document.querySelector("#currentLessonText");
const badgeList = document.querySelector("#badgeList");
const titleList = document.querySelector("#titleList");
const teamNameDisplay = document.querySelector("#teamNameDisplay");
const missionPanel = document.querySelector("#missionPanel");
const stepList = document.querySelector("#stepList");
const toast = document.querySelector("#toast");
const missionPill = document.querySelector(".mission-pill");
const missionTitle = document.querySelector(".mission-steps h2");

document.querySelector("#saveButton").addEventListener("click", () => {
  saveState();
  showToast("진행 상황을 저장했습니다.");
});

document.querySelector("#resetButton").addEventListener("click", () => {
  const shouldReset = window.confirm("저장된 진행 상황을 모두 지우고 처음부터 다시 시작할까요?");
  if (!shouldReset) return;
  localStorage.removeItem(STORAGE_KEY);
  state = createDefaultState();
  activeLessonId = 1;
  render();
  showToast("처음 상태로 돌아왔습니다.");
});

document.querySelector("#backHomeButton").addEventListener("click", showHome);
document.querySelector("#restartLessonButton").addEventListener("click", restartActiveLesson);

function createDefaultState() {
  return {
    ...defaultState,
    completedLessons: [...defaultState.completedLessons],
    badges: [],
    titles: [],
    lessonTwo: createDefaultLessonTwo(),
    lessonThree: createDefaultLessonThree(),
    lessonFour: createDefaultLessonFour(),
    lessonFive: createDefaultLessonFive(),
  };
}

function createDefaultLessonTwo() {
  return { ...defaultLessonTwo, player: { ...defaultLessonTwo.player }, collectedClues: [], sourceChecklist: [] };
}

function createDefaultLessonThree() {
  return { ...defaultLessonThree };
}

function createDefaultLessonFour() {
  return { ...defaultLessonFour, midChecks: [], finalChecks: [] };
}

function createDefaultLessonFive() {
  return { ...defaultLessonFive, presentationChecks: [] };
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return createDefaultState();

  try {
    const parsed = JSON.parse(saved);
    return {
      ...defaultState,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.slice(0, 5).concat(defaultState.completedLessons).slice(0, 5)
        : [...defaultState.completedLessons],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      titles: Array.isArray(parsed.titles) ? parsed.titles : [],
      lessonTwo: {
        ...defaultLessonTwo,
        ...(parsed.lessonTwo || {}),
        collectedClues: Array.isArray(parsed.lessonTwo?.collectedClues) ? parsed.lessonTwo.collectedClues : [],
        sourceChecklist: Array.isArray(parsed.lessonTwo?.sourceChecklist) ? parsed.lessonTwo.sourceChecklist : [],
        player: { ...defaultLessonTwo.player, ...(parsed.lessonTwo?.player || {}) },
      },
      lessonThree: {
        ...defaultLessonThree,
        ...(parsed.lessonThree || {}),
      },
      lessonFour: {
        ...defaultLessonFour,
        ...(parsed.lessonFour || {}),
        midChecks: Array.isArray(parsed.lessonFour?.midChecks) ? parsed.lessonFour.midChecks : [],
        finalChecks: Array.isArray(parsed.lessonFour?.finalChecks) ? parsed.lessonFour.finalChecks : [],
      },
      lessonFive: {
        ...defaultLessonFive,
        ...(parsed.lessonFive || {}),
        presentationChecks: Array.isArray(parsed.lessonFive?.presentationChecks)
          ? parsed.lessonFive.presentationChecks
          : [],
      },
    };
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  state.progress = calculateProgress();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderDashboard();
}

function calculateProgress() {
  return Math.min(
    100,
      calculateLessonOneProgress() +
      calculateLessonTwoProgress() +
      calculateLessonThreeProgress() +
      calculateLessonFourProgress() +
      calculateLessonFiveProgress()
  );
}

function calculateLessonOneProgress() {
  if (state.completedLessons[0]) return 20;
  const pointsByStep = [0, 3, 6, 9, 12, 15, 18, 20];
  return pointsByStep[Math.min(state.lessonOneStep, pointsByStep.length - 1)] || 0;
}

function calculateLessonTwoProgress() {
  if (state.completedLessons[1]) return 20;

  let progress = 0;
  if (state.lessonTwo.step !== "intro" || state.lessonTwo.collectedClues.length > 0) progress += 2;
  progress += Math.min(state.lessonTwo.collectedClues.length, 5) * 2;
  if (state.lessonTwo.perspectiveId) progress += 2;
  if (state.lessonTwo.rulesConfirmed) progress += 2;
  if (state.lessonTwo.missionStarted) progress += 1;
  if (state.lessonTwo.journalNew && state.lessonTwo.journalImportant && hasCompletedSourceChecklist()) progress += 1;

  return Math.min(19, progress);
}

function calculateLessonThreeProgress() {
  if (state.completedLessons[2]) return 20;
  if (!state.completedLessons[1]) return 0;

  let progress = 0;
  if (state.lessonThree.step !== "intro") progress += 2;
  if (state.lessonThree.perspectiveViewed) progress += 3;
  if (state.lessonThree.rulesConfirmed) progress += 3;
  if (state.lessonThree.meetingStarted) progress += 3;
  if (state.lessonThree.groupProblem && state.lessonThree.groupSolution) progress += 4;
  if (state.lessonThree.personalListening && state.lessonThree.personalHelpful) progress += 4;

  return Math.min(19, progress);
}

function calculateLessonFourProgress() {
  if (state.completedLessons[3]) return 20;
  if (!state.completedLessons[2]) return 0;

  let progress = 0;
  if (state.lessonFour.step !== "intro") progress += 2;
  if (state.lessonFour.solutionViewed) progress += 2;
  if (state.lessonFour.rulesConfirmed) progress += 3;
  if (state.lessonFour.role) progress += 3;
  if (state.lessonFour.productionStarted) progress += 3;
  if (hasCompletedMidFeedback()) progress += 4;
  if (hasCompletedFinalDesignCheck()) progress += 4;

  return Math.min(19, progress);
}

function calculateLessonFiveProgress() {
  if (state.completedLessons[4]) return 20;
  if (!state.completedLessons[3]) return 0;

  let progress = 0;
  if (state.lessonFive.step !== "intro") progress += 2;
  if (hasCompletedPresentationCheck()) progress += 3;
  if (state.lessonFive.presentationStarted) progress += 3;
  if (state.lessonFive.impressiveIdea && state.lessonFive.comparisonLearning) progress += 4;
  if (state.lessonFive.changedThinking && state.lessonFive.futureView && state.lessonFive.contribution) progress += 4;
  if (state.lessonFive.growthId) progress += 3;

  return Math.min(19, progress);
}

function render() {
  state.progress = calculateProgress();
  renderDashboard();
  renderLessonCards();
  renderLookBackPanel();
  if (lessonView.classList.contains("active")) {
    renderActiveMission();
  }
  if (creditsView.classList.contains("active")) {
    renderCredits();
  }
}

function renderDashboard() {
  progressPercent.textContent = state.progress;
  progressFill.style.width = `${state.progress}%`;
  teamNameDisplay.textContent = state.teamName || "아직 정하지 않음";

  const nextOpenLesson = lessons.find((lesson) => isLessonOpen(lesson.id) && !isLessonCompleted(lesson.id));
  currentLessonText.textContent = nextOpenLesson
    ? `새로운 임무가 열렸습니다!\n${nextOpenLesson.id}단계에 도전해 보세요.`
    : "모든 차시를 완료했습니다.";

  renderTokens(badgeList, state.badges, "아직 보관함에 배지가 없어요.");
  renderTokens(titleList, state.titles, "아직 보관함에 칭호가 없어요.");
}

function renderTokens(target, items, emptyText) {
  target.innerHTML = "";
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-token";
    empty.textContent = emptyText;
    target.append(empty);
    return;
  }

  items.forEach((item) => {
    const token = document.createElement("span");
    token.className = "token";
    token.textContent = item;
    target.append(token);
  });
}

function renderLessonCards() {
  lessonCards.innerHTML = "";
  lessons.forEach((lesson) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "lesson-card";
    card.dataset.lesson = String(lesson.id);
    card.setAttribute("aria-label", `${lesson.id}단계 ${lesson.title} ${getLessonStatusText(lesson.id)}`);

    if (isLessonCompleted(lesson.id)) card.classList.add("completed");
    if (!isLessonOpen(lesson.id)) card.classList.add("locked");

    card.innerHTML = `
      <span class="lesson-number">${lesson.id}</span>
      <div>
        <h3>${lesson.emoji} ${lesson.id}단계</h3>
        <p>${lesson.title}</p>
      </div>
      <span class="lesson-status">${getLessonStatusText(lesson.id)}</span>
    `;

    card.addEventListener("click", () => handleLessonClick(lesson.id));
    lessonCards.append(card);
  });
}

function renderLookBackPanel() {
  if (!isLessonCompleted(5)) {
    lookBackPanel.hidden = true;
    lookBackPanel.innerHTML = "";
    return;
  }

  lookBackPanel.hidden = false;
  lookBackPanel.innerHTML = `
    <div class="lookback-card">
      <div>
        <p class="eyebrow">✨ 해금된 기록</p>
        <h2>설계단의 여정을 다시 볼 수 있어요.</h2>
      </div>
      <button id="showCreditsButton" class="primary-button" type="button">🎬 설계단 돌아보기</button>
    </div>
  `;

  document.querySelector("#showCreditsButton").addEventListener("click", showCredits);
}

function isLessonCompleted(id) {
  return Boolean(state.completedLessons[id - 1]);
}

function isLessonOpen(id) {
  return id === 1 || isLessonCompleted(id - 1);
}

function getLessonStatusText(id) {
  if (isLessonCompleted(id)) return "✅ 완료";
  if (isLessonOpen(id)) return "🔓 시작하기";
  return "🔒 잠김";
}

function handleLessonClick(id) {
  if (!isLessonOpen(id)) {
    showToast("이전 차시를 완료해야 입장할 수 있습니다.");
    return;
  }

  if (id === 1) {
    showLesson(1);
    return;
  }

  if (id === 2) {
    showLesson(2);
    return;
  }

  if (id === 3) {
    showLesson(3);
    return;
  }

  if (id === 4) {
    showLesson(4);
    return;
  }

  if (id === 5) {
    showLesson(5);
    return;
  }

  showToast("이 단계는 아직 카드만 준비되어 있습니다.");
}

function showHome() {
  lessonView.classList.remove("active");
  creditsView.classList.remove("active");
  homeView.classList.add("active");
  render();
}

function showCredits() {
  homeView.classList.remove("active");
  lessonView.classList.remove("active");
  creditsView.classList.add("active");
  renderCredits();
}

function restartActiveLesson() {
  const lesson = lessons.find((item) => item.id === activeLessonId);
  const shouldRestart = window.confirm(`${lesson?.id || ""}단계를 처음부터 다시 시작할까요?`);
  if (!shouldRestart) return;

  state.completedLessons[activeLessonId - 1] = false;

  if (activeLessonId === 1) {
    state.lessonOneStep = 0;
    state.reflection = "";
    state.role = "";
  }

  if (activeLessonId === 2) {
    state.lessonTwo = createDefaultLessonTwo();
  }

  if (activeLessonId === 3) {
    state.lessonThree = createDefaultLessonThree();
  }

  if (activeLessonId === 4) {
    state.lessonFour = createDefaultLessonFour();
  }

  if (activeLessonId === 5) {
    state.lessonFive = createDefaultLessonFive();
  }

  state.currentLesson = Math.min(state.currentLesson, activeLessonId);
  saveState();
  renderLessonCards();
  renderActiveMission();
  showToast(`${activeLessonId}단계를 처음부터 다시 시작합니다.`);
}

function showLesson(id) {
  activeLessonId = id;
  homeView.classList.remove("active");
  creditsView.classList.remove("active");
  lessonView.classList.add("active");

  if (id === 2 && state.lessonTwo.missionStarted && !isLessonCompleted(2)) {
    state.lessonTwo.step = "journal";
    saveState();
  }

  if (id === 3 && state.lessonThree.meetingStarted && state.lessonThree.step === "mission" && !isLessonCompleted(3)) {
    state.lessonThree.step = "groupRecord";
    saveState();
  }

  if (id === 4 && state.lessonFour.productionStarted && state.lessonFour.step === "mission" && !isLessonCompleted(4)) {
    state.lessonFour.step = "midFeedback";
    saveState();
  }

  if (id === 4 && hasCompletedMidFeedback() && state.lessonFour.step === "midFeedback" && !isLessonCompleted(4)) {
    state.lessonFour.step = "finalCheck";
    saveState();
  }

  if (id === 5 && state.lessonFive.presentationStarted && state.lessonFive.step === "mission" && !isLessonCompleted(5)) {
    state.lessonFive.step = "postRecord";
    saveState();
  }

  renderActiveMission();
}

function renderActiveMission() {
  if (activeLessonId === 1) {
    missionPill.textContent = "1단계";
    missionTitle.textContent = "🏅 설계단 입단 시험";
    renderStepList(lessonOneSteps, getLessonOneDisplayStepIndex());
    renderLessonOneStep();
    return;
  }

  if (activeLessonId === 2) {
    missionPill.textContent = "2단계";
    missionTitle.textContent = "🔎 전문가 조사 임무";
    renderStepList(lessonTwoSteps, getLessonTwoDisplayStepIndex());
    renderLessonTwoStep();
    return;
  }

  if (activeLessonId === 3) {
    missionPill.textContent = "3단계";
    missionTitle.textContent = "🏛 해결 회의";
    renderStepList(lessonThreeSteps, getLessonThreeDisplayStepIndex());
    renderLessonThreeStep();
    return;
  }

  if (activeLessonId === 4) {
    missionPill.textContent = "4단계";
    missionTitle.textContent = "🏗️ 마을 건설 작전";
    renderStepList(lessonFourSteps, getLessonFourDisplayStepIndex());
    renderLessonFourStep();
    return;
  }

  missionPill.textContent = "5단계";
  missionTitle.textContent = "🏆 최종 인증";
  renderStepList(lessonFiveSteps, getLessonFiveDisplayStepIndex());
  renderLessonFiveStep();
}

function renderStepList(steps, activeStepIndex) {
  stepList.innerHTML = "";
  steps.forEach((step, index) => {
    const item = document.createElement("li");
    item.textContent = index < activeStepIndex ? `✅ ${step}` : step;
    if (index === activeStepIndex) item.classList.add("active");
    if (index < activeStepIndex) item.classList.add("done");
    stepList.append(item);
  });
}

function getLessonOneDisplayStepIndex() {
  if (state.lessonOneStep <= 1) return 0;
  if (state.lessonOneStep === 2) return 1;
  if (state.lessonOneStep === 3) return 2;
  if (state.lessonOneStep === 4) return 3;
  if (state.lessonOneStep === 5) return 4;
  if (state.lessonOneStep === 6) return 5;
  return 6;
}

function getLessonTwoDisplayStepIndex() {
  const order = ["intro", "explore", "report", "perspective", "selected", "rules", "mission", "journal", "complete"];
  const step = isLessonCompleted(2) ? "complete" : state.lessonTwo.step;
  const index = order.indexOf(step);
  if (index <= 1) return index;
  if (index === 2) return 2;
  if (index === 3) return 3;
  if (index === 4 || index === 5) return 4;
  if (index === 6) return 5;
  if (index === 7) return 6;
  return 7;
}

function getLessonThreeDisplayStepIndex() {
  const order = ["intro", "perspective", "rules", "mission", "groupRecord", "reflection", "complete"];
  const step = isLessonCompleted(3) ? "complete" : state.lessonThree.step;
  const index = order.indexOf(step);
  return index >= 0 ? index : 0;
}

function getLessonFourDisplayStepIndex() {
  const order = ["intro", "solution", "rules", "role", "mission", "midFeedback", "finalCheck", "complete"];
  const step = isLessonCompleted(4) ? "complete" : state.lessonFour.step;
  const index = order.indexOf(step);
  return index >= 0 ? index : 0;
}

function getLessonFiveDisplayStepIndex() {
  const order = ["intro", "prep", "mission", "postRecord", "reflection", "growth", "certification", "complete", "records"];
  const step = state.lessonFive.step;
  if (isLessonCompleted(5) && step !== "records") return 7;
  const index = order.indexOf(step);
  return index >= 0 ? Math.min(index, 7) : 0;
}

function renderLessonOneStep() {
  if (state.lessonOneStep === 0) {
    missionPanel.innerHTML = `
      <h2>프롤로그</h2>
      <div class="story-box">
        <p>최근 우리 마을에서는 여러 주민들이 불편함을 겪고 있습니다.<br>
        하지만 이상한 점이 있습니다.<br>
        어떤 사람은 괜찮다고 말하지만, 어떤 사람은 같은 장소에서 큰 불편을 겪고 있습니다.<br>
        과연 무슨 일이 일어나고 있는 걸까요?</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" data-next-one>주민 사례 조사하기</button>
      </div>
    `;
  } else if (state.lessonOneStep >= 1 && state.lessonOneStep <= 3) {
    renderCaseStep(state.lessonOneStep - 1);
    return;
  } else if (state.lessonOneStep === 4) {
    missionPanel.innerHTML = `
      <h2>조사 결과</h2>
      <div class="result-box">
        <p>문제는 주민들에게 있는 것이 아니라, 모두를 고려하지 못한 공간에 있었습니다.</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" data-next-one>입단 후보생 확인하기</button>
      </div>
    `;
  } else if (state.lessonOneStep === 5) {
    addUnique(state.titles, "마을 설계단 후보생");
    saveState();
    missionPanel.innerHTML = `
      <h2>🎖 후보생 인증</h2>
      <div class="reward-box">
        <p><strong>축하합니다!</strong></p>
        <p>여러분은 다양한 주민의 입장에서 문제를 바라보고 원인을 찾아냈습니다.</p>
        <p>이제 다(多)가치 마을 설계단 후보생으로 인정받았습니다.</p>
        <div class="quest-reward">
          <span>🏅 획득 칭호</span>
          <strong>마을 설계단 후보생</strong>
        </div>
        <p class="return-note">선생님과 수업을 마치고 다시 돌아와 주세요!</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" data-next-one>📝 설계단 일지 작성하기</button>
      </div>
    `;
  } else if (state.lessonOneStep === 6) {
    renderWrapUpForm();
    return;
  } else {
    missionPanel.innerHTML = `
      <h2>🏆 입단 완료</h2>
      <div class="reward-box">
        <p><strong>축하합니다!</strong></p>
        <p>여러분은 설계단 입단 시험을 통과했습니다.</p>
        <div class="quest-reward">
          <span>🏅 획득 칭호</span>
          <strong>마을 설계단</strong>
        </div>
        <div class="quest-reward">
          <span>⭐ 획득 배지</span>
          <strong>첫걸음 배지</strong>
        </div>
        <p>새로운 임무가 열렸습니다.</p>
        <p class="unlock-line">🔓 2단계 : 전문가 조사 임무</p>
        <p>지금부터 여러분은 각 주민의 입장에서 마을을 조사하게 됩니다.</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" data-home>진행판에서 확인하기</button>
      </div>
    `;
  }

  bindPanelButtons();
  renderDashboard();
  renderStepList(lessonOneSteps, getLessonOneDisplayStepIndex());
}

function renderCaseStep(caseIndex) {
  const currentCase = cases[caseIndex];
  const shuffledChoices = shuffleChoices(currentCase.choices);
  missionPanel.innerHTML = `
    <h2>${currentCase.title}</h2>
    <div class="story-box">
      <div class="case-icon">${currentCase.icon}</div>
      <p>“${currentCase.quote}”</p>
    </div>
    <h3>${currentCase.question}</h3>
    <div class="choice-grid">
      ${shuffledChoices
        .map(
          (choice) =>
            `<button class="choice-button" type="button" data-answer-id="${choice.answerId}" data-correct="${choice.isCorrect}">${choice.text}</button>`
        )
        .join("")}
    </div>
    <p id="feedback" class="feedback"></p>
    <div class="mission-actions">
      <button id="caseNextButton" class="primary-button" type="button" disabled>다음으로</button>
    </div>
  `;

  const feedback = document.querySelector("#feedback");
  const nextButton = document.querySelector("#caseNextButton");

  document.querySelectorAll("[data-answer-id]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-answer-id]").forEach((item) => {
        item.classList.remove("selected", "wrong");
      });

      const isCorrect = button.dataset.correct === "true";
      if (isCorrect) {
        button.classList.add("selected");
        feedback.textContent = "맞아요. 공간과 시설은 여러 사람을 함께 생각하며 만들어야 해요.";
        nextButton.disabled = false;
      } else {
        button.classList.add("wrong");
        feedback.textContent = "다시 생각해 볼까요? 주민보다 공간의 문제에 주목해 보세요.";
        nextButton.disabled = true;
      }
    });
  });

  nextButton.addEventListener("click", goNextLessonOneStep);
  renderStepList(lessonOneSteps, getLessonOneDisplayStepIndex());
}

function renderWrapUpForm() {
  missionPanel.innerHTML = `
    <h2>📝 설계단 일지</h2>
    <p class="quiet-text">오늘 조사하면서 가장 기억에 남았던 점은 무엇인가요?</p>
    <p class="quiet-text">앞으로 여러분은 다(多)가치 마을 설계단의 일원으로 활동하게 됩니다.</p>
    <div class="form-grid">
      <div class="field">
        <label for="reflectionInput">오늘 무엇을 알게 되었나요?</label>
        <input id="reflectionInput" type="text" maxlength="60" value="${escapeHtml(state.reflection)}" placeholder="예: 모두를 고려한 공간이 필요해요." />
      </div>
      <div class="field">
        <label for="teamNameInput">우리 모둠 이름</label>
        <input id="teamNameInput" type="text" maxlength="24" value="${escapeHtml(state.teamName)}" placeholder="예: 다가치 탐험대" />
      </div>
      <div class="field">
        <label for="roleSelect">내 역할 선택</label>
        <select id="roleSelect">
          <option value="">역할을 선택하세요</option>
          ${["기록 담당", "발표 담당", "자료 조사 담당", "시간 관리 담당"]
            .map((role) => `<option value="${role}" ${state.role === role ? "selected" : ""}>${role}</option>`)
            .join("")}
        </select>
      </div>
    </div>
    <div class="mission-actions">
      <button id="completeLessonButton" class="primary-button" type="button">1차시 완료하기</button>
    </div>
  `;

  document.querySelector("#completeLessonButton").addEventListener("click", () => {
    const reflection = document.querySelector("#reflectionInput").value.trim();
    const teamName = document.querySelector("#teamNameInput").value.trim();
    const role = document.querySelector("#roleSelect").value;

    if (!reflection || !teamName || !role) {
      showToast("마무리 입력, 모둠 이름, 역할을 모두 입력해 주세요.");
      return;
    }

    state.reflection = reflection;
    state.teamName = teamName;
    state.role = role;
    completeLessonOne();
  });

  renderStepList(lessonOneSteps, getLessonOneDisplayStepIndex());
}

function completeLessonOne() {
  state.completedLessons[0] = true;
  state.currentLesson = 2;
  state.lessonOneStep = 7;
  addUnique(state.badges, "첫걸음 배지");
  addUnique(state.titles, "마을 설계단");
  saveState();
  renderLessonOneStep();
  showToast("1차시 완료! 2차시가 해금되었습니다.");
}

function renderLessonTwoStep() {
  const step = isLessonCompleted(2) ? "complete" : state.lessonTwo.step;

  if (step === "intro") {
    missionPanel.innerHTML = `
      <h2>📨 설계단 본부 긴급 임무</h2>
      <div class="story-box quest-brief">
        <p>다(多)가치 마을 곳곳에서 주민들의 제보가 도착했습니다.</p>
        <p>하지만 제보는 마을 곳곳에 흩어져 있어 아직 전체 상황을 파악하지 못하고 있습니다.</p>
        <p>마을을 탐색하며 주민들의 목소리가 담긴 단서 5개를 모두 찾아보세요.</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" data-lesson-two-step="explore">마을 탐색 시작</button>
      </div>
    `;
    bindLessonTwoButtons();
    return;
  }

  if (step === "explore") {
    renderExploreScreen();
    return;
  }

  if (step === "report") {
    missionPanel.innerHTML = `
      <h2>📋 주민 제보 수집 완료</h2>
      <div class="result-box">
        <p>총 5개의 주민 제보를 모두 수집했습니다.</p>
        <p>이제 모둠원과 상의하여<br>각자 한 명의 주민 관점을 선택하세요.</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" data-lesson-two-step="perspective">주민 관점 선택하기</button>
      </div>
    `;
    bindLessonTwoButtons();
    return;
  }

  if (step === "perspective") {
    renderPerspectiveSelection();
    return;
  }

  if (step === "selected") {
    renderPerspectiveComplete();
    return;
  }

  if (step === "rules") {
    renderInvestigationRules();
    return;
  }

  if (step === "mission") {
    renderInvestigationMission();
    return;
  }

  if (step === "journal") {
    renderLessonTwoJournal();
    return;
  }

  renderLessonTwoComplete();
}

function renderExploreScreen() {
  const collected = state.lessonTwo.collectedClues;
  const activeClue = residentClues.find((clue) => clue.id === state.lessonTwo.activeClueId);
  const player = state.lessonTwo.player;

  missionPanel.innerHTML = `
    <h2>🧭 다(多)가치 마을 탐색</h2>
    <div class="explore-layout">
      <div>
        <div class="village-map" tabindex="0" aria-label="다가치 마을 탐색 지도">
          <div class="map-path main-road"></div>
          <div class="map-path market-road"></div>
          <div class="map-path river-road"></div>
          <div class="map-path school-alley"></div>
          <div class="map-path library-alley"></div>
          <div class="map-path home-alley"></div>
          <div class="map-plaza">광장</div>
          <div class="mini-park">작은 공원</div>
          <div class="player" style="left:${player.x}%; top:${player.y}%;" aria-label="학생 캐릭터">🧑‍🎒</div>
          ${mapObjects
            .map((object) => {
              const collectedClass =
                object.kind === "clue" && collected.includes(object.clueId) ? " collected" : "";
              const visibleKind = object.kind === "clue" ? "object" : object.kind;
              return `<button class="map-object ${visibleKind}${collectedClass}" type="button" style="left:${object.x}%; top:${object.y}%;" data-object-id="${object.id}" aria-label="${object.label}">
                <span>${object.icon}</span>
                <small>${object.label}</small>
              </button>`;
            })
            .join("")}
        </div>
        <div class="move-pad" aria-label="이동 버튼">
          <button type="button" data-move="up">▲</button>
          <div>
            <button type="button" data-move="left">◀</button>
            <button type="button" data-move="down">▼</button>
            <button type="button" data-move="right">▶</button>
          </div>
        </div>
      </div>
      <aside class="clue-panel">
        <h3>📩 수집한 단서 ${collected.length} / 5</h3>
        <div class="collected-list">
          ${renderCollectedClues()}
        </div>
        <p class="map-feedback">${escapeHtml(state.lessonTwo.feedback || "마을 곳곳의 물건과 쪽지를 눌러 단서를 찾아보세요.")}</p>
      </aside>
    </div>
    ${activeClue ? renderClueDiscovery(activeClue) : ""}
    ${
      collected.length === residentClues.length
        ? `<div class="mission-actions"><button class="primary-button" type="button" data-lesson-two-step="report">수집 완료 보고하기</button></div>`
        : ""
    }
  `;

  bindExploreControls();
  bindLessonTwoButtons();
}

function renderCollectedClues() {
  if (!state.lessonTwo.collectedClues.length) {
    return `<p class="empty-token">아직 수집한 단서가 없습니다.</p>`;
  }

  return state.lessonTwo.collectedClues
    .map((id) => {
      const clue = residentClues.find((item) => item.id === id);
      return `<span class="clue-chip">${clue.icon} ${clue.name}</span>`;
    })
    .join("");
}

function renderClueDiscovery(clue) {
  return `
    <div class="clue-discovery">
      <h3>📩 단서 발견!</h3>
      <p><strong>${clue.icon} ${clue.label}</strong></p>
      <p>${clue.message}</p>
      <button class="primary-button" type="button" data-collect-clue="${clue.id}">단서 수집</button>
    </div>
  `;
}

function bindExploreControls() {
  missionPanel.querySelectorAll("[data-object-id]").forEach((button) => {
    button.addEventListener("click", () => handleMapObject(button.dataset.objectId));
  });

  missionPanel.querySelectorAll("[data-move]").forEach((button) => {
    button.addEventListener("click", () => movePlayer(button.dataset.move));
  });

  const map = missionPanel.querySelector(".village-map");
  map.addEventListener("keydown", (event) => {
    const directions = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right",
    };
    if (!directions[event.key]) return;
    event.preventDefault();
    movePlayer(directions[event.key]);
  });

  missionPanel.querySelectorAll("[data-collect-clue]").forEach((button) => {
    button.addEventListener("click", () => collectClue(button.dataset.collectClue));
  });
}

function handleMapObject(objectId) {
  const object = mapObjects.find((item) => item.id === objectId);
  if (!object) return;

  if (!isPlayerNearObject(object)) {
    state.lessonTwo.activeClueId = "";
    state.lessonTwo.feedback = "가까이 가서 확인해보세요.";
    saveState();
    renderExploreScreen();
    return;
  }

  if (object.kind === "clue") {
    if (state.lessonTwo.collectedClues.includes(object.clueId)) {
      state.lessonTwo.feedback = "이미 수집한 주민 제보입니다. 다른 단서를 찾아보세요.";
      state.lessonTwo.activeClueId = "";
    } else {
      state.lessonTwo.activeClueId = object.clueId;
      state.lessonTwo.feedback = "수상한 쪽지에서 주민의 목소리가 들려옵니다.";
    }
  } else {
    state.lessonTwo.activeClueId = "";
    state.lessonTwo.feedback = getRandomObjectMessage();
  }

  saveState();
  renderExploreScreen();
}

function isPlayerNearObject(object) {
  const player = state.lessonTwo.player;
  const distance = Math.hypot(player.x - object.x, player.y - object.y);
  return distance <= 16;
}

function collectClue(clueId) {
  if (!state.lessonTwo.collectedClues.includes(clueId)) {
    state.lessonTwo.collectedClues.push(clueId);
  }
  state.lessonTwo.activeClueId = "";
  state.lessonTwo.feedback =
    state.lessonTwo.collectedClues.length === residentClues.length
      ? "모든 주민 제보를 수집했습니다. 본부에 보고하세요!"
      : "단서를 수집했습니다. 남은 주민 제보를 계속 찾아보세요.";
  saveState();
  renderExploreScreen();
}

function movePlayer(direction) {
  const next = { ...state.lessonTwo.player };
  const amount = 7;
  if (direction === "up") next.y -= amount;
  if (direction === "down") next.y += amount;
  if (direction === "left") next.x -= amount;
  if (direction === "right") next.x += amount;
  next.x = Math.max(5, Math.min(94, next.x));
  next.y = Math.max(7, Math.min(91, next.y));
  state.lessonTwo.player = next;
  saveState();
  renderExploreScreen();
}

function renderPerspectiveSelection() {
  missionPanel.innerHTML = `
    <h2>🤝 주민 관점 선택</h2>
    <p class="quiet-text">모둠원과 상의하여<br>각자 하나의 주민 관점을 선택하세요.</p>
    <div class="perspective-grid">
      ${perspectives
        .map(
          (perspective) => `
            <button class="perspective-card" type="button" data-perspective-id="${perspective.id}">
              <strong>${perspective.icon} ${perspective.title}</strong>
              <span>${perspective.description}</span>
            </button>
          `
        )
        .join("")}
    </div>
  `;

  missionPanel.querySelectorAll("[data-perspective-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lessonTwo.perspectiveId = button.dataset.perspectiveId;
      state.lessonTwo.step = "selected";
      saveState();
      renderActiveMission();
    });
  });
}

function renderPerspectiveComplete() {
  const perspective = getSelectedPerspective();
  addUnique(state.badges, perspective.title);
  saveState();

  missionPanel.innerHTML = `
    <h2>🏅 관점 선택 완료</h2>
    <div class="reward-box">
      <p>당신은</p>
      <div class="quest-reward">
        <strong>${perspective.icon} ${perspective.title}</strong>
      </div>
      <p>관점을 선택했습니다.</p>
      <div class="quest-reward">
        <span>⭐ 획득 배지</span>
        <strong>${perspective.title}</strong>
      </div>
      <p class="quiet-text">${perspective.missionLine}</p>
    </div>
    <div class="mission-actions">
      <button class="primary-button" type="button" data-lesson-two-step="rules">조사단 규칙 확인하기</button>
    </div>
  `;

  bindLessonTwoButtons();
}

function renderInvestigationRules() {
  missionPanel.innerHTML = `
    <h2>🛡️ 조사단 규칙 확인</h2>
    <div class="story-box">
      <p>조사단원은 안전하게 탐색해야 합니다.</p>
      <p>임무를 시작하기 전에 다음 규칙을 확인하세요.</p>
      <ul class="rule-list">
        <li>🔒 개인정보를 입력하지 않기</li>
        <li>🔑 구글 계정(아이디, 비밀번호)을 친구와 공유하지 않기</li>
        <li>📚 출처가 분명한 자료만 사용하기</li>
        <li>⚠️ 의심스러운 광고나 링크는 누르지 않기</li>
        <li>🚫 로그인이 필요한 사이트는 사용하지 않기</li>
      </ul>
      <p class="return-note">🛡️ 안전한 조사단만이 모두를 위한 마을을 만들 수 있습니다.</p>
      <label class="rule-check">
        <input id="rulesConfirmInput" type="checkbox" ${state.lessonTwo.rulesConfirmed ? "checked" : ""} />
        <span>규칙을 모두 확인했습니다.</span>
      </label>
    </div>
    <div class="mission-actions">
      <button id="rulesStartButton" class="primary-button" type="button" ${
        state.lessonTwo.rulesConfirmed ? "" : "disabled"
      }>임무 시작</button>
    </div>
  `;

  const checkbox = document.querySelector("#rulesConfirmInput");
  const startButton = document.querySelector("#rulesStartButton");
  checkbox.addEventListener("change", () => {
    state.lessonTwo.rulesConfirmed = checkbox.checked;
    saveState();
    startButton.disabled = !checkbox.checked;
  });

  startButton.addEventListener("click", () => {
    if (!state.lessonTwo.rulesConfirmed) return;
    state.lessonTwo.step = "mission";
    saveState();
    renderActiveMission();
  });
}

function renderInvestigationMission() {
  missionPanel.innerHTML = `
    <h2>🎯 오늘의 조사 임무</h2>
    <div class="story-box">
      <p>이제 임무를 확인한 뒤 선생님, 친구들과 실제 조사 활동을 시작하세요.</p>
      <h3>오늘의 임무</h3>
      <ol class="quest-list">
        <li>내가 선택한 주민의 입장에서 생각하기</li>
        <li>불편한 점 3가지 이상 조사하기</li>
        <li>해결 아이디어 1가지 이상 생각하기</li>
        <li>조사 내용을 구글 독스에 정리하기</li>
      </ol>
    </div>
    <div class="mission-actions">
      <button id="startInvestigationButton" class="primary-button" type="button">임무 시작</button>
    </div>
  `;

  document.querySelector("#startInvestigationButton").addEventListener("click", () => {
    state.lessonTwo.missionStarted = true;
    saveState();
    showToast("조사가 끝난 뒤 다시 접속하세요.");
  });
}

function renderLessonTwoJournal() {
  const isReady = canCompleteLessonTwoJournal();
  missionPanel.innerHTML = `
    <h2>📝 조사 일지</h2>
    <div class="form-grid">
      <div class="field">
        <label for="journalNewInput">오늘 조사하면서 가장 새롭게 알게 된 점은 무엇인가요?</label>
        <input id="journalNewInput" type="text" maxlength="80" value="${escapeHtml(state.lessonTwo.journalNew)}" placeholder="예: 같은 장소도 사람마다 다르게 느낄 수 있어요." />
      </div>
      <div class="field">
        <label for="journalImportantInput">내가 선택한 주민의 입장에서 가장 중요하다고 생각한 불편함은 무엇인가요?</label>
        <input id="journalImportantInput" type="text" maxlength="80" value="${escapeHtml(state.lessonTwo.journalImportant)}" placeholder="예: 안내 글씨가 작으면 길을 찾기 어려워요." />
      </div>
    </div>
    <div class="source-check-panel">
      <h3>🔎 출처와 안전 확인</h3>
      <p class="quiet-text">조사 자료를 공동 문서에 정리하기 전에 모두 확인하세요.</p>
      <div class="source-check-list">
        ${sourceChecklistItems
          .map(
            (item) => `
              <label class="source-check-item">
                <input type="checkbox" value="${item.id}" ${
                  state.lessonTwo.sourceChecklist.includes(item.id) ? "checked" : ""
                } />
                <span>${item.text}</span>
              </label>
            `
          )
          .join("")}
      </div>
    </div>
    <div class="mission-actions">
      <button id="completeLessonTwoButton" class="primary-button" type="button" ${
        isReady ? "" : "disabled"
      }>조사 임무 완료하기</button>
    </div>
  `;

  const journalNewInput = document.querySelector("#journalNewInput");
  const journalImportantInput = document.querySelector("#journalImportantInput");
  const completeButton = document.querySelector("#completeLessonTwoButton");

  const syncJournalState = () => {
    state.lessonTwo.journalNew = journalNewInput.value.trim();
    state.lessonTwo.journalImportant = journalImportantInput.value.trim();
    completeButton.disabled = !canCompleteLessonTwoJournal();
    saveState();
  };

  journalNewInput.addEventListener("input", syncJournalState);
  journalImportantInput.addEventListener("input", syncJournalState);

  missionPanel.querySelectorAll(".source-check-item input").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const checked = checkbox.checked;
      const id = checkbox.value;
      if (checked) {
        addUnique(state.lessonTwo.sourceChecklist, id);
      } else {
        state.lessonTwo.sourceChecklist = state.lessonTwo.sourceChecklist.filter((item) => item !== id);
      }
      completeButton.disabled = !canCompleteLessonTwoJournal();
      saveState();
    });
  });

  completeButton.addEventListener("click", () => {
    const journalNew = journalNewInput.value.trim();
    const journalImportant = journalImportantInput.value.trim();
    if (!journalNew || !journalImportant) {
      showToast("조사 일지 두 가지 질문에 모두 답해 주세요.");
      return;
    }
    if (!hasCompletedSourceChecklist()) {
      showToast("출처와 안전 확인 항목을 모두 체크해 주세요.");
      return;
    }

    state.lessonTwo.journalNew = journalNew;
    state.lessonTwo.journalImportant = journalImportant;
    completeLessonTwo();
  });
}

function renderLessonTwoComplete() {
  const perspective = getSelectedPerspective();
  missionPanel.innerHTML = `
    <h2>🏆 전문가 조사 임무 완료</h2>
    <div class="reward-box">
      <p>조사를 마쳤습니다.</p>
      <p>여러분은 주민의 입장에서 마을을 바라보는 힘을 키웠습니다.</p>
      <div class="quest-reward">
        <span>획득 칭호</span>
        <strong>🏅 전문가 조사단</strong>
      </div>
      <div class="quest-reward">
        <span>획득 배지</span>
        <strong>⭐ 전문가 배지</strong>
      </div>
      <div class="quest-reward">
        <span>선택한 주민 관점 배지</span>
        <strong>${perspective.icon} ${perspective.title}</strong>
      </div>
      <p class="unlock-line">🔓 3단계 : 해결 회의</p>
    </div>
    <div class="mission-actions">
      <button class="primary-button" type="button" data-home>진행판에서 확인하기</button>
    </div>
  `;

  bindPanelButtons();
  renderDashboard();
  renderStepList(lessonTwoSteps, getLessonTwoDisplayStepIndex());
}

function completeLessonTwo() {
  const perspective = getSelectedPerspective();
  state.completedLessons[1] = true;
  state.currentLesson = 3;
  state.lessonTwo.step = "complete";
  addUnique(state.titles, "전문가 조사단");
  addUnique(state.badges, "전문가 배지");
  addUnique(state.badges, perspective.title);
  saveState();
  renderLessonCards();
  renderActiveMission();
  showToast("2차시 완료! 3차시가 해금되었습니다.");
}

function renderLessonThreeStep() {
  const step = isLessonCompleted(3) ? "complete" : state.lessonThree.step;

  if (step === "intro") {
    missionPanel.innerHTML = `
      <h2>🏛 설계 회의 소집</h2>
      <div class="story-box meeting-brief">
        <p>전문가 조사단의 조사가 모두 완료되었습니다.</p>
        <p>이제 각 전문가는 조사 결과를 모둠 친구들에게 공유해야 합니다.</p>
        <p>모두가 함께 살아갈 수 있는 다(多)가치 마을을 만들기 위해<br>설계 회의를 시작합니다.</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" data-lesson-three-step="perspective">설계 회의 시작</button>
      </div>
    `;
    bindLessonThreeButtons();
    return;
  }

  if (step === "perspective") {
    renderLessonThreePerspective();
    return;
  }

  if (step === "rules") {
    renderMeetingRules();
    return;
  }

  if (step === "mission") {
    renderMeetingMission();
    return;
  }

  if (step === "groupRecord") {
    renderGroupMeetingRecord();
    return;
  }

  if (step === "reflection") {
    renderPersonalReflection();
    return;
  }

  renderLessonThreeComplete();
}

function renderLessonThreePerspective() {
  const perspective = getSelectedPerspectiveOrNull();

  if (!perspective) {
    missionPanel.innerHTML = `
      <h2>🧭 내 관점 확인</h2>
      <div class="result-box">
        <p>2차시에서 주민 관점을 먼저 선택해야 합니다.</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" id="goLessonTwoButton">2차시로 돌아가기</button>
      </div>
    `;
    document.querySelector("#goLessonTwoButton").addEventListener("click", () => showLesson(2));
    renderStepList(lessonThreeSteps, getLessonThreeDisplayStepIndex());
    return;
  }

  state.lessonThree.perspectiveViewed = true;
  saveState();
  const resident = residentClues.find((clue) => clue.id === perspective.id);
  missionPanel.innerHTML = `
    <h2>🧭 내 관점 확인</h2>
    <div class="meeting-focus-card">
      <strong>${perspective.icon} ${perspective.title}</strong>
      <p>오늘의 임무는<br>${resident ? resident.name : "주민"}의 입장에서 발견한 문제를<br>모둠원에게 설명하는 것입니다.</p>
    </div>
    <div class="mission-actions">
      <button class="primary-button" type="button" data-lesson-three-step="rules">설계 회의 규칙 확인하기</button>
    </div>
  `;
  bindLessonThreeButtons();
}

function renderMeetingRules() {
  missionPanel.innerHTML = `
    <h2>🤝 설계 회의 규칙</h2>
    <div class="story-box meeting-brief">
      <p>회의를 시작하기 전에<br>설계단의 약속을 확인하세요.</p>
      <ul class="rule-list">
        <li>👂 친구의 의견을 끝까지 듣기</li>
        <li>💬 내 생각을 분명하게 말하기</li>
        <li>🤝 서로의 의견을 존중하기</li>
        <li>❓ 궁금한 점은 질문하기</li>
        <li>🎯 모두가 동의할 수 있는 해결 방안 찾기</li>
      </ul>
      <p class="return-note">🏛 모두의 의견이 모일 때<br>더 좋은 마을이 만들어집니다.</p>
      <label class="rule-check">
        <input id="meetingRulesInput" type="checkbox" ${state.lessonThree.rulesConfirmed ? "checked" : ""} />
        <span>설계 회의 규칙을 확인했습니다.</span>
      </label>
    </div>
    <div class="mission-actions">
      <button id="meetingMissionButton" class="primary-button" type="button" ${
        state.lessonThree.rulesConfirmed ? "" : "disabled"
      }>임무 안내</button>
    </div>
  `;

  const checkbox = document.querySelector("#meetingRulesInput");
  const missionButton = document.querySelector("#meetingMissionButton");
  checkbox.addEventListener("change", () => {
    state.lessonThree.rulesConfirmed = checkbox.checked;
    saveState();
    missionButton.disabled = !checkbox.checked;
  });

  missionButton.addEventListener("click", () => {
    if (!state.lessonThree.rulesConfirmed) return;
    state.lessonThree.step = "mission";
    saveState();
    renderActiveMission();
  });
}

function renderMeetingMission() {
  missionPanel.innerHTML = `
    <h2>🎯 오늘의 회의 임무</h2>
    <div class="story-box meeting-brief">
      <p>이제 선생님, 친구들과 함께<br>모둠 설계 회의를 시작하세요.</p>
      <h3>오늘의 회의 임무</h3>
      <ol class="quest-list">
        <li>각자 조사한 내용을 모둠에 설명하기</li>
        <li>주민별 불편함을 분석하기</li>
        <li>해결 아이디어를 함께 모으기</li>
        <li>우리 모둠이 우선 해결할 문제 정하기</li>
        <li>해결 아이디어 정리하기</li>
      </ol>
    </div>
    <div class="mission-actions">
      <button id="startMeetingButton" class="primary-button" type="button">회의 시작</button>
    </div>
  `;

  document.querySelector("#startMeetingButton").addEventListener("click", () => {
    state.lessonThree.meetingStarted = true;
    saveState();
    showToast("회의가 끝난 뒤 다시 접속하세요.");
  });
}

function renderGroupMeetingRecord() {
  missionPanel.innerHTML = `
    <h2>📝 모둠 회의 기록</h2>
    <div class="form-grid">
      <div class="field">
        <label for="groupProblemInput">우리 모둠이 가장 중요하다고 생각한 문제는 무엇인가요?</label>
        <input id="groupProblemInput" type="text" maxlength="90" value="${escapeHtml(state.lessonThree.groupProblem)}" placeholder="예: 공공시설 안내가 모두에게 쉽지 않아요." />
      </div>
      <div class="field">
        <label for="groupSolutionInput">우리 모둠이 선택한 해결 방안은 무엇인가요?</label>
        <input id="groupSolutionInput" type="text" maxlength="90" value="${escapeHtml(state.lessonThree.groupSolution)}" placeholder="예: 쉬운 말과 그림이 있는 안내판을 만들어요." />
      </div>
    </div>
    <div class="mission-actions">
      <button id="goReflectionButton" class="primary-button" type="button">개인 성찰 작성하기</button>
    </div>
  `;

  document.querySelector("#goReflectionButton").addEventListener("click", () => {
    const groupProblem = document.querySelector("#groupProblemInput").value.trim();
    const groupSolution = document.querySelector("#groupSolutionInput").value.trim();
    if (!groupProblem || !groupSolution) {
      showToast("모둠 회의 기록 두 가지를 모두 입력해 주세요.");
      return;
    }

    state.lessonThree.groupProblem = groupProblem;
    state.lessonThree.groupSolution = groupSolution;
    state.lessonThree.step = "reflection";
    saveState();
    renderActiveMission();
  });
}

function renderPersonalReflection() {
  missionPanel.innerHTML = `
    <h2>🌱 오늘의 설계단 일지</h2>
    <div class="form-grid">
      <div class="field">
        <label for="personalListeningInput">오늘 토의에서 내가 친구의 의견을 듣고 조정한 부분은?</label>
        <input id="personalListeningInput" type="text" maxlength="90" value="${escapeHtml(state.lessonThree.personalListening)}" placeholder="예: 안내판 위치를 친구 의견에 맞춰 바꾸었어요." />
      </div>
      <div class="field">
        <label for="personalHelpfulInput">우리 모둠의 해결 방안이 여러 사람에게 도움이 되는 이유는?</label>
        <input id="personalHelpfulInput" type="text" maxlength="90" value="${escapeHtml(state.lessonThree.personalHelpful)}" placeholder="예: 글을 읽기 어려운 사람도 그림으로 이해할 수 있어요." />
      </div>
    </div>
    <div class="mission-actions">
      <button id="completeLessonThreeButton" class="primary-button" type="button">설계 회의 완료하기</button>
    </div>
  `;

  document.querySelector("#completeLessonThreeButton").addEventListener("click", () => {
    const personalListening = document.querySelector("#personalListeningInput").value.trim();
    const personalHelpful = document.querySelector("#personalHelpfulInput").value.trim();
    if (!personalListening || !personalHelpful) {
      showToast("개인 성찰 두 가지를 모두 입력해 주세요.");
      return;
    }

    state.lessonThree.personalListening = personalListening;
    state.lessonThree.personalHelpful = personalHelpful;
    completeLessonThree();
  });
}

function renderLessonThreeComplete() {
  missionPanel.innerHTML = `
    <h2>🏆 설계 회의 완료</h2>
    <div class="reward-box">
      <p>여러분은 다양한 관점을 모아<br>하나의 해결 방향을 결정했습니다.</p>
      <div class="quest-reward">
        <span>획득 칭호</span>
        <strong>🏅 협력 설계단</strong>
      </div>
      <div class="quest-reward">
        <span>획득 배지</span>
        <strong>⭐ 협력 배지</strong>
      </div>
      <p class="unlock-line">🔓 4단계 : 마을 건설 작전</p>
    </div>
    <div class="mission-actions">
      <button class="primary-button" type="button" data-home>진행판에서 확인하기</button>
    </div>
  `;

  bindPanelButtons();
  renderDashboard();
  renderStepList(lessonThreeSteps, getLessonThreeDisplayStepIndex());
}

function completeLessonThree() {
  state.completedLessons[2] = true;
  state.currentLesson = 4;
  state.lessonThree.step = "complete";
  addUnique(state.titles, "협력 설계단");
  addUnique(state.badges, "협력 배지");
  saveState();
  renderLessonCards();
  renderActiveMission();
  showToast("3차시 완료! 4차시가 해금되었습니다.");
}

function renderLessonFourStep() {
  const step = isLessonCompleted(4) ? "complete" : state.lessonFour.step;

  if (step === "intro") {
    missionPanel.innerHTML = `
      <h2>🏗️ 마을 건설 작전 시작</h2>
      <div class="story-box build-brief">
        <p>설계 회의에서 정한 해결 방안을 바탕으로<br>이제 다(多)가치 마을을 직접 설계할 시간입니다.</p>
        <p>오늘의 목표는<br>모두가 더 편리하고 안전하게 이용할 수 있는<br>마을 공간을 만드는 것입니다.</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" data-lesson-four-step="solution">건설 작전 시작</button>
      </div>
    `;
    bindLessonFourButtons();
    return;
  }

  if (step === "solution") {
    renderTeamSolutionCheck();
    return;
  }

  if (step === "rules") {
    renderUniversalDesignRules();
    return;
  }

  if (step === "role") {
    renderProductionRoleSelection();
    return;
  }

  if (step === "mission") {
    renderProductionMission();
    return;
  }

  if (step === "midFeedback") {
    renderMidFeedback();
    return;
  }

  if (step === "finalCheck") {
    renderFinalDesignCheck();
    return;
  }

  renderLessonFourComplete();
}

function renderTeamSolutionCheck() {
  const hasRecord = state.lessonThree.groupProblem && state.lessonThree.groupSolution;

  if (!hasRecord) {
    missionPanel.innerHTML = `
      <h2>📋 우리 모둠 해결 방안 확인</h2>
      <div class="result-box">
        <p>3차시에서 해결 방안을 먼저 정리해야 합니다.</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" id="goLessonThreeButton">3차시로 돌아가기</button>
      </div>
    `;
    document.querySelector("#goLessonThreeButton").addEventListener("click", () => showLesson(3));
    renderStepList(lessonFourSteps, getLessonFourDisplayStepIndex());
    return;
  }

  state.lessonFour.solutionViewed = true;
  saveState();
  missionPanel.innerHTML = `
    <h2>📋 우리 모둠 해결 방안 확인</h2>
    <div class="build-summary">
      <div>
        <span>우리 모둠이 가장 중요하다고 생각한 문제</span>
        <strong>${escapeHtml(state.lessonThree.groupProblem)}</strong>
      </div>
      <div>
        <span>우리 모둠이 선택한 해결 방안</span>
        <strong>${escapeHtml(state.lessonThree.groupSolution)}</strong>
      </div>
    </div>
    <div class="mission-actions">
      <button class="primary-button" type="button" data-lesson-four-step="rules">설계 규칙 확인하기</button>
    </div>
  `;
  bindLessonFourButtons();
}

function renderUniversalDesignRules() {
  missionPanel.innerHTML = `
    <h2>🧭 모두를 위한 설계 규칙</h2>
    <div class="story-box build-brief">
      <p>좋은 설계는 한 사람만을 위한 것이 아니라<br>더 많은 사람이 함께 이용할 수 있어야 합니다.</p>
      <p>마을을 만들기 전에<br>유니버설 디자인의 원칙을 확인하세요.</p>
      <ul class="rule-list">
        <li>🚪 누구나 이용할 수 있나요?</li>
        <li>👀 쉽게 이해할 수 있나요?</li>
        <li>🤝 다양한 사람을 배려하고 있나요?</li>
        <li>📍 필요한 곳에 알맞게 배치되어 있나요?</li>
        <li>😊 특정 사람이나 집단이 불편하거나 상처받을 표현은 없나요?</li>
      </ul>
      <p class="return-note">🏗️ 모두를 위한 설계가<br>다(多)가치 마을을 완성합니다.</p>
      <label class="rule-check">
        <input id="designRulesInput" type="checkbox" ${state.lessonFour.rulesConfirmed ? "checked" : ""} />
        <span>설계 규칙을 확인했습니다.</span>
      </label>
    </div>
    <div class="mission-actions">
      <button id="productionRoleButton" class="primary-button" type="button" ${
        state.lessonFour.rulesConfirmed ? "" : "disabled"
      }>제작 역할 정하기</button>
    </div>
  `;

  const checkbox = document.querySelector("#designRulesInput");
  const roleButton = document.querySelector("#productionRoleButton");
  checkbox.addEventListener("change", () => {
    state.lessonFour.rulesConfirmed = checkbox.checked;
    saveState();
    roleButton.disabled = !checkbox.checked;
  });

  roleButton.addEventListener("click", () => {
    if (!state.lessonFour.rulesConfirmed) return;
    state.lessonFour.step = "role";
    saveState();
    renderActiveMission();
  });
}

function renderProductionRoleSelection() {
  missionPanel.innerHTML = `
    <h2>🧩 제작 역할 정하기</h2>
    <p class="quiet-text">모둠원과 상의하여 오늘의 제작 역할을 정하세요.</p>
    <p class="quiet-text">담당은 각자가 주로 맡을 역할이지만,<br>모둠 상황에 맞게 함께 활동할 수도 있습니다.</p>
    <div class="perspective-grid">
      ${productionRoles
        .map(
          (role) => `
            <button class="perspective-card ${state.lessonFour.role === role.id ? "selected-role" : ""}" type="button" data-production-role="${role.id}">
              <strong>${role.icon} ${role.title}</strong>
              <span>${role.description}</span>
            </button>
          `
        )
        .join("")}
    </div>
    <div class="mission-actions">
      <button id="productionMissionButton" class="primary-button" type="button" ${
        state.lessonFour.role ? "" : "disabled"
      }>제작 임무 확인</button>
    </div>
  `;

  const missionButton = document.querySelector("#productionMissionButton");
  missionPanel.querySelectorAll("[data-production-role]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lessonFour.role = button.dataset.productionRole;
      saveState();
      renderProductionRoleSelection();
    });
  });

  missionButton.addEventListener("click", () => {
    if (!state.lessonFour.role) return;
    state.lessonFour.step = "mission";
    saveState();
    renderActiveMission();
  });
}

function renderProductionMission() {
  const role = getSelectedProductionRole();
  missionPanel.innerHTML = `
    <h2>🎯 오늘의 제작 임무</h2>
    <div class="story-box build-brief">
      <p>이제 선생님, 친구들과 함께<br>마을 설계안을 제작하세요.</p>
      <div class="quest-reward">
        <span>오늘의 제작 역할</span>
        <strong>${role.icon} ${role.title}</strong>
      </div>
      <h3>오늘의 제작 임무</h3>
      <ol class="quest-list">
        <li>지난 시간 토의한 해결 방안을 설계에 반영하기</li>
        <li>시설의 위치와 역할 정하기</li>
        <li>유니버설 디자인 원리에 맞게 마을 지도 만들기</li>
        <li>각 시설에 설명 붙이기</li>
        <li>다른 모둠의 마을 중간 점검하기</li>
      </ol>
    </div>
    <div class="mission-actions">
      <button id="startProductionButton" class="primary-button" type="button">제작 시작</button>
    </div>
  `;

  document.querySelector("#startProductionButton").addEventListener("click", () => {
    state.lessonFour.productionStarted = true;
    saveState();
    showToast("중간 점검 시간에 다시 접속하세요.");
  });
}

function renderMidFeedback() {
  missionPanel.innerHTML = `
    <h2>🔍 설계 중간 점검</h2>
    <div class="story-box build-brief">
      <p>지금까지 만든 마을 설계안을 살펴보고<br>수정할 점을 확인하세요.</p>
      <div class="source-check-list">
        ${midFeedbackItems
          .map(
            (item) => `
              <label class="source-check-item">
                <input type="checkbox" value="${item.id}" ${
                  state.lessonFour.midChecks.includes(item.id) ? "checked" : ""
                } />
                <span>${item.text}</span>
              </label>
            `
          )
          .join("")}
      </div>
    </div>
    <div class="form-grid">
      <div class="field">
        <label for="midFeedbackInput">중간 점검 후 수정하거나 보완할 점이 있다면 무엇인가요?</label>
        <input id="midFeedbackInput" type="text" maxlength="100" value="${escapeHtml(state.lessonFour.midFeedback)}" placeholder="예: 안내판 설명을 더 쉽게 바꾸겠습니다." />
      </div>
    </div>
    <div class="mission-actions">
      <button id="continueProductionButton" class="primary-button" type="button" ${
        hasCompletedMidFeedback() ? "" : "disabled"
      }>제작 계속하기</button>
    </div>
  `;

  bindMidFeedbackInputs();
}

function renderFinalDesignCheck() {
  missionPanel.innerHTML = `
    <h2>🏁 최종 설계 점검</h2>
    <div class="story-box build-brief">
      <p>발표 전에 우리 마을의 지도를 마지막으로 확인하세요.</p>
      <div class="source-check-list">
        ${finalDesignItems
          .map(
            (item) => `
              <label class="source-check-item">
                <input type="checkbox" value="${item.id}" ${
                  state.lessonFour.finalChecks.includes(item.id) ? "checked" : ""
                } />
                <span>${item.text}</span>
              </label>
            `
          )
          .join("")}
      </div>
    </div>
    <div class="form-grid">
      <div class="field">
        <label for="villageNameInput">우리 모둠 마을의 이름을 입력하세요.</label>
        <input id="villageNameInput" type="text" maxlength="40" value="${escapeHtml(state.lessonFour.villageName)}" placeholder="예: 모두누리 마을" />
      </div>
      <div class="field">
        <label for="villagePrideInput">우리 마을에서 가장 자랑하고 싶은 부분은 무엇인가요?</label>
        <input id="villagePrideInput" type="text" maxlength="100" value="${escapeHtml(state.lessonFour.villagePride)}" placeholder="예: 누구나 쉽게 이해할 수 있는 안내판입니다." />
      </div>
    </div>
    <div class="mission-actions">
      <button id="completeLessonFourButton" class="primary-button" type="button" ${
        hasCompletedFinalDesignCheck() ? "" : "disabled"
      }>마을 설계 완료하기</button>
    </div>
  `;

  bindFinalDesignInputs();
}

function renderLessonFourComplete() {
  const role = getSelectedProductionRole();
  missionPanel.innerHTML = `
    <h2>🏆 마을 건설 작전 완료</h2>
    <div class="reward-box">
      <p>여러분은 해결 방안을 바탕으로<br>모두를 위한 마을 설계안을 완성했습니다.</p>
      <div class="quest-reward">
        <span>획득 칭호</span>
        <strong>🏅 공간 설계자</strong>
      </div>
      <div class="quest-reward">
        <span>획득 배지</span>
        <strong>⭐ 제작 배지</strong>
      </div>
      <div class="quest-reward">
        <span>제작 역할</span>
        <strong>${role.icon} ${role.title}</strong>
      </div>
      <p class="unlock-line">🔓 5단계 : 최종 인증</p>
    </div>
    <div class="mission-actions">
      <button class="primary-button" type="button" data-home>진행판에서 확인하기</button>
    </div>
  `;

  bindPanelButtons();
  renderDashboard();
  renderStepList(lessonFourSteps, getLessonFourDisplayStepIndex());
}

function completeLessonFour() {
  state.completedLessons[3] = true;
  state.currentLesson = 5;
  state.lessonFour.step = "complete";
  addUnique(state.titles, "공간 설계자");
  addUnique(state.badges, "제작 배지");
  saveState();
  renderLessonCards();
  renderActiveMission();
  showToast("4차시 완료! 5차시가 해금되었습니다.");
}

function renderLessonFiveStep() {
  const step = state.lessonFive.step;

  if (step === "intro") {
    missionPanel.innerHTML = `
      <h2>🏆 최종 발표의 날</h2>
      <div class="story-box graduation-brief">
        <p>드디어 다(多)가치 마을 설계 프로젝트의 마지막 날입니다.</p>
        <p>여러분은 문제를 발견하고,<br>조사하고,<br>토의하고,<br>직접 마을을 설계했습니다.</p>
        <p>이제 여러분의 아이디어를 친구들에게 소개할 시간입니다.</p>
      </div>
      <div class="mission-actions">
        <button class="primary-button" type="button" data-lesson-five-step="prep">발표 점검하기</button>
      </div>
    `;
    bindLessonFiveButtons();
    return;
  }

  if (step === "prep") {
    renderPresentationPrep();
    return;
  }

  if (step === "mission") {
    renderPresentationMission();
    return;
  }

  if (step === "postRecord") {
    renderPresentationPostRecord();
    return;
  }

  if (step === "reflection") {
    renderFinalReflection();
    return;
  }

  if (step === "growth") {
    renderGrowthSelection();
    return;
  }

  if (step === "certification") {
    renderFinalCertification();
    return;
  }

  if (step === "records") {
    renderDesignerRecord();
    return;
  }

  renderProjectComplete();
}

function renderPresentationPrep() {
  missionPanel.innerHTML = `
    <h2>🎤 발표 준비 점검</h2>
    <div class="story-box graduation-brief">
      <p>발표 전에 마지막으로 확인해보세요.</p>
      <div class="source-check-list">
        ${presentationCheckItems
          .map(
            (item) => `
              <label class="source-check-item">
                <input type="checkbox" value="${item.id}" ${
                  state.lessonFive.presentationChecks.includes(item.id) ? "checked" : ""
                } />
                <span>${item.text}</span>
              </label>
            `
          )
          .join("")}
      </div>
    </div>
    <div class="mission-actions">
      <button id="presentationMissionButton" class="primary-button" type="button" ${
        hasCompletedPresentationCheck() ? "" : "disabled"
      }>임무 확인하기</button>
    </div>
  `;

  bindPresentationPrepInputs();
}

function renderPresentationMission() {
  missionPanel.innerHTML = `
    <h2>🎯 오늘의 발표 임무</h2>
    <div class="story-box graduation-brief">
      <p>이제 친구들에게 우리 모둠의 마을을 소개하세요.</p>
      <p>발표를 들을 때는</p>
      <ul class="rule-list">
        <li>👂 친구들의 설명을 끝까지 듣기</li>
        <li>💡 좋은 아이디어 찾기</li>
        <li>🤝 서로 존중하며 질문하기</li>
      </ul>
      <p>를 실천해보세요.</p>
    </div>
    <div class="mission-actions">
      <button id="joinPresentationButton" class="primary-button" type="button">발표 참여</button>
    </div>
  `;

  document.querySelector("#joinPresentationButton").addEventListener("click", () => {
    state.lessonFive.presentationStarted = true;
    saveState();
    showToast("발표가 끝난 뒤 다시 접속하세요.");
  });
}

function renderPresentationPostRecord() {
  missionPanel.innerHTML = `
    <h2>🌟 인상 깊었던 아이디어</h2>
    <div class="form-grid">
      <div class="field">
        <label for="impressiveIdeaInput">다른 모둠의 아이디어 중 가장 인상 깊었던 점은 무엇인가요?</label>
        <input id="impressiveIdeaInput" type="text" maxlength="100" value="${escapeHtml(state.lessonFive.impressiveIdea)}" placeholder="예: 안내판에 그림과 쉬운 말을 함께 넣은 점입니다." />
      </div>
      <div class="field">
        <label for="comparisonLearningInput">우리 모둠의 설계와 비교했을 때 새롭게 알게 된 점은 무엇인가요?</label>
        <input id="comparisonLearningInput" type="text" maxlength="100" value="${escapeHtml(state.lessonFive.comparisonLearning)}" placeholder="예: 같은 문제도 여러 방법으로 해결할 수 있어요." />
      </div>
    </div>
    <div class="mission-actions">
      <button id="goFinalReflectionButton" class="primary-button" type="button">프로젝트 성찰하기</button>
    </div>
  `;

  document.querySelector("#goFinalReflectionButton").addEventListener("click", () => {
    const impressiveIdea = document.querySelector("#impressiveIdeaInput").value.trim();
    const comparisonLearning = document.querySelector("#comparisonLearningInput").value.trim();
    if (!impressiveIdea || !comparisonLearning) {
      showToast("발표 후 기록 두 가지를 모두 입력해 주세요.");
      return;
    }
    state.lessonFive.impressiveIdea = impressiveIdea;
    state.lessonFive.comparisonLearning = comparisonLearning;
    state.lessonFive.step = "reflection";
    saveState();
    renderActiveMission();
  });
}

function renderFinalReflection() {
  missionPanel.innerHTML = `
    <h2>🌱 설계단 최종 일지</h2>
    <div class="form-grid">
      <div class="field">
        <label for="changedThinkingInput">프로젝트를 하며 가장 크게 달라진 생각은 무엇인가요?</label>
        <input id="changedThinkingInput" type="text" maxlength="100" value="${escapeHtml(state.lessonFive.changedThinking)}" placeholder="예: 편리한 공간은 사람마다 다르게 느껴질 수 있어요." />
      </div>
      <div class="field">
        <label for="futureViewInput">앞으로 마을이나 공공시설을 볼 때 어떤 점을 살펴보게 될 것 같나요?</label>
        <input id="futureViewInput" type="text" maxlength="100" value="${escapeHtml(state.lessonFive.futureView)}" placeholder="예: 누구나 이용하기 쉬운지 살펴볼 것 같아요." />
      </div>
      <div class="field">
        <label for="contributionInput">내가 프로젝트에 기여한 점은 무엇인가요?</label>
        <input id="contributionInput" type="text" maxlength="100" value="${escapeHtml(state.lessonFive.contribution)}" placeholder="예: 친구 의견을 듣고 안내판 설명을 고쳤어요." />
      </div>
    </div>
    <div class="mission-actions">
      <button id="goGrowthButton" class="primary-button" type="button">나의 성장 돌아보기</button>
    </div>
  `;

  document.querySelector("#goGrowthButton").addEventListener("click", () => {
    const changedThinking = document.querySelector("#changedThinkingInput").value.trim();
    const futureView = document.querySelector("#futureViewInput").value.trim();
    const contribution = document.querySelector("#contributionInput").value.trim();
    if (!changedThinking || !futureView || !contribution) {
      showToast("최종 일지 세 가지를 모두 입력해 주세요.");
      return;
    }
    state.lessonFive.changedThinking = changedThinking;
    state.lessonFive.futureView = futureView;
    state.lessonFive.contribution = contribution;
    state.lessonFive.step = "growth";
    saveState();
    renderActiveMission();
  });
}

function renderGrowthSelection() {
  missionPanel.innerHTML = `
    <h2>🌟 나의 성장 돌아보기</h2>
    <p class="quiet-text">이번 프로젝트를 하며<br>내가 가장 크게 성장했다고 생각하는 모습을 선택하세요.</p>
    <div class="growth-grid">
      ${growthOptions
        .map(
          (option) => `
            <label class="growth-option ${state.lessonFive.growthId === option.id ? "selected-growth" : ""}">
              <input type="radio" name="growthOption" value="${option.id}" ${
                state.lessonFive.growthId === option.id ? "checked" : ""
              } />
              <span>${option.text}</span>
            </label>
          `
        )
        .join("")}
    </div>
    <div class="mission-actions">
      <button id="finalCertificationButton" class="primary-button" type="button" ${
        state.lessonFive.growthId ? "" : "disabled"
      }>최종 인증 받기</button>
    </div>
  `;

  bindGrowthSelectionInputs();
}

function renderFinalCertification() {
  const growth = getSelectedGrowth();
  missionPanel.innerHTML = `
    <h2>🎖️ 설계단 최종 인증</h2>
    <div class="reward-box graduation-card">
      <p><strong>축하합니다!</strong></p>
      <p>여러분은</p>
      <p>문제를 발견하고,<br>주민의 입장에서 생각하고,<br>친구들과 협력하여,<br>모두를 위한 마을을 설계했습니다.</p>
      <p>이제 다(多)가치 마을 설계단의 정식 단원으로 인증됩니다.</p>
      <div class="quest-reward">
        <span>획득 칭호</span>
        <strong>👑 다(多)가치 마을 설계단</strong>
      </div>
      <div class="quest-reward">
        <span>획득 배지</span>
        <strong>🏅 최종 인증 배지</strong>
      </div>
      <div class="quest-reward">
        <span>🌟 나의 성장 배지</span>
        <strong>${growth.badge}</strong>
        <p>${growth.description}</p>
      </div>
    </div>
    <div class="mission-actions">
      <button id="projectCompleteButton" class="primary-button" type="button">프로젝트 완료</button>
    </div>
  `;

  document.querySelector("#projectCompleteButton").addEventListener("click", completeLessonFive);
}

function renderProjectComplete() {
  missionPanel.innerHTML = `
    <h2>🎉 프로젝트 완료</h2>
    <div class="reward-box graduation-card">
      <p>다(多)가치 마을 설계 프로젝트를 모두 완료했습니다.</p>
      <p>여러분의 작은 아이디어가<br>더 많은 사람을 배려하는 세상을 만드는 시작이 될 수 있습니다.</p>
      <div class="quest-reward">
        <span>최종 진행률</span>
        <strong>100%</strong>
      </div>
    </div>
    <div class="mission-actions">
      <button id="showDesignerRecordButton" class="primary-button" type="button">설계단 기록 보기</button>
    </div>
  `;

  document.querySelector("#showDesignerRecordButton").addEventListener("click", () => {
    state.lessonFive.step = "records";
    saveState();
    renderActiveMission();
  });

  renderDashboard();
  renderStepList(lessonFiveSteps, getLessonFiveDisplayStepIndex());
}

function renderDesignerRecord() {
  const perspective = getSelectedPerspectiveOrNull();
  const growth = getSelectedGrowth();
  missionPanel.innerHTML = `
    <h2>📜 설계단 기록</h2>
    <div class="record-grid">
      ${renderRecordBlock("획득 칭호", state.titles.join(", ") || "아직 없음")}
      ${renderRecordBlock("획득 배지", state.badges.join(", ") || "아직 없음")}
      ${renderRecordBlock("선택한 주민 관점", perspective ? `${perspective.icon} ${perspective.title}` : "기록 없음")}
      ${renderRecordBlock("모둠 해결 방안", state.lessonThree.groupSolution || "기록 없음")}
      ${renderRecordBlock("마을 이름", state.lessonFour.villageName || "기록 없음")}
      ${renderRecordBlock("성장 배지", growth.badge)}
      ${renderRecordBlock("최종 성찰", state.lessonFive.changedThinking || "기록 없음")}
    </div>
    <div class="mission-actions">
      <button class="secondary-button" type="button" data-home>진행판으로 돌아가기</button>
    </div>
  `;
  bindPanelButtons();
}

function renderCredits() {
  const perspective = getSelectedPerspectiveOrNull();
  const growth = state.lessonFive.growthId ? getSelectedGrowth() : null;
  const finalReflection = [
    state.lessonFive.changedThinking && `달라진 생각: ${state.lessonFive.changedThinking}`,
    state.lessonFive.futureView && `앞으로 살펴볼 점: ${state.lessonFive.futureView}`,
    state.lessonFive.contribution && `내가 기여한 점: ${state.lessonFive.contribution}`,
  ].filter(Boolean);

  const creditItems = [
    ["우리 모둠 이름", state.teamName || "기록 없음"],
    ["선택한 주민 관점", perspective ? `${perspective.icon} ${perspective.title}` : "기록 없음"],
    ["모둠 해결 방안", state.lessonThree.groupSolution || "기록 없음"],
    ["마을 이름", state.lessonFour.villageName || "기록 없음"],
    ["가장 자랑하고 싶은 부분", state.lessonFour.villagePride || "기록 없음"],
    ["인상 깊었던 다른 모둠 아이디어", state.lessonFive.impressiveIdea || "기록 없음"],
    ["최종 성찰", finalReflection.length ? finalReflection.join("\n") : "기록 없음"],
    ["성장 배지", growth ? `${growth.badge}\n${growth.description}` : "기록 없음"],
    [
      "획득한 칭호와 배지",
      `칭호: ${state.titles.join(", ") || "아직 없음"}\n배지: ${state.badges.join(", ") || "아직 없음"}`,
    ],
  ];

  creditsPanel.innerHTML = `
    <div class="credits-stage" aria-label="설계단 돌아보기 엔딩 크레딧">
      <div class="credits-roll">
        <p class="credits-kicker">🎬 설계단 돌아보기</p>
        <h2>다(多)가치 마을 설계단의 기록</h2>
        <div class="credits-list">
          ${creditItems.map(([label, value]) => renderCreditItem(label, value)).join("")}
        </div>
        <div class="credits-ending">
          <h3>🎬 다(多)가치 마을 설계 프로젝트 완료</h3>
          <p>여러분은 모두를 위한 마을을 설계한<br>정식 설계단원이 되었습니다.</p>
          <p>프로젝트는 끝났지만<br>배려와 협력의 여정은 계속됩니다.</p>
          <p>앞으로도 다양한 사람의 목소리에 귀 기울이며<br>더 나은 공동체를 만들어 가는<br>민주 시민으로 성장하기를 응원합니다.</p>
        </div>
      </div>
    </div>
    <div class="credits-controls">
      <button id="creditsHomeButton" class="primary-button" type="button">처음 화면으로 돌아가기</button>
    </div>
  `;

  document.querySelector("#creditsHomeButton").addEventListener("click", showHome);
}

function renderCreditItem(label, value) {
  return `
    <article class="credit-item">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value).replaceAll("\n", "<br>")}</strong>
    </article>
  `;
}

function completeLessonFive() {
  const growth = getSelectedGrowth();
  state.completedLessons[4] = true;
  state.currentLesson = 5;
  state.lessonFive.step = "complete";
  addUnique(state.titles, "다(多)가치 마을 설계단");
  addUnique(state.badges, "최종 인증 배지");
  addUnique(state.badges, growth.badge);
  saveState();
  renderLessonCards();
  renderLookBackPanel();
  renderActiveMission();
  showToast("✨ 새로운 기록이 해금되었습니다!");
}

function hasCompletedSourceChecklist() {
  return sourceChecklistItems.every((item) => state.lessonTwo.sourceChecklist.includes(item.id));
}

function canCompleteLessonTwoJournal() {
  return Boolean(state.lessonTwo.journalNew && state.lessonTwo.journalImportant && hasCompletedSourceChecklist());
}

function hasCompletedMidFeedback() {
  return (
    midFeedbackItems.every((item) => state.lessonFour.midChecks.includes(item.id)) &&
    Boolean(state.lessonFour.midFeedback)
  );
}

function hasCompletedFinalDesignCheck() {
  return (
    finalDesignItems.every((item) => state.lessonFour.finalChecks.includes(item.id)) &&
    Boolean(state.lessonFour.villageName && state.lessonFour.villagePride)
  );
}

function hasCompletedPresentationCheck() {
  return presentationCheckItems.every((item) => state.lessonFive.presentationChecks.includes(item.id));
}

function bindLessonTwoButtons() {
  missionPanel.querySelectorAll("[data-lesson-two-step]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lessonTwo.step = button.dataset.lessonTwoStep;
      state.lessonTwo.activeClueId = "";
      saveState();
      renderActiveMission();
    });
  });

  bindPanelButtons();
}

function bindLessonThreeButtons() {
  missionPanel.querySelectorAll("[data-lesson-three-step]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lessonThree.step = button.dataset.lessonThreeStep;
      saveState();
      renderActiveMission();
    });
  });

  bindPanelButtons();
}

function bindLessonFourButtons() {
  missionPanel.querySelectorAll("[data-lesson-four-step]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lessonFour.step = button.dataset.lessonFourStep;
      saveState();
      renderActiveMission();
    });
  });

  bindPanelButtons();
}

function bindLessonFiveButtons() {
  missionPanel.querySelectorAll("[data-lesson-five-step]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lessonFive.step = button.dataset.lessonFiveStep;
      saveState();
      renderActiveMission();
    });
  });

  bindPanelButtons();
}

function bindPresentationPrepInputs() {
  const missionButton = document.querySelector("#presentationMissionButton");
  missionPanel.querySelectorAll(".source-check-item input").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        addUnique(state.lessonFive.presentationChecks, checkbox.value);
      } else {
        state.lessonFive.presentationChecks = state.lessonFive.presentationChecks.filter(
          (item) => item !== checkbox.value
        );
      }
      missionButton.disabled = !hasCompletedPresentationCheck();
      saveState();
    });
  });

  missionButton.addEventListener("click", () => {
    if (!hasCompletedPresentationCheck()) {
      showToast("발표 준비 점검 항목을 모두 체크해 주세요.");
      return;
    }
    state.lessonFive.step = "mission";
    saveState();
    renderActiveMission();
  });
}

function bindGrowthSelectionInputs() {
  const certificationButton = document.querySelector("#finalCertificationButton");
  missionPanel.querySelectorAll("input[name='growthOption']").forEach((radio) => {
    radio.addEventListener("change", () => {
      state.lessonFive.growthId = radio.value;
      saveState();
      certificationButton.disabled = !state.lessonFive.growthId;
      renderGrowthSelection();
    });
  });

  certificationButton.addEventListener("click", () => {
    if (!state.lessonFive.growthId) {
      showToast("나의 성장 모습을 하나 선택해 주세요.");
      return;
    }
    state.lessonFive.step = "certification";
    saveState();
    renderActiveMission();
  });
}

function bindMidFeedbackInputs() {
  const feedbackInput = document.querySelector("#midFeedbackInput");
  const continueButton = document.querySelector("#continueProductionButton");
  const sync = () => {
    state.lessonFour.midFeedback = feedbackInput.value.trim();
    continueButton.disabled = !hasCompletedMidFeedback();
    saveState();
  };

  feedbackInput.addEventListener("input", sync);
  missionPanel.querySelectorAll(".source-check-item input").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        addUnique(state.lessonFour.midChecks, checkbox.value);
      } else {
        state.lessonFour.midChecks = state.lessonFour.midChecks.filter((item) => item !== checkbox.value);
      }
      continueButton.disabled = !hasCompletedMidFeedback();
      saveState();
    });
  });

  continueButton.addEventListener("click", () => {
    state.lessonFour.midFeedback = feedbackInput.value.trim();
    if (!hasCompletedMidFeedback()) {
      showToast("중간 점검 체크와 보완할 점을 모두 입력해 주세요.");
      return;
    }
    saveState();
    showToast("최종 수정 후 마을을 완성하면 다시 접속하세요.");
  });
}

function bindFinalDesignInputs() {
  const villageNameInput = document.querySelector("#villageNameInput");
  const villagePrideInput = document.querySelector("#villagePrideInput");
  const completeButton = document.querySelector("#completeLessonFourButton");
  const sync = () => {
    state.lessonFour.villageName = villageNameInput.value.trim();
    state.lessonFour.villagePride = villagePrideInput.value.trim();
    completeButton.disabled = !hasCompletedFinalDesignCheck();
    saveState();
  };

  villageNameInput.addEventListener("input", sync);
  villagePrideInput.addEventListener("input", sync);
  missionPanel.querySelectorAll(".source-check-item input").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        addUnique(state.lessonFour.finalChecks, checkbox.value);
      } else {
        state.lessonFour.finalChecks = state.lessonFour.finalChecks.filter((item) => item !== checkbox.value);
      }
      completeButton.disabled = !hasCompletedFinalDesignCheck();
      saveState();
    });
  });

  completeButton.addEventListener("click", () => {
    state.lessonFour.villageName = villageNameInput.value.trim();
    state.lessonFour.villagePride = villagePrideInput.value.trim();
    if (!hasCompletedFinalDesignCheck()) {
      showToast("최종 점검 체크와 입력 항목을 모두 완료해 주세요.");
      return;
    }
    completeLessonFour();
  });
}

function bindPanelButtons() {
  const nextButton = missionPanel.querySelector("[data-next-one]");
  const homeButton = missionPanel.querySelector("[data-home]");
  if (nextButton) nextButton.addEventListener("click", goNextLessonOneStep);
  if (homeButton) homeButton.addEventListener("click", showHome);
}

function goNextLessonOneStep() {
  state.lessonOneStep = Math.min(state.lessonOneStep + 1, 7);
  saveState();
  renderLessonOneStep();
}

function getSelectedPerspective() {
  return perspectives.find((item) => item.id === state.lessonTwo.perspectiveId) || perspectives[0];
}

function getSelectedPerspectiveOrNull() {
  return perspectives.find((item) => item.id === state.lessonTwo.perspectiveId) || null;
}

function getSelectedProductionRole() {
  return productionRoles.find((item) => item.id === state.lessonFour.role) || productionRoles[0];
}

function getSelectedGrowth() {
  return growthOptions.find((item) => item.id === state.lessonFive.growthId) || growthOptions[0];
}

function renderRecordBlock(label, value) {
  return `
    <article class="record-block">
      <span>${label}</span>
      <strong>${escapeHtml(value)}</strong>
    </article>
  `;
}

function getRandomObjectMessage() {
  return objectMessages[Math.floor(Math.random() * objectMessages.length)];
}

function shuffleChoices(choices) {
  return choices
    .map((choice) => ({ choice, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ choice }) => choice);
}

function addUnique(list, item) {
  if (!list.includes(item)) list.push(item);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

render();
