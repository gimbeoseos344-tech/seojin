// 프로젝트 상세 데이터
const projectDetails = {
  1: {
    category: "콘텐츠 기획",
    title: "신입생 온보딩 숏폼 캠페인 기획",
    desc: "20대 신입생들의 눈높이에 맞춰 학교생활 필수 정보를 재미있고 직관적으로 전달하기 위해 기획한 8장면 숏폼 프로젝트입니다.",
    highlights: [
      "마스코트 캐릭터 콘셉트 및 타깃 톤앤매너 설정",
      "장면별 자막·연출·전환 효과를 포함한 8컷 스토리보드 작성",
      "모바일 9:16 세로 화면에 최적화된 시선 흐름 설계",
    ],
    tags: ["스토리보드", "숏폼 기획", "SNS 트렌드"],
  },
  2: {
    category: "데이터 · 문서화",
    title: "기초 회계·업무 자동화 정리 노트",
    desc: "전공 수업과 자격증 준비 과정에서 배운 회계 원리 및 문서 작성 팁을 누구나 보기 쉽게 구조화한 학습 아카이브입니다.",
    highlights: [
      "핵심 계정과목과 분개 흐름을 한눈에 보이도록 요약",
      "자주 헷갈리는 실무 프로세스를 단계별 체크리스트로 정리",
      "표와 시각적 위계를 활용해 가독성 높은 문서 포맷 제작",
    ],
    tags: ["문서 구조화", "학습 아카이브", "기초 회계"],
  },
  3: {
    category: "웹 제작",
    title: "반응형 개인 포트폴리오 웹사이트",
    desc: "외부 프레임워크 없이 순수 HTML, CSS, JavaScript만으로 제작한 20대 대학생 맞춤형 포트폴리오 템플릿입니다.",
    highlights: [
      "PC·태블릿·모바일 환경에 맞춘 반응형 그리드 레이아웃 구현",
      "CSS 변수를 활용한 라이트/다크 테마 전환 기능(localStorage 저장)",
      "프로젝트 필터링, 상세 모달, 타임라인 및 로컬 방명록 구현",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "반응형 웹"],
  },
};

// 연도 자동 갱신
const currentYearEl = document.getElementById("currentYear");
if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear();
}

// 스크롤 진행률 바 & 맨 위로 가기 버튼
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  if (scrollTop > 320) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 섹션 스크롤 등장 애니메이션
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 모바일 메뉴 토글
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// 다크/라이트 테마 토글
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.textContent = "🌙";
    localStorage.setItem("portfolio-theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️";
    localStorage.setItem("portfolio-theme", "dark");
  }
});

// 프로젝트 필터링
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    projectCards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      if (filter === "all" || cat === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 프로젝트 모달
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalList = document.getElementById("modalList");
const modalTags = document.getElementById("modalTags");

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const id = card.getAttribute("data-project");
    const data = projectDetails[id];
    if (!data) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalList.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalList.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = `#${tag}`;
      modalTags.appendChild(span);
    });

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});

// 로컬 한 줄 방명록 (외부 서버 전송 없음, localStorage 저장)
const guestbookForm = document.getElementById("guestbookForm");
const guestName = document.getElementById("guestName");
const guestMsg = document.getElementById("guestMsg");
const guestbookList = document.getElementById("guestbookList");

const defaultEntries = [
  { name: "방문자", msg: "깔끔하고 모바일에서도 잘 보여서 좋아요!", date: "예시" },
];

function loadGuestbook() {
  const raw = localStorage.getItem("portfolio-guestbook");
  return raw ? JSON.parse(raw) : defaultEntries;
}

function renderGuestbook() {
  const entries = loadGuestbook();
  guestbookList.innerHTML = "";
  entries.forEach((entry) => {
    const li = document.createElement("li");
    li.className = "guestbook-item";

    const textWrap = document.createElement("span");
    const strong = document.createElement("strong");
    strong.textContent = entry.name;
    textWrap.appendChild(strong);
    textWrap.appendChild(document.createTextNode(entry.msg));

    const dateSpan = document.createElement("span");
    dateSpan.className = "guestbook-date";
    dateSpan.textContent = entry.date;

    li.appendChild(textWrap);
    li.appendChild(dateSpan);
    guestbookList.appendChild(li);
  });
}

guestbookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = guestName.value.trim();
  const msg = guestMsg.value.trim();
  if (!name || !msg) return;

  const entries = loadGuestbook();
  const today = new Date();
  const dateStr = `${today.getMonth() + 1}.${today.getDate()}`;
  entries.unshift({ name, msg, date: dateStr });
  localStorage.setItem("portfolio-guestbook", JSON.stringify(entries.slice(0, 10)));

  guestName.value = "";
  guestMsg.value = "";
  renderGuestbook();
});

renderGuestbook();
