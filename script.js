/* ===== ✏️ 你的作品清單（換圖、換文字，改這裡就好）=====
   file：圖片檔的位置（放在 images 資料夾裡）
   title：作品名稱　year：年份　note：一句說明（可以留空 ""）
   alt：給看不到圖的人聽的描述（用一句話說圖裡有什麼） */
const WORKS = [
  { file: "images/work1.jpg", title: "二創作品 ", year: "2026", note: "原神", alt: "作品 01" },
  { file: "images/work2.jpg", title: "個人創作 - 雪地薔薇", year: "2026", note: "雪地中綻放的薔薇雙胞胎，會帶走迷失的旅客", alt: "作品 02" },
  { file: "images/work3.jpg", title: "二創作品", year: "2026", note: "傳說對決echo", alt: "作品 03" },
  { file: "images/work4.jpg", title: "黯翼鎔核", year: "2025", note: "傳說對決設計比賽-優選", alt: "作品 04" },
  { file: "images/work5.jpg", title: "二創作品", year: "2024", note: "蝴蝶忍", alt: "作品 05" },
  { file: "images/work6.jpg", title: "二創作品 06", year: "2024", note: "kpop demon hunters", alt: "作品 06" },
];

/* ---------- 1. 把作品排進頁面 ---------- */
const gallery = document.getElementById("gallery");

WORKS.forEach(function (work, index) {
  const figure = document.createElement("figure");
  figure.className = "work reveal";

  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", "放大：" + work.title);
  button.addEventListener("click", function () { openViewer(index); });

  const img = document.createElement("img");
  img.src = work.file;
  img.alt = work.alt || work.title;
  img.loading = "lazy";
  img.decoding = "async";
  button.appendChild(img);

  const cap = document.createElement("figcaption");
  cap.className = "cap";
  const name = document.createElement("b");
  name.textContent = work.title;
  const year = document.createElement("span");
  year.textContent = work.year;
  cap.append(name, year);

  figure.append(button, cap);
  gallery.appendChild(figure);
});

/* ---------- 2. 放大瀏覽 ---------- */
const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewerImg");
const viewerCap = document.getElementById("viewerCap");
let current = 0;

function showWork(index) {
  current = (index + WORKS.length) % WORKS.length;       // 最後一張再往後 → 回到第一張
  const work = WORKS[current];
  viewerImg.src = work.file;
  viewerImg.alt = work.alt || work.title;
  viewerCap.textContent = work.title + "・" + work.year;
  if (work.note) {
    const note = document.createElement("span");
    note.textContent = work.note;
    viewerCap.appendChild(note);
  }
}

function openViewer(index) {
  showWork(index);
  viewer.showModal();
}

viewer.querySelector(".v-close").addEventListener("click", function () { viewer.close(); });
viewer.querySelector(".prev").addEventListener("click", function () { showWork(current - 1); });
viewer.querySelector(".next").addEventListener("click", function () { showWork(current + 1); });
viewer.addEventListener("click", function (e) {         // 點空白處關閉
  if (e.target === viewer) viewer.close();
});
document.addEventListener("keydown", function (e) {     // 鍵盤左右鍵切換（Esc 由瀏覽器處理）
  if (!viewer.open) return;
  if (e.key === "ArrowLeft") showWork(current - 1);
  if (e.key === "ArrowRight") showWork(current + 1);
});

/* ---------- 3. 捲到才慢慢出現 ---------- */
const revealItems = document.querySelectorAll(".reveal");
if (document.documentElement.classList.contains("js")) {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (el) { io.observe(el); });
}

/* ---------- 4. 頁尾的年份 ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
