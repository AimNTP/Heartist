// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDO31vOQdrA7iFNAyziqtsfHFbx901PRIA",
  authDomain: "life-giver-quiz.firebaseapp.com",
  projectId: "life-giver-quiz",
  storageBucket: "life-giver-quiz.firebasestorage.app",
  messagingSenderId: "938084084033",
  appId: "1:938084084033:web:5cb4c2e713f42a267619c0",
  measurementId: "G-C727SL29LS"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// --- Music ---
// PLEASE REPLACE THESE with your actual music files
const backgroundMusicFile = 'Song/house (1).mp3';
const inspirationalMusicFile = 'Song/Rise and Shine.mp3';

const backgroundMusic = document.getElementById('backgroundMusic');
const inspirationalMusic = document.getElementById('inspirationalMusic');

if (backgroundMusic) {
  backgroundMusic.src = backgroundMusicFile;
}
if (inspirationalMusic) {
  inspirationalMusic.src = inspirationalMusicFile;
}

function playMusic(track) {
  if (!track) return;
  track.volume = 0;
  track.play().catch(e => console.error("Audio play failed:", e));
  fadeIn(track);
}

function stopMusic() {
  if (backgroundMusic) fadeOut(backgroundMusic, () => backgroundMusic.pause());
  if (inspirationalMusic) fadeOut(inspirationalMusic, () => inspirationalMusic.pause());
}

function fadeOut(track, callback) {
  if (!track || track.volume === 0) {
    if (callback) callback();
    return;
  }
  let volume = track.volume;
  const fade = setInterval(() => {
    volume -= 0.1;
    if (volume < 0) volume = 0;
    track.volume = volume;
    if (volume === 0) {
      clearInterval(fade);
      if (callback) callback();
    }
  }, 50);
}

function fadeIn(track) {
  if (!track) return;
  let volume = 0;
  track.volume = volume;
  const fade = setInterval(() => {
    volume += 0.1;
    if (volume > 0.5) volume = 0.5; // Max volume at 50%
    track.volume = volume;
    if (volume === 0.5) {
      clearInterval(fade);
    }
  }, 50);
}

// Cursor glow effect
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// Blood fill animation
function updateBloodLevel(answeredQuestions, totalQuestions) {
  const bloodFill = document.getElementById('bloodFill');
  const percentage = totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0;
  bloodFill.style.height = percentage + '%';
}

// Floating hearts
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '🩸';
  heart.style.left = Math.random() * 100 + '%';
  heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
  heart.style.fontSize = (Math.random() * 10 + 18) + 'px';
  heart.style.animationDelay = Math.random() * 5 + 's';
  document.getElementById('floatingHearts').appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 11000);
}

for (let i = 0; i < 15; i++) {
  createHeart();
}

setInterval(() => {
  createHeart();
}, 2000);

const defaultConfig = {
  main_title: "คุณเป็น Life Giver แบบไหน?",
  subtitle: "ค้นพบตัวตนของคุณผ่านคำถามที่จะทำให้คุณได้คิดถึงความสำคัญของการบริจาคเลือด",
  start_button: "เริ่มเลย!"
};

