// データの定義
const fortunes = [
  { color: "空色", item: "青いペン", advice: "上を向いて歩こう！" },
  { color: "ひまわり色", item: "お気に入りの靴", advice: "ラッキーはすぐそばにあるよ。" },
  { color: "白", item: "ハンカチ", advice: "深呼吸を一度してみて。" }
];

const fortuneWindow = document.getElementById("fortune-window");
const resColor = document.getElementById("res-color");
const resItem = document.getElementById("res-item");
const resAdvice = document.getElementById("res-advice");
const resStatus = document.getElementById("res-status");
const closeBtn = document.getElementById("close-btn");
const closeBtnBottom = document.getElementById("close-btn-bottom");

function showFortune(result, isAlreadyDone) {
  resColor.innerText = result.color;
  resItem.innerText = result.item;
  resAdvice.innerText = `"${result.advice}"`;
  resStatus.innerText = isAlreadyDone ? "雲は1日1回、アドバイスをくれるよ！" : "";
  fortuneWindow.classList.remove("hidden");
}

[closeBtn, closeBtnBottom].forEach(btn => {
  btn?.addEventListener("click", () => fortuneWindow.classList.add("hidden"));
});

const clouds = document.querySelectorAll(".clickable-cloud");
const luckyIndex = Math.floor(Math.random() * clouds.length);

clouds.forEach((cloud, index) => {
  cloud.addEventListener("click", () => {
    const today = new Date().toLocaleDateString();
    const savedDate = localStorage.getItem("fortuneDate");

    cloud.style.opacity = "0";
    cloud.style.transform = "scale(1.5)";

    setTimeout(() => {
      if (index === luckyIndex) {
        let result;
        if (savedDate === today) {
          result = JSON.parse(localStorage.getItem("todayFortune"));
          showFortune(result, true);
        } else {
          result = fortunes[Math.floor(Math.random() * fortunes.length)];
          localStorage.setItem("fortuneDate", today);
          localStorage.setItem("todayFortune", JSON.stringify(result));
          showFortune(result, false);
        }
      } else {
        cloud.classList.add("animate-shake");
        setTimeout(() => cloud.classList.remove("animate-shake"), 1000);
      }
      cloud.style.opacity = "1";
      cloud.style.transform = "scale(1)";
    }, 1000);
  });
});

// スクロール監視
const lines = document.querySelectorAll(".fade-line");
const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    lines.forEach((line, i) => {
      setTimeout(() => line.classList.add("is-visible"), i * 400);
    });
    observer.disconnect();
  }
}, { threshold: 0.3 });
observer.observe(lines[0]);