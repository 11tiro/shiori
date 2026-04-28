
const scheduleData = {
    day1: [
        {
            time: "09:10",
            title: "湯田温泉 発",
            sub: "特急スーパーおき ２号車１２番ＣＤ席",
            detail: "GWなので少し早めにホームに向かう。",
            type: ["🚆 電車", "移動"],
            map: "https://maps.google.com/?q=湯田温泉駅"
        },
        {
            time: "12:49",
            title: "松江駅 着",
            sub: "コインロッカーに荷物を預ける",
            detail: "ここでは宿に直行せず、先に松江観光へ向かう。",
            type: ["🚉 駅", "移動"],
            map: "https://maps.google.com/?q=玉造温泉駅"
        },
        {
            time: "13:00",
            title: "松江観光",
            sub: "あなたが行きたいところに行きましょう！",
            detail: "塩見縄手や城下町散策も含めてゆっくり回る。",
            type: ["🏯 観光"],
            map: "https://maps.google.com/?q=松江城"
        },
        {
            time: "17:10",
            title: "松江駅 発",
            sub: "JRで玉造温泉へ戻る",
            detail: "宿に向かう前に駅で飲み物購入もおすすめ。",
            type: ["🚆 電車", "移動"],
            map: "https://maps.google.com/?q=松江駅"
        },
        {
            time: "18:00",
            title: "長生閣 チェックイン",
            sub: "玉造グランドホテル長生閣",
            detail: "到着後は夕食・温泉でゆっくり。",
            type: ["🏨 宿", "重要"],
            map: "https://maps.google.com/?q=玉造グランドホテル長生閣"
        },
        {
            time: "18:20",
            title: "夕食",
            sub: "宿で夕食",
            detail: "夕食付きプラン。時間は宿の案内に合わせる。",
            type: ["🍽 食事"],
            map: "https://maps.google.com/?q=玉造グランドホテル長生閣"
        }
    ],
    day2: [
        {
            time: "07:00",
            title: "朝食",
            sub: "朝食会場（7:00〜9:00）",
            detail: "早めに食べるとその後の支度に余裕ができる。",
            type: ["🍽 食事", "朝"],
            map: "https://maps.google.com/?q=玉造グランドホテル長生閣"
        },
        {
            time: "07:45",
            title: "チェックアウト準備",
            sub: "荷物整理・出発準備",
            detail: "忘れ物確認。駅への移動時間も見込む。",
            type: ["🏨 宿", "準備"],
            map: "https://maps.google.com/?q=玉造グランドホテル長生閣"
        },
        {
            time: "8:00",
            title: "玉造温泉駅 発",
            sub: "JRで出雲市へ",
            detail: "余裕を持って駅到着しておく。",
            type: ["🚆 電車", "移動"],
            map: "https://maps.google.com/?q=玉造温泉駅"
        },
        {
            time: "9:13",
            title: "出雲市駅からバスor電車移動",
            sub: "出雲大社へ",
            detail: "GWは混雑するので、1本見送りも想定して早め行動。",
            type: ["🚌 バス", "移動"],
            map: "https://maps.google.com/?q=出雲市駅"
        },
        {
            time: "9:45",
            title: "出雲大社 参拝",
            sub: "本殿周辺・参拝",
            detail: "参拝後は神門通り散策へ。",
            type: ["⛩ 観光", "重要"],
            map: "https://maps.google.com/?q=出雲大社"
        },
        {
            time: "10:30",
            title: "神門通りで昼食",
            sub: "食べ歩き・お土産",
            detail: "お土産購入もこのタイミングがおすすめ。",
            type: ["🍽 食事", "買い物"],
            map: "https://maps.google.com/?q=神門通り"
        },
        {
            time: "13:10",
            title: "出雲大社 発",
            sub: "電車で出雲市駅へ戻る",
            detail: "混雑が不安なら1本早める。最悪はタクシーもあり。",
            type: ["🚌 電車", "移動"],
            map: "https://maps.google.com/?q=出雲大社"
        },
        {
            time: "15:48",
            title: "出雲市 発",
            sub: "特急スーパーおき",
            detail: "乗車前に飲み物や軽食を買っておく。",
            type: ["🚆 電車", "帰宅"],
            map: "https://maps.google.com/?q=出雲市駅"
        },
        {
            time: "19:30頃",
            title: "湯田温泉 着",
            sub: "旅行終了",
            detail: "お疲れさまでした。",
            type: ["🚉 駅", "到着"],
            map: "https://maps.google.com/?q=湯田温泉駅"
        }
    ]
};