const narrativesData = {
  th: {
    experienced: [
      { type: 'story', text: "คุณเคยบริจาคเลือดมาแล้ว 3 ครั้ง...", image: 'images/experienced_1.png' },
      { type: 'story', text: "วันนี้คุณกำลังเดินผ่านห้างสรรพสินค้า และเห็นป้าย 'รับบริจาคเลือด' ที่คุ้นตา", image: 'images/experienced_1.png' },
      { type: 'story', text: "คุณคิดในใจว่า 'วันนี้ไม่ว่าง' แต่แล้วสายตาก็เหลือบไปเห็นเด็กหญิงตัวเล็กๆ ถือป้าย 'ขอบคุณที่ช่วยชีวิตพี่สาว'", image: 'images/experienced_1.png' },
      {
        type: 'question',
        text: "เธอยิ้มให้คุณอย่างสดใส ไม่รู้ว่าคุณเป็นใคร แต่เธอขอบคุณทุกคนที่เดินผ่าน... คุณหยุดฝีเท้าที่กำลังก้าว",
        image: 'images/experienced_1.png',
        options: [
          { text: "บางทีเลือดของฉันก็อาจจะเคยช่วยเธอไว้", type: "hero" },
          { text: "ถ้าทุกคนที่เดินผ่านหยุดเหมือนฉัน เด็กคนอื่นๆ ก็จะรอดเหมือนกัน", type: "guardian" },
          { text: "ฉันไม่เคยรู้เลยว่าเลือดของฉันไปถึงใครบ้าง", type: "sage" },
          { text: "ฉันควรทำให้การบริจาคเป็นนิสัย ไม่ใช่แค่เรื่องบังเอิญ", type: "builder" }
        ]
      },
      { type: 'story', text: "คุณตัดสินใจเข้าไป... พยาบาลบอกว่า 'คุณเป็นคนที่ 50 ของวันนี้ค่ะ'", image: 'images/experienced_2.png' },
      { type: 'story', text: "'เป้าหมายเรา 200 คน แต่ยังห่างมาก' เธอพูดพร้อมรอยยิ้มที่ดูเหนื่อยล้า", image: 'images/experienced_2.png' },
      {
        type: 'question',
        text: "คุณมองไปรอบๆ เห็นคนเดินผ่านไปมาเป็นร้อย แต่มีคนหยุดบริจาคเพียงไม่กี่คน... คุณคิดว่า",
        image: 'images/experienced_2.png',
        options: [
          { text: "อย่างน้อยฉันก็เป็น 1 ใน 50 คนที่ลงมือทำ", type: "hero" },
          { text: "ครั้งหน้าฉันต้องชวนเพื่อนมาด้วยให้ได้", type: "guardian" },
          { text: "ทำไมคนถึงไม่มาบริจาคกันนะ? มีอุปสรรคอะไรที่เรามองไม่เห็นรึเปล่า?", type: "sage" },
          { text: "ถ้าเราทำให้กระบวนการมันง่ายและเร็วขึ้น คนน่าจะมามากขึ้น", type: "builder" }
        ]
      },
      { type: 'story', text: "ขณะรอตรวจเลือด คุณนั่งข้างชายหนุ่มคนหนึ่ง เขาชวนคุยและบอกว่า 'ผมมาครั้งที่ 47 แล้วครับ'", image: 'images/experienced_3.png' },
      { type: 'story', text: "คุณประหลาดใจ '47 ครั้งเลยเหรอคะ!?'", image: 'images/experienced_3.png' },
      { type: 'story', text: "เขายิ้มและเล่าว่า 'ลูกชายผมรอดมาได้เพราะเลือดบริจาคจากคนแปลกหน้า...'", image: 'images/experienced_3.png' },
      { type: 'story', text: "'...ผมเลยสัญญากับตัวเองว่าจะบริจาคทุก 3 เดือนไปตลอดชีวิต'", image: 'images/experienced_3.png' },
      {
        type: 'question',
        text: "คุณมองดูบัตรผู้บริจาคในมือ... 3 ครั้งของคุณ กับ 47 ครั้งของเขา ช่างห่างกันเหลือเกิน แต่ทุกครั้งก็ล้วนมีความหมาย",
        image: 'images/experienced_3.png',
        options: [
          { text: "ฉันจะมาอีกแน่นอน จะไม่หยุดแค่ 3 ครั้ง", type: "hero" },
          { text: "เรื่องราวของเขาสร้างแรงบันดาลใจมาก ฉันจะนำไปเล่าให้คนอื่นฟัง", type: "guardian" },
          { text: "เขาไม่เคยรู้ว่าช่วยใคร แต่ยังทำต่อ...นั่นคือสิ่งที่น่าทึ่ง", type: "sage" },
          { text: "ฉันจะตั้งเป้าหมายของตัวเองบ้าง 50 ครั้งใน 10 ปี!", type: "builder" }
        ]
      },
      { type: 'story', text: "ถึงตาคุณแล้ว... คุณมองเลือดที่ไหลเข้าถุง ความรู้สึกภาคภูมิใจเข้ามาแทนที่ความกลัวเข็มที่เคยมี", image: 'images/experienced_4.png' },
      {
        type: 'question',
        text: "นี่ไม่ใช่แค่เลือด... แต่มันคือชีวิตของใครสักคน ที่คุณอาจจะไม่มีวันได้รู้จัก",
        image: '../images/experienced_4.png',
        options: [
          { text: "ฉันหวังว่าเขาจะได้รับและมีชีวิตที่ดีต่อไป", type: "hero" },
          { text: "ฉันหวังว่าเขาจะส่งต่อความดีนี้ไปยังคนอื่นๆ", type: "guardian" },
          { text: "ฉันไม่จำเป็นต้องรู้ว่าเขาเป็นใคร แค่รู้ว่าได้ช่วยก็พอ", type: "sage" },
          { text: "ฉันจะทำให้การให้ครั้งนี้เป็นส่วนหนึ่งของชีวิตฉัน", type: "builder" }
        ]
      },
      { type: 'story', text: "คุณเดินออกจากศูนย์บริจาค... ไม่มี SMS ขอบคุณ ไม่มีใครโทรมาบอกว่าเลือดของคุณได้ช่วยใครไว้ แต่คุณก็ไม่ได้คาดหวัง", image: '../images/experienced_5.png' },
      {
        type: 'question',
        text: "คุณแค่รู้ว่า... ที่ไหนสักแห่งบนโลกใบนี้ มีคนกำลังได้รับโอกาสที่จะมีชีวิตอยู่ต่อ และนั่นก็เพียงพอแล้วสำหรับคุณ",
        image: '../images/experienced_5.png',
        options: [
          { text: "ไม่จำเป็นต้องรู้ว่าช่วยใคร แค่รู้ว่าได้ช่วยก็พอ", type: "hero" },
          { text: "ถ้าทุกคนคิดแบบนี้และลงมือทำ โลกคงน่าอยู่ขึ้นเยอะ", type: "guardian" },
          { text: "การให้โดยไม่หวังผลตอบแทนนี่แหละ คือการให้ที่แท้จริง", type: "sage" },
          { text: "ฉันจะทำต่อไป ไม่ว่าจะเกิดอะไรขึ้น", type: "builder" }
        ]
      }
    ],
    newcomer: [
      { type: 'story', text: "คุณเดินผ่านโปสเตอร์ 'บริจาคเลือด ช่วยชีวิต' มานับครั้งไม่ถ้วน แต่ก็ไม่เคยหยุด..." },
      { type: 'story', text: "แต่วันนี้ ขณะนั่งบนรถไฟฟ้า คุณเห็นหญิงสาวคนหนึ่งสวมเสื้อ 'ฉันบริจาคเลือดแล้ว คุณล่ะ?'", image: '../images/newcomerImages_1.png' },
      {
        type: 'question',
        text: "คุณมองเธอ... เธอดูเป็นคนธรรมดา ไม่ใช่ฮีโร่จากที่ไหน แต่เธอกลับทำในสิ่งที่คุณไม่เคยกล้าทำ",
        image: '../images/newcomerImages_1.png',
        options: [
          { text: "บางที...ฉันก็น่าจะทำได้เหมือนกัน", type: "hero" },
          { text: "ถ้าคนธรรมดาๆ ทำได้ ทำไมฉันถึงจะทำไม่ได้ล่ะ?", type: "guardian" },
          { text: "ฉันอยากรู้จังว่าความรู้สึกตอนบริจาคเลือดมันเป็นยังไง", type: "sage" },
          { text: "เอาล่ะ บางทีฉันควรจะลองดูสักครั้ง", type: "builder" }
        ]
      },
      { type: 'story', text: "เมื่อกลับถึงบ้าน คุณเปิดโซเชียลมีเดียแล้วเจอโพสต์ของเพื่อน...", image: '../images/newcomerImages_2.png' },
      { type: 'story', text: "'บริจาคเลือดครั้งแรก! กลัวมาก แต่ก็ผ่านมาได้!' มีคนกดไลค์และคอมเมนต์ชื่นชมมากมาย", image: '../images/newcomerImages_2.png' },
      {
        type: 'question',
        text: "คุณมองมือของตัวเอง... มือที่ยังไม่เคยทำอะไรยิ่งใหญ่เพื่อช่วยชีวิตใครเลย",
        image: '../images/newcomerImages_2.png',
        options: [
          { text: "ฉันอยากรู้สึกภูมิใจในตัวเองแบบนั้นบ้าง", type: "hero" },
          { text: "ขนาดเพื่อนเรายังทำได้เลย เราเองก็ต้องทำได้สิ", type: "guardian" },
          { text: "ฉันอยากรู้ว่ามันจะน่ากลัวอย่างที่คิดจริงไหม", type: "sage" },
          { text: "บางทีนี่อาจจะเป็นสัญญาณให้ฉันลองดู", type: "builder" }
        ]
      },
      { type: 'story', text: "สัปดาห์ต่อมา คุณเห็นข่าว 'ด่วน! เด็กชายวัย 12 ปี ต้องการเลือดกรุ๊ป [BLOOD_TYPE] เพื่อผ่าตัดหัวใจ'", image: '../images/newcomerImages_3.png' },
      { type: 'story', text: "...คุณคือคนเลือดกรุ๊ป [USER_BLOOD_TYPE]", image: '../images/newcomerImages_3.png' },
      {
        type: 'question',
        text: "คุณจ้องข่าวนั้นอยู่นาน... แล้วก็ปิดหน้าจอไป พร้อมกับข้ออ้างในใจ 'เดี๋ยวก็มีคนอื่นไปช่วย' 'เราไม่ว่าง' 'เรากลัวเข็ม' แต่ลึกๆ แล้วคุณรู้ว่า... คุณแค่กลัว",
        image: '../images/newcomerImages_3.png',
        options: [
          { text: "ถ้าไม่ใช่ตอนนี้ แล้วจะเป็นตอนไหน... ฉันต้องไป", type: "hero" },
          { text: "ถ้าทุกคนคิดแบบเรา เด็กคนนั้นจะเป็นยังไง", type: "guardian" },
          { text: "ฉันต้องไปดูให้เห็นกับตาว่าจริงๆ แล้วมันเป็นยังไง", type: "sage" },
          { text: "นี่คือโอกาสที่ฉันต้องคว้าไว้", type: "builder" }
        ]
      },
      { type: 'story', text: "ในที่สุด คุณก็ตัดสินใจเดินเข้าไปในศูนย์บริจาคเลือด หัวใจเต้นแรง มือชื้นเหงื่อไปหมด", image: '../images/newcomerImages_4.png' },
      { type: 'story', text: "แต่พยาบาลก็ยิ้มให้คุณอย่างอ่อนโยน 'ครั้งแรกใช่ไหมคะ? ไม่ต้องกลัวนะ'", image: '../images/newcomerImages_4.png' },
      {
        type: 'question',
        text: "คุณนั่งลงและมองไปรอบๆ ทุกคนดูสบายๆ บางคนก็คุยกัน บางคนก็เล่นมือถือ... บรรยากาศไม่ได้น่ากลัวอย่างที่คุณจินตนาการไว้เลย",
        image: '../images/newcomerImages_4.png',
        options: [
          { text: "ในเมื่อมาถึงขนาดนี้แล้ว ฉันทำได้แน่นอน", type: "hero" },
          { text: "ดูสิ ทุกคนก็ดูเป็นคนธรรมดาเหมือนเราทั้งนั้น", type: "guardian" },
          { text: "ความจริงกับสิ่งที่เราคิดมันต่างกันขนาดนี้เลยเหรอ", type: "sage" },
          { text: "นี่แหละ คือก้าวแรกของฉัน", type: "builder" }
        ]
      },
      { type: 'story', text: "เข็มถูกเจาะเข้ามา... คุณหลับตาปี๋ แต่กลับรู้สึกเจ็บเพียงนิดเดียว", image: '../images/newcomerImages_4.png' },
      { type: 'story', text: "คุณลืมตาขึ้นมามองเลือดสีแดงสดที่ค่อยๆ ไหลเข้าถุง", image: '../images/newcomerImages_5.png' },
      { type: 'story', text: "พยาบาลบอกกับคุณว่า 'เลือดของคุณสามารถนำไปช่วยชีวิตคนได้ถึง 3-4 คนเลยนะคะ'", image: '../images/newcomerImages_5.png' },
      {
        type: 'question',
        text: "คุณประหลาดใจ... แค่นี้เองเหรอ? แค่ใช้เวลาไม่นานก็ช่วยคนได้ตั้งหลายคน ทำไมเราไม่ทำแบบนี้ตั้งนานแล้ว?",
        image: '../images/newcomerImages_5.png',
        options: [
          { text: "ที่ผ่านมาเรามัวเสียเวลากลัวอะไรอยู่ได้", type: "hero" },
          { text: "ถ้าทุกคนรู้ว่ามันง่ายขนาดนี้ คงมีคนมาบริจาคเยอะขึ้นแน่ๆ", type: "guardian" },
          { text: "ฉันไม่รู้หรอกว่าเลือดนี้จะไปถึงใคร แต่ฉันดีใจที่ได้ให้", type: "sage" },
          { text: "ครั้งนี้จะไม่ใช่ครั้งสุดท้ายแน่นอน ฉันจะกลับมาอีก", type: "builder" }
        ]
      }
    ]
  },
  en: {
    experienced: [
      { type: 'story', text: "You have donated blood 3 times...", image: '../images/experienced_1.png' },
      { type: 'story', text: "Today you are walking through a mall and see a familiar 'Blood Donation' sign.", image: '../images/experienced_1.png' },
      { type: 'story', text: "You think 'I'm busy today', but then you see a little girl holding a sign 'Thank you for saving my big sister'.", image: '../images/experienced_1.png' },
      {
        type: 'question',
        text: "She smiles at you brightly. She doesn't know who you are, but she thanks everyone passing by... You stop in your tracks.",
        image: '../images/experienced_1.png',
        options: [
          { text: "Maybe my blood saved her.", type: "hero" },
          { text: "If everyone stops like me, other kids will be saved too.", type: "guardian" },
          { text: "I never knew who my blood reached.", type: "sage" },
          { text: "I should make donation a habit, not just a coincidence.", type: "builder" }
        ]
      },
      { type: 'story', text: "You decide to walk in... The nurse says 'You are the 50th person today.'", image: '../images/experienced_2.png' },
      { type: 'story', text: "'Our goal is 200, but we are still far off,' she says with a tired smile.", image: '../images/experienced_2.png' },
      {
        type: 'question',
        text: "You look around and see hundreds of people passing by, but only a few stop... You think:",
        image: '../images/experienced_2.png',
        options: [
          { text: "At least I am 1 of the 50 who took action.", type: "hero" },
          { text: "Next time I must bring a friend.", type: "guardian" },
          { text: "Why don't people donate? Is there an unseen barrier?", type: "sage" },
          { text: "If we make the process easier and faster, more people might come.", type: "builder" }
        ]
      },
      { type: 'story', text: "While waiting, you sit next to a young man. He chats and says 'This is my 47th time.'", image: '../images/experienced_3.png' },
      { type: 'story', text: "You are surprised. '47 times!?'", image: '../images/experienced_3.png' },
      { type: 'story', text: "He smiles and says 'My son survived because of blood from a stranger...'", image: '../images/experienced_3.png' },
      { type: 'story', text: "'...So I promised myself to donate every 3 months for the rest of my life.'", image: '../images/experienced_3.png' },
      {
        type: 'question',
        text: "You look at the donor card in your hand... Your 3 times vs his 47 times seems far apart, but every time counts.",
        image: '../images/experienced_3.png',
        options: [
          { text: "I will definitely come again. I won't stop at 3.", type: "hero" },
          { text: "His story is inspiring. I will tell others.", type: "guardian" },
          { text: "He never knew who he helped, but he keeps doing it... that's amazing.", type: "sage" },
          { text: "I will set my own goal. 50 times in 10 years!", type: "builder" }
        ]
      },
      { type: 'story', text: "It's your turn... You watch the blood flow into the bag. Pride replaces the fear of needles you once had.", image: '../images/experienced_4.png' },
      {
        type: 'question',
        text: "This isn't just blood... it's someone's life whom you might never meet.",
        image: '../images/experienced_4.png',
        options: [
          { text: "I hope they receive it and live a good life.", type: "hero" },
          { text: "I hope they pass on this kindness to others.", type: "guardian" },
          { text: "I don't need to know who they are, just knowing I helped is enough.", type: "sage" },
          { text: "I will make this giving a part of my life.", type: "builder" }
        ]
      },
      { type: 'story', text: "You walk out of the center... No SMS, no call to say your blood saved anyone, but you didn't expect it.", image: '../images/experienced_5.png' },
      {
        type: 'question',
        text: "You just know... somewhere in this world, someone is getting a chance to live, and that is enough for you.",
        image: '../images/experienced_5.png',
        options: [
          { text: "No need to know who I helped, just knowing I did is enough.", type: "hero" },
          { text: "If everyone thought this way and acted, the world would be a better place.", type: "guardian" },
          { text: "Giving without expecting anything in return is true giving.", type: "sage" },
          { text: "I will continue, no matter what.", type: "builder" }
        ]
      }
    ],
    newcomer: [
      { type: 'story', text: "You've walked past 'Donate Blood, Save Lives' posters countless times, but never stopped..." },
      { type: 'story', text: "But today, on the train, you see a woman wearing a shirt 'I donated blood, have you?'", image: '../images/newcomerImages_1.png' },
      {
        type: 'question',
        text: "You look at her... She looks ordinary, not a hero, but she did something you never dared to do.",
        image: '../images/newcomerImages_1.png',
        options: [
          { text: "Maybe... I could do it too.", type: "hero" },
          { text: "If an ordinary person can do it, why can't I?", type: "guardian" },
          { text: "I wonder what it feels like to donate blood.", type: "sage" },
          { text: "Okay, maybe I should try it once.", type: "builder" }
        ]
      },
      { type: 'story', text: "Back home, you open social media and see a friend's post...", image: '../images/newcomerImages_2.png' },
      { type: 'story', text: "'First donation! Scared but made it!' Many likes and comments praising them.", image: '../images/newcomerImages_2.png' },
      {
        type: 'question',
        text: "You look at your own hands... Hands that haven't done anything great to save anyone yet.",
        image: '../images/newcomerImages_2.png',
        options: [
          { text: "I want to feel proud of myself like that.", type: "hero" },
          { text: "Even my friend did it, I must be able to do it too.", type: "guardian" },
          { text: "I want to know if it's as scary as I think.", type: "sage" },
          { text: "Maybe this is a sign for me to try.", type: "builder" }
        ]
      },
      { type: 'story', text: "A week later, you see news: 'Urgent! 12-year-old boy needs [BLOOD_TYPE] blood for heart surgery.'", image: '../images/newcomerImages_3.png' },
      { type: 'story', text: "...You are blood type [USER_BLOOD_TYPE]", image: '../images/newcomerImages_3.png' },
      {
        type: 'question',
        text: "You stare at the news... then close the screen with excuses: 'Someone else will help', 'I'm busy', 'I'm scared of needles'. But deep down you know... you are just scared.",
        image: '../images/newcomerImages_3.png',
        options: [
          { text: "If not now, then when... I must go.", type: "hero" },
          { text: "If everyone thinks like me, what will happen to that boy?", type: "guardian" },
          { text: "I must see for myself what it's really like.", type: "sage" },
          { text: "This is the chance I must take.", type: "builder" }
        ]
      },
      { type: 'story', text: "Finally, you decide to walk into the donation center. Heart pounding, palms sweating.", image: '../images/newcomerImages_4.png' },
      { type: 'story', text: "But the nurse smiles gently at you. 'First time? Don't be afraid.'", image: '../images/newcomerImages_4.png' },
      {
        type: 'question',
        text: "You sit down and look around. Everyone looks relaxed. Some chatting, some on phones... The atmosphere isn't as scary as you imagined.",
        image: '../images/newcomerImages_4.png',
        options: [
          { text: "Since I'm here, I can definitely do this.", type: "hero" },
          { text: "Look, everyone looks like ordinary people just like me.", type: "guardian" },
          { text: "Is reality really this different from what I thought?", type: "sage" },
          { text: "This is my first step.", type: "builder" }
        ]
      },
      { type: 'story', text: "The needle goes in... You squeeze your eyes shut, but feel only a slight pinch.", image: '../images/newcomerImages_4.png' },
      { type: 'story', text: "You open your eyes to see bright red blood flowing into the bag.", image: '../images/newcomerImages_5.png' },
      { type: 'story', text: "The nurse tells you, 'Your blood can save 3-4 lives.'", image: '../images/newcomerImages_5.png' },
      {
        type: 'question',
        text: "You are surprised... Is that it? Just a short time to save so many lives. Why didn't I do this sooner?",
        image: '../images/newcomerImages_5.png',
        options: [
          { text: "What was I wasting time being afraid of?", type: "hero" },
          { text: "If everyone knew it was this easy, more people would surely donate.", type: "guardian" },
          { text: "I don't know who this blood will reach, but I'm glad I gave.", type: "sage" },
          { text: "This won't be the last time. I will come back.", type: "builder" }
        ]
      }
    ]
  }
};

