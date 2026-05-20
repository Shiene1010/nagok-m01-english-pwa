// 1. Data Store Definition
const expressionData = {
  lesson1: ["Hi, I’m [Name]. I’m a freshman here.", "Nice to meet you. / Glad to meet you.", "What are you interested in?", "I'm good at sports.", "Where are you from? - I’m from [Place]."],
  lesson2: ["What do you do in your free time?", "I like taking pictures.", "What is your favorite subject?", "I enjoy playing soccer with my friends.", "That sounds like fun!"],
  lesson3: ["What does your father do?", "He looks young for his age.", "I usually get up at 7 a.m.", "Can you help me clean the living room?", "I take a walk with my dog every evening."],
  lesson4: ["How’s the weather today? - It’s sunny and warm.", "I feel full. I ate too much.", "Why don’t we go to the park?", "Sounds great! / Sounds good!", "What would you like to eat?"]
};

let currentLesson = null;
let currentIdx = 0;

// 2. Global DOM Context Selection (Executed safely inside lifecycle loop)
let contentArea, homeBtn, brandLogo;

function initializeElements() {
  contentArea = document.getElementById('appContent');
  homeBtn = document.getElementById('homeBtn');
  brandLogo = document.getElementById('brandLogo');
  
  if (homeBtn) homeBtn.addEventListener('click', renderMainMenu);
  if (brandLogo) brandLogo.addEventListener('click', renderMainMenu);
  
  renderMainMenu();
}

// 3. View Interface Engines
function renderMainMenu() {
  currentLesson = null;
  currentIdx = 0;
  if (homeBtn) homeBtn.classList.add('hidden');
  
  if (!contentArea) return;
  
  contentArea.innerHTML = `
    <div class="w-full max-w-sm space-y-4 animate-fade-in">
      <h2 class="text-2xl font-bold mb-6 text-center tracking-tight text-[#191F28]">공부할 단원을 선택하세요</h2>
      <button data-lesson="lesson1" class="menu-btn w-full bg-white p-5 rounded-2xl shadow-sm text-left font-semibold border border-gray-100 hover:border-blue-500 transition-all">🎒 Lesson 1. New Start, New Friends</button>
      <button data-lesson="lesson2" class="menu-btn w-full bg-white p-5 rounded-2xl shadow-sm text-left font-semibold border border-gray-100 hover:border-blue-500 transition-all">🎨 Lesson 2. My Favorite Things</button>
      <button data-lesson="lesson3" class="menu-btn w-full bg-white p-5 rounded-2xl shadow-sm text-left font-semibold border border-gray-100 hover:border-blue-500 transition-all">🏠 Lesson 3. Family and Everyday Life</button>
      <button data-lesson="lesson4" class="menu-btn w-full bg-white p-5 rounded-2xl shadow-sm text-left font-semibold border border-gray-100 hover:border-blue-500 transition-all">🍔 Lesson 4. Small Things, Big Happiness</button>
    </div>
  `;

  document.querySelectorAll('.menu-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget.getAttribute('data-lesson');
      startLesson(target);
    });
  });
}

function startLesson(lessonKey) {
  currentLesson = lessonKey;
  currentIdx = 0;
  if (homeBtn) homeBtn.classList.remove('hidden');
  renderCard();
}

function renderCard() {
  const sentences = expressionData[currentLesson];
  if (currentIdx === 3) { renderAdModal(); return; }

  if (currentIdx >= sentences.length) {
    contentArea.innerHTML = `
      <div class="text-center space-y-4">
        <h3 class="text-xl font-bold text-[#191F28]">🎉 단원 학습 완료!</h3>
        <button id="finishBtn" class="bg-[#3182F6] text-white px-6 py-3 rounded-xl font-semibold shadow-sm hover:bg-blue-600 transition-all">다른 과 공부하기</button>
      </div>
    `;
    document.getElementById('finishBtn').addEventListener('click', renderMainMenu);
    return;
  }

  const currentSentence = sentences[currentIdx];
  contentArea.innerHTML = `
    <div class="w-full max-w-sm bg-white p-10 rounded-3xl shadow-md border border-gray-100 text-center flex flex-col justify-between min-h-[320px]">
      <div class="flex justify-between items-center w-full">
        <span class="text-xs text-blue-500 font-bold uppercase tracking-wider">${currentLesson.toUpperCase()} (${currentIdx + 1}/${sentences.length})</span>
        <button id="speakBtn" class="bg-gray-50 hover:bg-blue-50 p-2.5 rounded-full transition-all">
          <span class="text-lg">🔊</span>
        </button>
      </div>
      <p class="text-2xl font-bold text-[#191F28] my-auto leading-relaxed break-keep p-2">${currentSentence}</p>
      <button id="nextBtn" class="w-full bg-[#3182F6] text-white py-4 rounded-xl font-semibold hover:bg-blue-600 transition-all">다음 문장 보기</button>
    </div>
  `;
  
  document.getElementById('nextBtn').addEventListener('click', nextCard);
  document.getElementById('speakBtn').addEventListener('click', () => speakEnglish(currentSentence));
}

function nextCard() { currentIdx++; renderCard(); }

function speakEnglish(text) {
  const cleanText = text.replace(/\[Name\]/g, 'Tom').replace(/\[Place\]/g, 'Seoul');
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-US'; utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
}

function renderAdModal() {
  contentArea.innerHTML = `
    <div class="w-full max-w-sm bg-white p-8 rounded-3xl shadow-xl border border-red-100 text-center space-y-6">
      <div class="text-4xl">🔒</div>
      <h3 class="text-xl font-bold text-[#191F28]">다음 표현 2개가 잠겨있습니다</h3>
      <p class="text-sm text-gray-500">광고를 시청하시면<br>나곡중 교과서 표현이 즉시 해금됩니다.</p>
      <button id="adWatchBtn" class="w-full bg-[#FF4B4B] text-white py-4 rounded-xl font-semibold shadow-lg shadow-red-100 hover:bg-red-600 transition-all">광고 보고 해금하기</button>
    </div>
  `;
  document.getElementById('adWatchBtn').addEventListener('click', playTossRewardAd);
}

function playTossRewardAd() {
  if (window.toss && window.toss.showRewardAd) {
    window.toss.showRewardAd({
      adUnitId: "TEST_REWARD_AD_UNIT_ID",
      onSuccess: () => { currentIdx = 3; renderCard(); },
      onFailure: () => { alert("광고를 끝까지 시청해야 해금됩니다."); renderCard(); }
    });
  } else {
    alert("[PWA 모드] 광고 시청 완료! 카드를 해금합니다.");
    currentIdx = 3; renderCard();
  }
}

// 4. Critical Safe-Guard: Force execution link to preserve the module scope
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeElements);
} else {
  initializeElements();
}