const scheduleList = document.getElementById("schedule-list");
const dateTabs = document.querySelectorAll(".date-tab[data-day]");
const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".section");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalTime = document.getElementById("modal-time");
const modalSub = document.getElementById("modal-sub");
const modalDetail = document.getElementById("modal-detail");
const modalActions = document.getElementById("modal-actions");
const closeModal = document.getElementById("close-modal");

let currentDay = "day1";

function renderSchedule(day) {
    scheduleList.innerHTML = "";
    scheduleData[day].forEach((item, index) => {
        const card = document.createElement("article");
        card.className = "schedule-card";

        card.innerHTML = `
        <div class="timeline-item">
        <div class="timeline-time">${item.time}</div>
        <div class="timeline-line-wrap">
        <span class="timeline-dot"></span>
        <span class="timeline-line"></span>
    </div>
    <div class="timeline-content">
      <div class="timeline-title-row">
        <div class="timeline-title">${item.title}</div>
        ${item.title === "松江観光" ? '<button class="spot-button" data-action="matsue-detail">詳細</button>' : ""}
        ${item.title.includes("出雲市駅") ? '<button class="spot-button" data-action="izumo-station-detail">詳細</button>' : ""}
        ${item.title.includes("出雲大社") ? '<button class="spot-button" data-action="izumo-detail">詳細</button>' : ""}
      </div>
      <div class="timeline-sub">${item.sub}</div>
    </div>
  </div>
`;

const timelineItem = card.querySelector(".timeline-item");
const detailButton = card.querySelector(".spot-button");

if (detailButton) {
    detailButton.addEventListener("click", (e) => {
        e.stopPropagation();

        const target = detailButton.dataset.action;

        sections.forEach(section => section.classList.remove("active"));
        document.getElementById(target).classList.add("active");
    });
}

timelineItem.addEventListener("click", () => openModal(item));
scheduleList.appendChild(card);

    });
}

function openModal(item) {
    modalTitle.textContent = item.title;
    modalTime.textContent = `時間：${item.time}`;
    modalSub.textContent = `補足：${item.sub}`; modalDetail.textContent = item.detail;
    modalActions.innerHTML = `
        <a class="button-link" href="${item.map}" target="_blank" rel="noopener noreferrer">地図を開く</a>
      `;

    console.log("modal open", item.title);
    modal.classList.add("active");
}

closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

dateTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        dateTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        currentDay = tab.dataset.day;
        renderSchedule(currentDay);
    });
});

navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        navButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        sections.forEach(section => section.classList.remove("active"));
        document.getElementById(btn.dataset.section).classList.add("active");
    });
});

const mapTabs = document.querySelectorAll(".date-tab[data-map]");
const mapGroups = document.querySelectorAll(".map-group");

mapTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        mapTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        mapGroups.forEach(group => {
            group.style.display = "none";
        });

        document.getElementById(tab.dataset.map).style.display = "grid";
    });
});

renderSchedule(currentDay);

function showSchedule() {
    sections.forEach(section => section.classList.remove("active"));
    document.getElementById("schedule").classList.add("active");

    navButtons.forEach(b => b.classList.remove("active"));
    document.querySelector('.nav-btn[data-section="schedule"]').classList.add("active");
}

const currentDatetime = document.getElementById("current-datetime");

function updateClock() {
    const now = new Date();

    const month = now.getMonth() + 1;
    const date = now.getDate();
    const dayList = ["日", "月", "火", "水", "木", "金", "土"];
    const day = dayList[now.getDay()];
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    currentDatetime.textContent = `${month}/${date}（${day}） ${hours}:${minutes}:${seconds}`;
}

const bgm = document.getElementById("bgm");
const opening = document.querySelector(".opening");

bgm.volume = 0.3;

opening.addEventListener("click", () => {
  bgm.play();

  opening.classList.add("hide");
}, { once: true });