let narratives = narrativesData.th;

const introductionsData = {
  th: {
    experienced: [
      { type: 'story', text: "ในฐานะผู้ให้... คุณรู้ดีว่าทุกหยดเลือดมีความหมาย" },
      { type: 'story', text: "แต่เรื่องราวเบื้องหลังการให้นั้น อาจมีอะไรมากกว่าที่คุณเคยสัมผัส" },
      { type: 'story', text: "ลองมองย้อนกลับไป... ในเส้นทางของผู้กล้า... อีกสักครั้ง" }
    ],
    newcomer: [
      { type: 'story', text: "การเดินทางทุกครั้ง... เริ่มต้นจากก้าวแรก" },
      { type: 'story', text: "คุณอาจยังไม่รู้ว่าอะไรรออยู่ข้างหน้า... ความกลัว... ความลังเล... หรือความภาคภูมิใจ" },
      { type: 'story', text: "แต่ไม่ว่าจะเป็นอะไร... เรื่องราวของคุณกำลังจะเริ่มต้นขึ้น ณ บัดนี้" }
    ]
  },
  en: {
    experienced: [
      { type: 'story', text: "As a giver... you know every drop of blood matters." },
      { type: 'story', text: "But the story behind giving... might be more than you've ever felt." },
      { type: 'story', text: "Let's look back... on the path of a hero... once more." }
    ],
    newcomer: [
      { type: 'story', text: "Every journey... starts with a first step." },
      { type: 'story', text: "You might not know what lies ahead... fear... hesitation... or pride." },
      { type: 'story', text: "But whatever it is... your story is about to begin now." }
    ]
  }
};

let introductions = introductionsData.th;

let narrative;
let introNarrative;

const resultsData = {
  th: {
    hero: {
      icon: "💫",
      title: "The Instant Hero - ผู้กล้าแห่งช่วงเวลา",
      description: "คุณคือคนที่เมื่อโลกมืดมิด คุณจะเป็นแสงสว่างทันที ไม่ลังเล ไม่รอคอย เพียงแค่เห็นคนต้องการความช่วยเหลือ คุณก็ยื่นมือออกไป การบริจาคเลือดของคุณไม่ใช่แค่การให้ แต่เป็นการพิสูจน์ว่า... ในโลกที่เต็มไปด้วยความไม่แน่นอน ยังมีคนที่เชื่อมั่นในการกระทำที่ถูกต้อง ทันที ไม่มีเงื่อนไข คุณคือฮีโร่ที่ไม่ต้องการเสียงปรบมือ เพียงแค่รู้ว่า... ที่ไหนสักแห่ง มีคนกำลังหายใจอยู่ เพราะคุณ"
    },
    guardian: {
      icon: "🌟",
      title: "The Community Guardian - ผู้พิทักษ์แห่งความหวัง",
      description: "คุณเข้าใจว่า... ไม่มีใครรอดได้คนเดียว คุณเชื่อในพลังของ 'เรา' มากกว่า 'ฉัน' เมื่อคุณบริจาคเลือด คุณไม่ได้คิดว่ากำลังช่วยคนคนหนึ่ง แต่คุณกำลังสร้างเครือข่ายแห่งความห่วงใย ที่เมื่อใครสักคนล้ม จะมีมือหลายมือพร้อมประคองเขาไว้ คุณคือคนที่เชื่อว่า... สังคมที่ดีไม่ได้เกิดจากคนเก่งคนเดียว แต่เกิดจากคนธรรมดาหลายคน ที่พร้อมจะเป็นพิเศษให้กัน"
    },
    sage: {
      icon: "🔮",
      title: "The Wise Sage - ผู้แสวงหาความจริง",
      description: "คุณไม่ได้ทำอะไรเพราะคนอื่นบอก คุณทำเพราะคุณเข้าใจ คุณค้นหา คุณเรียนรู้ คุณตั้งคำถาม และเมื่อคุณพบคำตอบ คุณก็กระทำด้วยความมั่นใจ การบริจาคเลือดของคุณไม่ใช่แค่การให้ แต่เป็นการตัดสินใจที่มาจากความเข้าใจอย่างลึกซึ้ง ว่าทำไมมันถึงสำคัญ ทำไมมันถึงจำเป็น และทำไมคุณถึงต้องทำ คุณคือคนที่ไม่แค่ช่วยชีวิตคน แต่ยังช่วยสร้างความเข้าใจ ที่จะทำให้คนอื่นๆ ตัดสินใจเดินตามคุณ"
    },
    builder: {
      icon: "🌱",
      title: "The System Builder - ผู้สร้างอนาคต",
      description: "คุณมองเห็นภาพที่ใหญ่กว่า คุณไม่ได้แค่แก้ปัญหาวันนี้ แต่คุณกำลังสร้างโลกที่ไม่มีปัญหานั้นในวันพรุ่งนี้ การบริจาคเลือดของคุณไม่ใช่แค่ครั้งเดียว แต่เป็นจุดเริ่มต้นของนิสัย ของระบบ ของวิถีชีวิตที่ยั่งยืน คุณเชื่อว่า... การเปลี่ยนแปลงที่แท้จริงไม่ได้เกิดจากการกระทำครั้งใหญ่ครั้งเดียว แต่เกิดจากการกระทำเล็กๆ ที่ทำซ้ำๆ จนกลายเป็นวัฒนธรรม คุณคือคนที่ปลูกต้นไม้ ที่จะให้ร่มเงาแก่คนรุ่นหลัง"
    }
  },
  en: {
    hero: {
      icon: "💫",
      title: "The Instant Hero",
      description: "You are the one who becomes light when the world is dark. No hesitation, no waiting. Just seeing someone in need, you reach out. Your blood donation isn't just giving, it's proving that... in a world full of uncertainty, there are people who believe in doing the right thing. Instantly. Unconditionally. You are a hero who doesn't need applause, just knowing that... somewhere, someone is breathing because of you."
    },
    guardian: {
      icon: "🌟",
      title: "The Community Guardian",
      description: "You understand that... no one survives alone. You believe in the power of 'WE' more than 'I'. When you donate blood, you don't think you are helping just one person, but you are building a network of care. When someone falls, many hands are ready to catch them. You are the one who believes that... a good society isn't built by one great person, but by many ordinary people ready to be special for each other."
    },
    sage: {
      icon: "🔮",
      title: "The Wise Sage",
      description: "You don't do things because others say so. You do it because you understand. You search, you learn, you question. And when you find the answer, you act with confidence. Your blood donation isn't just giving, but a decision born from deep understanding. Why it matters, why it's necessary, and why you must do it. You are the one who not only saves lives but builds understanding that will make others decide to follow you."
    },
    builder: {
      icon: "🌱",
      title: "The System Builder",
      description: "You see the bigger picture. You aren't just solving today's problem, but you are building a world without that problem tomorrow. Your blood donation isn't just a one-time thing, but the start of a habit, a system, a sustainable lifestyle. You believe that... true change doesn't come from one big action, but from small actions repeated until they become culture. You are the one planting trees to provide shade for future generations."
    }
  }
};

let results = resultsData.th;

const translations = {
  th: {
    mainTitle: "คุณเป็น Life Giver แบบไหน ?",
    subtitle: "ค้นพบตัวตนของคุณผ่านการเดินทางที่จะทำให้คุณได้รู้จักตัวเองมากขึ้น",
    startBtn: "เริ่มต้นการเดินทาง",
    guidanceTitle: "เพื่อประสบการณ์ที่ดีที่สุด",
    guidance1: "เปิดเสียงเพื่อรับฟังเรื่องราว",
    guidance2: "ใส่หูฟังเพื่อความรู้สึกที่ลึกซึ้ง",
    guidance3: "ให้เวลากับตัวเองสักครู่",
    guidance4: "เปิดใจร่วมเดินทางไปกับเรา",
    continueBtn: "ไปต่อ",
    formTitle: "เล่าเรื่องของคุณให้เราฟังหน่อย",
    formSubtitle: "เพื่อให้เราเข้าใจคุณมากขึ้น",
    labelName: "ชื่อของคุณ",
    placeholderName: "ใส่ชื่อของคุณ",
    labelAge: "อายุ",
    labelBlood: "กรุ๊ปเลือด",
    selectBlood: "เลือกกรุ๊ปเลือด",
    labelGender: "เพศ",
    selectGender: "เลือกเพศ",
    genderMale: "ชาย",
    genderFemale: "หญิง",
    genderOther: "อื่นๆ",
    labelDonation: "คุณเคยบริจาคเลือดหรือไม่?",
    radioYes: "เคย",
    radioNo: "ไม่เคย",
    startJourneyBtn: "เริ่มต้นการเดินทาง"
  },
  en: {
    mainTitle: "What kind of Life Giver are you?",
    subtitle: "Discover your true self through a journey that will help you know yourself better.",
    startBtn: "Start Journey",
    guidanceTitle: "For the best experience",
    guidance1: "Turn on sound to hear the story",
    guidance2: "Wear headphones for a deeper feeling",
    guidance3: "Take a moment for yourself",
    guidance4: "Open your heart to join us",
    continueBtn: "Continue",
    formTitle: "Tell us your story",
    formSubtitle: "So we can understand you better",
    labelName: "Your Name",
    placeholderName: "Enter your name",
    labelAge: "Age",
    labelBlood: "Blood Type",
    selectBlood: "Select Blood Type",
    labelGender: "Gender",
    selectGender: "Select Gender",
    genderMale: "Male",
    genderFemale: "Female",
    genderOther: "Other",
    labelDonation: "Have you ever donated blood?",
    radioYes: "Yes",
    radioNo: "No",
    startJourneyBtn: "Start Journey"
  }
};

let currentLanguage = 'th';

window.toggleLanguage = function () {
  currentLanguage = currentLanguage === 'th' ? 'en' : 'th';
  document.getElementById('langToggle').textContent = currentLanguage === 'th' ? 'EN' : 'TH';
  updateContent();
}

function updateContent() {
  // Update static text
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[currentLanguage][key]) {
      element.textContent = translations[currentLanguage][key];
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.getAttribute('data-i18n-placeholder');
    if (translations[currentLanguage][key]) {
      element.placeholder = translations[currentLanguage][key];
    }
  });

  // Update dynamic data
  narratives = narrativesData[currentLanguage];
  introductions = introductionsData[currentLanguage];
  results = resultsData[currentLanguage];
}

const resultImages = {
  hero: '../images/experienced_1.png',
  guardian: '../images/experienced_2.png',
  sage: '../images/experienced_3.png',
  builder: '../images/experienced_4.png'
};

let currentScene = 0;
let currentIntroScene = 0;
let scores = { hero: 0, guardian: 0, sage: 0, builder: 0 };
let userData = {};
let isSubmitting = false;
let startTime;
let gameplayScreenshotBlob = null;

// Data SDK Handler
const dataHandler = {
  onDataChanged(data) {
    // This quiz doesn't need to display stored data
    // Data is stored for backend analysis only
  }
};

// Initialize Data SDK
async function initDataSdk() {
  if (window.dataSdk) {
    const result = await window.dataSdk.init(dataHandler);
    if (!result.isOk) {
      console.error("Failed to initialize Data SDK");
    }
  }
}

initDataSdk();

// --- Screen Transition Logic ---
function transitionToScreen(fromScreenId, toScreenId, onComplete) {
  const container = document.querySelector('.container');
  const fromEl = fromScreenId ? document.getElementById(fromScreenId) : null;
  const toEl = toScreenId ? document.getElementById(toScreenId) : null;

  // 1. Lock current height
  if (container) {
    // Use a fallback height if offsetHeight is 0
    const currentHeight = container.offsetHeight || 300;
    container.style.maxHeight = currentHeight + 'px';
  }

  // 2. Hide old screen
  if (fromEl) {
    fromEl.classList.remove('active');
    fromEl.style.display = 'none';
  }

  // 3. Show new screen
  if (toEl) {
    toEl.classList.add('active');
    toEl.style.display = 'block';
  }

  // 4. Run callback to populate content
  if (onComplete) {
    onComplete();
  }

  // 5. Animate to new height
  if (container) {
    setTimeout(() => {
      const bottomPadding = 40; // เผื่อพื้นที่ด้านล่าง
      container.style.maxHeight = (container.scrollHeight + bottomPadding) + 'px';
    }, 20); // Small delay to ensure DOM is updated
  }
}


async function onConfigChange(config) {
  const mainTitle = document.getElementById('mainTitle');
  const subtitle = document.getElementById('subtitle');
  const startBtnText = document.getElementById('startBtnText');

  if (mainTitle) mainTitle.textContent = config.main_title || defaultConfig.main_title;
  if (subtitle) subtitle.textContent = config.subtitle || defaultConfig.subtitle;
  if (startBtnText) startBtnText.textContent = config.start_button || defaultConfig.start_button;
}

function showGuidance() {
  transitionToScreen('welcomeScreen', 'guidanceScreen');
}

function showForm() {
  document.body.classList.add('form-active');
  transitionToScreen('guidanceScreen', 'formScreen');
}

async function submitForm(event) {
  event.preventDefault();
  if (isSubmitting) return;
  isSubmitting = true;

  document.body.classList.remove('form-active');

  const submitBtn = document.getElementById('submitBtn');
  submitBtn.disabled = true;
  submitBtn.querySelector('span').textContent = 'กำลังโหลด...';

  startTime = new Date();
  userData = {
    name: document.getElementById('userName').value,
    age: parseInt(document.getElementById('userAge').value),
    gender: document.getElementById('userGender').value,
    bloodType: document.getElementById('userBloodType').value,
    experience: document.querySelector('input[name="experience"]:checked').value
  };

  narrative = userData.experience === 'yes' ? narratives.experienced : narratives.newcomer;
  introNarrative = userData.experience === 'yes' ? introductions.experienced : introductions.newcomer;

  transitionToScreen('formScreen', 'introScreen', () => {
    playMusic(backgroundMusic);
    startIntro();
  });

  submitBtn.disabled = false;
  submitBtn.querySelector('span').textContent = 'เริ่มต้นการเดินทาง';
  isSubmitting = false;
}

function startIntro() {
  currentIntroScene = 0;
  renderIntroScene();
}

function updateSceneContent(scene, textElement, optionsContainer) {
  const container = document.querySelector('.container');

  // Function to adjust height
  const adjustContainerHeight = () => {
    if (container) {
      const bottomPadding = 40; // Consistent bottom padding
      const newMaxHeight = container.scrollHeight + bottomPadding;
      // Only set if it's different to avoid interrupting user scrolling
      if (parseInt(container.style.maxHeight) !== newMaxHeight) {
        container.style.maxHeight = newMaxHeight + 'px';
      }
    }
  };

  // Fade out old content
  textElement.classList.add('fade-out-text');
  if (optionsContainer && optionsContainer.hasChildNodes()) {
    optionsContainer.classList.add('fade-out-options');
  }

  // After fade-out, update content and fade back in
  setTimeout(() => {
    let sceneText = scene.text;
    if (userData.bloodType) {
      sceneText = sceneText.replace(/\[BLOOD_TYPE\]/g, userData.bloodType)
        .replace(/\[USER_BLOOD_TYPE\]/g, userData.bloodType);
    }
    textElement.innerHTML = sceneText;

    if (optionsContainer) {
      optionsContainer.innerHTML = ''; // Clear old options
      optionsContainer.style.display = 'none'; // Hide until needed
    }

    // Un-fade the text
    textElement.classList.remove('fade-out-text');

    // If it's a question, prepare and show new options
    if (scene.type === 'question' && optionsContainer) {
      optionsContainer.style.display = 'flex';
      optionsContainer.classList.remove('fade-out-options');
      scene.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        // Stagger the animation of options appearing
        btn.style.animation = `fadeInUp 0.5s ease-out ${0.2 + (index * 0.1)}s forwards`;
        btn.innerHTML = `<span>${option.text}</span>`;
        btn.onclick = (event) => {
          event.stopPropagation(); // Prevent click from bubbling to narrativeScreen
          selectOption(option.type);
        };
        optionsContainer.appendChild(btn);
      });
    }

    // Adjust height shortly after content is updated and animations start
    setTimeout(adjustContainerHeight, 50);

  }, 400); // This timeout should be slightly less than the CSS fade-out duration
}

function renderIntroScene() {
  const scene = introNarrative[currentIntroScene];
  if (!scene) return;
  const introText = document.getElementById('introText');
  updateSceneContent(scene, introText, null);
}

function nextIntroScene() {
  currentIntroScene++;
  if (currentIntroScene < introNarrative.length) {
    renderIntroScene();
  } else {
    startNarrative();
  }
}

function startNarrative() {
  transitionToScreen('introScreen', 'narrativeScreen', () => {
    currentScene = 0;
    scores = { hero: 0, guardian: 0, sage: 0, builder: 0 };
    renderScene();
  });
}


function renderScene() {
  const scene = narrative[currentScene];
  if (!scene) return;

  const narrativeText = document.getElementById('narrativeText');
  const optionsContainer = document.getElementById('optionsContainer');
  const storyImage = document.getElementById('storyImage');

  const imageUrl = scene.image;
  if (imageUrl) {
    storyImage.style.backgroundImage = `url('${imageUrl}')`;
    storyImage.style.display = 'block';
  } else {
    storyImage.style.display = 'none';
  }

  if (currentScene >= narrative.length - 3 && inspirationalMusic && backgroundMusic) {
    fadeOut(backgroundMusic, () => {
      backgroundMusic.pause();
      playMusic(inspirationalMusic);
    });
  } else if (currentScene < narrative.length - 3 && backgroundMusic && inspirationalMusic) {
    if (backgroundMusic.paused && backgroundMusic.src) {
      playMusic(backgroundMusic);
      fadeOut(inspirationalMusic, () => inspirationalMusic.pause());
    }
  }

  updateSceneContent(scene, narrativeText, optionsContainer);
}

function nextScene() {
  currentScene++;
  if (currentScene < narrative.length) {
    renderScene();
  } else {
    showResult();
  }
}

function selectOption(type) {
  scores[type]++;

  const questionCount = narrative.filter(s => s.type === 'question').length;
  const answeredQuestions = Object.values(scores).reduce((a, b) => a + b, 0);
  updateBloodLevel(answeredQuestions, questionCount);

  document.body.className = `enlightened-${answeredQuestions}`;

  nextScene();
}

async function savePlayerToFirebase(playerData) {
  try {
    const docRef = await db.collection("players").add(playerData);
    console.log("Document written with ID: ", docRef.id);
  } catch (e) {
    console.error("Error adding document: ", e);
  }
}

async function showResult() {
  const maxScore = Math.max(...Object.values(scores));
  const resultType = Object.keys(scores).find(key => scores[key] === maxScore);
  const result = results[resultType];
  const imageUrl = resultImages[resultType]; // Get the image URL for the result

  transitionToScreen('narrativeScreen', 'resultScreen', () => {
    document.getElementById('badgeIcon').textContent = result.icon;
    document.getElementById('resultTitle').textContent = result.title;
    document.getElementById('resultDescription').textContent = result.description;

    const shareBtn = document.getElementById('shareBtn');
    shareBtn.onclick = () => shareResult(imageUrl, resultType); // Set up the button to call the new share function
  });

  const endTime = new Date();
  const playDuration = startTime ? Math.round((endTime - startTime) / 1000) : 0;

  const finalPlayerData = {
    ...userData,
    quizResult: resultType,
    playDurationSeconds: playDuration,
    timestamp: new Date().toISOString()
  };
  savePlayerToFirebase(finalPlayerData);

  if (window.dataSdk) {
    const dataToSave = {
      name: userData.name,
      age: userData.age,
      gender: userData.gender,
      experience: userData.experience,
      result_type: resultType,
      timestamp: new Date().toISOString()
    };
    const saveResult = await window.dataSdk.create(dataToSave);
    if (!saveResult.isOk) {
      console.error("Failed to save data");
    }
  }
}

async function shareResult(imageUrl, resultType) {
  const shareBtn = document.getElementById('shareBtn');
  const originalBtnContent = shareBtn.innerHTML;
  shareBtn.disabled = true;
  shareBtn.innerHTML = '<span>กำลังเตรียม...</span>';

  const result = results[resultType];
  const title = 'ฉันคือ Life Giver แบบไหน?';
  const text = `ฉันได้ผลลัพธ์เป็น "${result.title}" มาลองเล่นแล้วค้นหาตัวตนของคุณได้เลย!`;
  const fileName = `Life-Giver-Result-${resultType}.png`;
  const url = window.location.href;

  try {
    const response = await fetch(imageUrl);
    if (!response.ok) throw new Error('Network response was not ok');
    const blob = await response.blob();
    const file = new File([blob], fileName, { type: 'image/png' });
    const filesArray = [file];

    const shareData = {
      title: title,
      text: text,
      url: url,
      files: filesArray,
    };

    // Check if Web Share API is supported
    if (navigator.share) {
      // If canShare is supported, check if we can share this data
      // If canShare is NOT supported (older iOS), we try to share anyway (optimistic)
      if (navigator.canShare && !navigator.canShare(shareData)) {
        // If we can't share files, try sharing just text and url
        const textShareData = { title, text, url };
        if (navigator.canShare(textShareData)) {
          await navigator.share(textShareData);
          // We shared text, but user might want image. 
          // We can still trigger download as a "bonus" or just consider it done.
          // Let's consider it done but maybe notify user?
          // For now, let's throw to force download fallback if they really wanted the image.
          // BUT user complaint is "only download", so they WANT share menu.
          // So if we can't share files, sharing text is better than nothing?
          // Let's try to share files first. If navigator says NO, we throw.
          throw new Error('Navigator says cannot share files');
        }
      }

      await navigator.share(shareData);
      shareBtn.innerHTML = '<span>แชร์สำเร็จ!</span>';
    } else {
      throw new Error('Web Share API not supported');
    }
  } catch (err) {
    console.error('Share failed, falling back to download:', err);

    if (err.name === 'AbortError') {
      console.log('Share was cancelled by the user.');
      shareBtn.innerHTML = '<span>ยกเลิกแล้ว</span>';
    } else {
      // Fallback to download
      console.log('Sharing not supported or failed, falling back to download.');
      try {
        const a = document.createElement('a');
        a.href = imageUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        shareBtn.innerHTML = '<span>ดาวน์โหลดแล้ว!</span>';
      } catch (downloadErr) {
        console.error('Fallback download failed:', downloadErr);
        shareBtn.innerHTML = '<span>เกิดข้อผิดพลาด</span>';
      }
    }
  } finally {
    setTimeout(() => {
      shareBtn.disabled = false;
      shareBtn.innerHTML = originalBtnContent;
    }, 2000);
  }
}
function restartQuiz() {
  // Reset game state first
  document.body.classList.forEach(className => {
    if (className.startsWith('enlightened-')) {
      document.body.classList.remove(className);
    }
  });
  document.body.classList.remove('form-active');
  document.getElementById('bloodFill').style.height = '0%';
  userData = {};
  currentScene = 0;
  currentIntroScene = 0;
  scores = { hero: 0, guardian: 0, sage: 0, builder: 0 };
  isSubmitting = false;
  stopMusic();

  // Now, transition from the result screen to the welcome screen
  transitionToScreen('resultScreen', 'welcomeScreen', () => {
    // This callback runs after the welcome screen is displayed (but before height animation)
    // We can reset the content here.
    const mainTitle = document.getElementById('mainTitle');
    const subtitle = document.getElementById('subtitle');
    if (mainTitle) mainTitle.textContent = defaultConfig.main_title;
    if (subtitle) subtitle.textContent = defaultConfig.subtitle;

    document.getElementById('userForm').reset();

    // Ensure other screens that might have been active are hidden
    document.getElementById('narrativeScreen').style.display = 'none';
    document.getElementById('formScreen').style.display = 'none';
    document.getElementById('introScreen').style.display = 'none';
    document.getElementById('guidanceScreen').style.display = 'none';
  });
}

// Add event listener to the start journey button
const startBtn = document.getElementById('startBtn');
if (startBtn) {
  startBtn.addEventListener('click', (event) => {
    event.stopPropagation(); // Prevent the click from bubbling up to other listeners
    showGuidance();
  });
}

const startFormBtn = document.getElementById('startFormBtn');
if (startFormBtn) {
  startFormBtn.addEventListener('click', (event) => {
    event.stopPropagation(); // Prevent the click from bubbling up to other listeners
    showForm();
  });
}

// Add event listener to the intro screen to handle clicks for story progression
const introScreen = document.getElementById('introScreen');
if (introScreen) {
  introScreen.addEventListener('click', () => {
    if (introNarrative && introNarrative[currentIntroScene] && introNarrative[currentIntroScene].type === 'story') {
      nextIntroScene();
    }
  });
}

// Add event listener to the narrative screen to handle clicks for story progression
const narrativeScreen = document.getElementById('narrativeScreen');
if (narrativeScreen) {
  narrativeScreen.addEventListener('click', () => {
    if (narrative && narrative[currentScene] && narrative[currentScene].type === 'story') {
      nextScene();
    }
  });
}

if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities: (config) => ({
      recolorables: [],
      borderables: [],
      fontEditable: undefined,
      fontSizeable: undefined
    }),
    mapToEditPanelValues: (config) => new Map([
      ["main_title", config.main_title || defaultConfig.main_title],
      ["subtitle", config.subtitle || defaultConfig.subtitle],
      ["start_button", config.start_button || defaultConfig.start_button]
    ])
  });
}
