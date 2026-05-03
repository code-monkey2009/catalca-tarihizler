const places = [
  {
    title: "Cami ve Türbe Alanı",
    era: "Dini Mimari",
    image: "camı1dıs.jpeg",
    images: [
      { src: "camı1dıs.jpeg", position: "center center", alt: "Cami dış görünüm" },
      { src: "camıturbe.jpeg", position: "center center", alt: "Türbe alanı görünüm" }
    ],
    imagePosition: "center center",
    mapUrl: "https://www.google.com/maps/search/%C3%87atalca+cami+t%C3%BCrbe",
    visitInfo: "Sessiz saatlerde gezmek daha uygun olabilir.",
    transportInfo: "Merkeze yakın noktalar için yürüme ve kısa araç ulaşımı uygun olabilir.",
    description:
      "Bu kart, cami ve türbe gibi dini yapıları tanıtmak için hazırlandı. Buradaki metni senin tercih edeceğin gerçek mekân bilgileriyle kolayca değiştirebiliriz."
  },
  {
    title: "Tarihi Çeşme",
    era: "Kamusal Yapı",
    image: "cesme3.jpeg",
    imagePosition: "center center",
    mapUrl: "https://www.google.com/maps/search/%C3%87atalca+tarihi+%C3%A7e%C5%9Fme",
    visitInfo: "Kısa duraklama ve fotoğraf için uygun olabilir.",
    transportInfo: "Kısa merkez rotaları için yürüyerek gezmeye uygundur.",
    description:
      "Osmanlı dönemi ya da yerel tarih açısından önemli çeşmeleri bu alanda sergileyebiliriz. Konum butonu kullanıcıyı doğrudan haritaya gönderir."
  },
  {
    title: "Tarihi Hamam",
    era: "Osmanlı İzleri",
    image: "hamam2.jpeg",
    images: [
      { src: "hamam2.jpeg", position: "center center", alt: "Tarihi hamam iç mekân görünümü" }
    ],
    imagePosition: "center center",
    mapUrl: "https://www.google.com/maps/search/%C3%87atalca+tarihi+hamam",
    visitInfo: "Mimari detaylar için gündüz saatleri daha avantajlı olabilir.",
    transportInfo: "Özel araçla ulaşım kolaylaştırılabilir; yakın park notu eklenebilir.",
    description:
      "Hamam yapıları için kısa tarihçe, mimari detaylar ve ziyaret notları eklenebilir. Sesli anlatım sayesinde mekân kendi hikâyesini anlatır."
  },
  {
    title: "Mağara Yerleşimi",
    era: "Erken Dönem İzleri",
    image: "mağara4.jpeg",
    images: [
      { src: "mağara4.jpeg", position: "center center", alt: "Mağara yerleşimi görünümü" }
    ],
    imagePosition: "center center",
    mapUrl: "https://www.google.com/maps/search/%C3%87atalca+ma%C4%9Faralar",
    visitInfo: "Rahat ayakkabı tercih edilmesi faydalı olabilir.",
    transportInfo: "Doğal alanlara giderken araçlı erişim ve yürüme mesafesi birlikte belirtilmelidir.",
    description:
      "Mağara alanları için doğa ve tarih bir arada sunulabilir. Bu kart, kayalık yerleşimler veya arkeolojik noktalar için güzel bir yapı sunar."
  }
];

const galleryImages = [
  {
    file: "hamamdıskapı.jpeg",
    title: "Hamam Dış Cephe",
    imagePosition: "center center",
    images: [
      { src: "hamamdıskapı.jpeg", position: "center center", alt: "Hamam dış kapı görünümü" },
      { src: "hamamdıskubbe.jpeg", position: "center center", alt: "Hamam dış kubbe görünümü" }
    ]
  },
  { file: "hamamsalon.jpeg", title: "Hamam İçerisi", imagePosition: "center 35%" },
  { file: "cesme1.jpeg", title: "Çeşme Detayı", imagePosition: "center center" },
  { file: "hamam2.jpeg", title: "Yapı Dış Görünüm", imagePosition: "center 45%" },
  { file: "hamam3ickubbe.jpeg", title: "Mimari Detay", imagePosition: "center 38%" },
  { file: "hamamtaabela.jpeg", title: "Bilgilendirme Tabelası", imagePosition: "center center" }
];

const routePlans = {
  history: {
    title: "Tarih Meraklısı Rotası",
    text:
      "Önce dini yapıyla başlayıp çeşme ve hamam gibi kent dokusunu anlatan noktalara geçilir. Tur, mağara veya kaya yerleşimi gibi daha eski izlerle tamamlanır."
  },
  photo: {
    title: "Fotoğraf Rotası",
    text:
      "Işık alan açık mekânlar, taş dokular, kemerli girişler ve kubbe detayları öne çıkarılır. Galeri bölümüyle uyumlu güçlü bir görsel hikâye kurulabilir."
  },
  calm: {
    title: "Sakin Gezi Rotası",
    text:
      "Daha az yorucu bir gezi için birbirine yakın iki veya üç mekân seçilir. Her durakta kısa sesli anlatım ve dinlenme notları sunulur."
  }
};

const timelineItems = [
  {
    period: "Erken Dönem",
    title: "Yerleşim izleri ve doğal alanlar",
    text:
      "Mağara ve kaya yerleşimleri gibi alanlar, Çatalca'nın sadece son yıllara değil daha derin bir geçmişe de açıldığını hissettirir."
  },
  {
    period: "Kent Dokusu",
    title: "Çeşmeler ve kamusal buluşma noktaları",
    text:
      "Çeşmeler, yalnızca su yapıları değil; mahallenin günlük hayatını şekillendiren buluşma ve dinlenme alanları olarak da okunabilir."
  },
  {
    period: "Osmanlı Dönemi",
    title: "Hamam ve dini yapılar",
    text:
      "Hamamlar, camiler ve türbe alanları birlikte düşünüldüğünde Çatalca'nın sosyal ve manevi yaşamına dair daha bütünlüklü bir resim ortaya çıkar."
  }
];

const localStories = [
  {
    place: "İnceğiz Mağaraları",
    status: "Yerel efsane",
    title: "Kemal Sunal Mağaraları olarak anılan anlatı",
    text:
      "İnceğiz Mağaraları için M.Ö. 5500'lü yıllara uzanan, Traklar döneminden kalma kayalara oyulmuş mağaralar anlatısı öne çıkar. Halk arasında, özellikle Yeşilçam filmlerine ev sahipliği yaptığı düşünüldüğü için buraya Kemal Sunal Mağaraları da denir. Yerel söylenceye göre mağaralarda gizli tüneller bulunduğu ve bu tünellerin İstanbul'a kadar uzandığı anlatılır. Gece saatlerinde sesler ve gölgeler görüldüğü, bazı köylülerin de burada keşiş ruhlarının dolaştığını söylediği aktarılır."
  },
  {
    place: "Topuklu Çeşmesi",
    status: "Halk anlatısı",
    title: "Gözyaşı Çeşmesi efsanesi",
    text:
      "Çatalca merkezdeki bu tarihi çeşme için anlatılan efsaneye göre, Kral Yağfur'un kızı Haniçe'nin sevgilisi Tekfur'un adamları tarafından sur dibinde yakalanıp öldürülür. Bu acı olaydan sonra çeşmeden akan suyun Haniçe'nin gözyaşları olduğu ve çevredeki erguvanların renginin bu kanlı olay nedeniyle erguvani tona döndüğü söylenir. Geceleri çeşme başında topuk sesi gibi tık tık sesler duyulduğu, bazılarının da bunun eski zamanlardan kalma bir kadına ait olduğunu anlattığı rivayet edilir."
  },
  {
    place: "Osmanlı Hamamı",
    status: "Sözlü anlatı",
    title: "Gece duyulan su ve konuşma sesleri",
    text:
      "16. yüzyıla dayandırılan bu yapı, Çatalca'da en eski ve uzun süre faal kaldığı anlatılan hamamlardan biri olarak öne çıkar. Kubbeli tavanları ve eski soyunma bölmeleriyle geçmişle bugün arasında bir köprü gibi görülür. Halk arasında, özellikle yapı boşken bile içeriden konuşma ve su sesi geldiği söylenir. Bu nedenle hamam yalnızca mimarisiyle değil, geceleri anlatılan gizemli hikâyeleriyle de hafızada yer eder."
  }
];

const inspiringQuotes = [
  {
    text: "Tarihi bir yapıya bakmak, yalnızca taşı görmek değil; o taşın sakladığı zamanı da fark etmektir.",
    label: "Tarih Notu"
  },
  {
    text: "Eski duvarlar çoğu zaman kitaplardan daha sabırlı anlatıcılardır.",
    label: "Mekân Sözü"
  },
  {
    text: "Bir kubbenin altında duran sessizlik, geçmişten bugüne kalan en güçlü izlerden biridir.",
    label: "Sessiz İz"
  },
  {
    text: "Tarih bazen büyük olaylarda değil, bir çeşmenin başında toplanan günlük hayatın içinde yaşar.",
    label: "Gündelik Hafıza"
  },
  {
    text: "Keşif, bazen yeni bir yer görmekten çok; bildiğin yere başka bir gözle bakmaktır.",
    label: "Keşif Sözü"
  },
  {
    text: "Bir rotayı unutulmaz yapan şey, yalnızca duraklar değil; o durakların bıraktığı histir.",
    label: "Rota Sözü"
  }
];

const quizQuestionsData = [
  {
    question: "Bir hamam yapısı bize en çok hangi alan hakkında ipucu verir?",
    options: ["Sosyal yaşam ve kamusal kültür", "Sadece tarım faaliyetleri", "Yalnızca askeri düzen"],
    answer: 0,
    explanation: "Hamamlar, gündelik yaşam ve toplumsal buluşma kültürü hakkında güçlü ipuçları verir."
  },
  {
    question: "Bir tarih sitesinde harita üzerinde keşif bölümü neden faydalıdır?",
    options: ["Çünkü ziyaretçi konumları karşılaştırabilir", "Çünkü sadece sayfayı uzatır", "Çünkü metinleri gizler"],
    answer: 0,
    explanation: "Harita bölümü, mekânların birbirine uzaklığını ve gezi akışını daha anlaşılır yapar."
  },
  {
    question: "Yerel hikâyeler bölümü yayına alınmadan önce ne yapılmalıdır?",
    options: ["Hikâye kulağa hoş geliyorsa doğrudan eklenmeli", "En az bir güvenilir kaynakla doğrulanmalı", "Kaynağa bakmadan kısaltılmalı"],
    answer: 1,
    explanation: "Yanlış bilgi riskini önlemek için yerel anlatılar mutlaka güvenilir bir kaynakla doğrulanmalıdır."
  },
  {
    question: "Bir tarih gezisinde zaman çizelgesi bölümü ne işe yarar?",
    options: ["Yapıları dönemlerine göre anlamayı kolaylaştırır", "Sadece sayfayı süsler", "Fotoğrafları gizler"],
    answer: 0,
    explanation: "Zaman çizelgesi, yapıları tarihsel sıraya koyarak ziyaretçinin bağlamı daha hızlı anlamasını sağlar."
  },
  {
    question: "Bir çeşme yapısı hangi açıdan önem taşıyabilir?",
    options: ["Gündelik yaşamı ve mahalle dokusunu göstermesi", "Sadece spor amaçlı kullanılması", "Yalnızca gece aydınlatması için yapılması"],
    answer: 0,
    explanation: "Çeşmeler çoğu zaman gündelik hayat, mahalle ilişkileri ve kamusal kullanım hakkında ipucu verir."
  },
  {
    question: "Harita üzerinde keşif bölümü kullanıcıya en çok ne kazandırır?",
    options: ["Mekânlar arası konum ilişkisini görme", "Yazıları küçültme", "Sesi kapatma"],
    answer: 0,
    explanation: "Harita görünümü, ziyaretçiye mekânların birbirine göre konumunu ve rota mantığını gösterir."
  },
  {
    question: "Ziyaret öncesi öneriler bölümünde hangisi mantıklıdır?",
    options: ["Rahat ayakkabı ve su önerisi", "Sadece rastgele bilgi vermek", "Konumu gizlemek"],
    answer: 0,
    explanation: "Kısa ve pratik hazırlık notları, kullanıcının geziyi daha rahat planlamasına yardımcı olur."
  },
  {
    question: "Çocuklar için keşfet bölümünün amacı nedir?",
    options: ["Tarihi daha sade ve eğlenceli anlatmak", "Metinleri tamamen kaldırmak", "Sadece yetişkinlere hitap etmek"],
    answer: 0,
    explanation: "Bu bölüm, çocukların yapıları daha kolay fark etmesi ve keşfetmesi için sadeleştirilmiş içerik sunar."
  }
];

const kidsDiscoveries = [
  {
    badge: "Görev 1",
    title: "Yapıda hangi izler var?",
    text: "Bir kemer, bir kitabe, bir kubbe ya da taş işçiliği ayrıntısı bulmaya çalış. Her yapı, küçük ipuçlarıyla kendini anlatır."
  },
  {
    badge: "Görev 2",
    title: "Sessizce gözlemle",
    text: "Mekâna bakıp şunu düşün: Burası geçmişte kimler tarafından ve ne amaçla kullanılmış olabilir?"
  },
  {
    badge: "Görev 3",
    title: "Tarihi resmet",
    text: "Beğendiğin bir yapıyı çiz ya da fotoğrafını inceleyip üç mimari ayrıntı say: kapı, pencere, çatı ya da taş deseni."
  }
];

const placesGrid = document.getElementById("placesGrid");
const galleryGrid = document.getElementById("galleryGrid");
const routeResult = document.getElementById("routeResult");
const introButton = document.getElementById("readIntroButton");
const stopAudioButton = document.getElementById("stopAudioButton");
const routeButtons = document.querySelectorAll(".route-option");
const favoriteList = document.getElementById("favoriteList");
const favoriteEmpty = document.getElementById("favoriteEmpty");
const favoriteCount = document.getElementById("favoriteCount");
const clearFavoritesButton = document.getElementById("clearFavoritesButton");
const featuredMini = document.getElementById("featuredMini");
const featuredSpotCard = document.getElementById("featuredSpotCard");
const mapList = document.getElementById("mapList");
const mapFrame = document.getElementById("mapFrame");
const mapPanelCopy = document.getElementById("mapPanelCopy");
const timeline = document.getElementById("timeline");
const storiesGrid = document.getElementById("storiesGrid");
const quizForm = document.getElementById("quizForm");
const quizQuestions = document.getElementById("quizQuestions");
const quizResult = document.getElementById("quizResult");
const resetQuizButton = document.getElementById("resetQuizButton");
const kidsGrid = document.getElementById("kidsGrid");
const quotesGrid = document.getElementById("quotesGrid");
const refreshQuotesButton = document.getElementById("refreshQuotesButton");

let favorites = [];
let selectedMapPlace = places[0];
let availableVoices = [];
let speechSessionId = 0;
let currentQuizQuestions = [];

function loadVoices() {
  availableVoices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
}

function getBestTurkishVoice() {
  if (!availableVoices.length) return null;

  const preferredNames = ["enhanced", "premium", "natural", "google türkçe", "google turkce", "turkish", "türkçe", "turkce", "yelda", "seda", "cem"];
  const turkishVoices = availableVoices.filter((voice) => voice.lang && voice.lang.toLowerCase().startsWith("tr"));

  if (!turkishVoices.length) return null;

  return (
    turkishVoices.find((voice) =>
      preferredNames.some((name) => voice.name.toLowerCase().includes(name))
    ) || turkishVoices[0]
  );
}

function normalizeSpeechText(text) {
  return text
    .replace(/\s+/g, " ")
    .replace(/ - /g, ", ")
    .replace(/:/g, ". ")
    .replace(/\s+([,.!?;:])/g, "$1")
    .trim();
}

function stopSpeech() {
  if ("speechSynthesis" in window) {
    speechSessionId += 1;
    window.speechSynthesis.cancel();
  }
}

function getTodayIndex(length) {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const diff = now - startOfYear;
  const day = Math.floor(diff / 86400000);
  return day % length;
}

function shuffleArray(items) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

function pickQuizQuestions(count = 3) {
  return shuffleArray(quizQuestionsData).slice(0, Math.min(count, quizQuestionsData.length));
}

function pickRandomItems(items, count = 3) {
  return shuffleArray(items).slice(0, Math.min(count, items.length));
}

function getFeaturedNotes(place) {
  const notes = {
    "Cami ve Türbe Alanı": [
      "Sessiz ve dingin atmosferiyle öne çıkar.",
      "Manevi tarih ile mimariyi bir arada hissettirir.",
      "Kısa ama etkili bir durak olarak geziye iyi başlatır."
    ],
    "Tarihi Çeşme": [
      "Mahalle dokusunu anlamak için güçlü bir örnektir.",
      "Kısa fotoğraf molaları için uygundur.",
      "Kent yaşamının gündelik tarafını gösterir."
    ],
    "Tarihi Hamam": [
      "Mimari detayları en güçlü görünen yapılardan biridir.",
      "Osmanlı döneminin sosyal yaşamına açılan bir kapı sunar.",
      "Kubbe ve taş dokular açısından zengin bir görsel duraktır."
    ],
    "Mağara Yerleşimi": [
      "Doğa ve tarih duygusunu birlikte verir.",
      "Erken dönem izlerini daha merak uyandırıcı hale getirir.",
      "Açık hava keşfi isteyen ziyaretçiler için farklı bir seçenektir."
    ]
  };

  return notes[place.title] || [
    "Bugün için dikkat çekici bir durak olarak öne çıkıyor.",
    "Kısa ziyaret ve inceleme için uygun görünüyor.",
    "Görsel ve tarihsel anlatımı birlikte destekliyor."
  ];
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    alert("Tarayıcınız sesli okuma özelliğini desteklemiyor.");
    return;
  }

  loadVoices();
  speechSessionId += 1;
  const currentSessionId = speechSessionId;
  const cleanedText = normalizeSpeechText(text);
  const mobileDevice = /iphone|ipad|ipod|android/i.test(navigator.userAgent);
  const selectedVoice = getBestTurkishVoice();
  const chunks = cleanedText
    .split(/(?<=[.!?])\s+/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  window.speechSynthesis.cancel();

  function speakChunk(index) {
    if (currentSessionId !== speechSessionId) return;
    if (index >= chunks.length) return;

    const utterance = new SpeechSynthesisUtterance(chunks[index]);
    utterance.lang = "tr-TR";
    utterance.rate = mobileDevice ? 0.84 : 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.onend = () => {
      if (currentSessionId !== speechSessionId) return;
      speakChunk(index + 1);
    };

    utterance.onerror = () => {
      if (currentSessionId !== speechSessionId) return;
      speakChunk(index + 1);
    };

    window.speechSynthesis.speak(utterance);
    window.speechSynthesis.resume();
  }

  speakChunk(0);
}

function renderPlaces() {
  placesGrid.innerHTML = places
    .map(
      (place) => `
        <article class="place-card">
          ${
            place.images && place.images.length
              ? `
                <div class="place-media-grid">
                  ${place.images
                    .map(
                      (image) => `
                        <img
                          src="${image.src}"
                          alt="${image.alt || place.title}"
                          loading="lazy"
                          style="object-position: ${image.position || "center center"};"
                        />
                      `
                    )
                    .join("")}
                </div>
              `
              : `
                <img
                  src="${place.image}"
                  alt="${place.title}"
                  loading="lazy"
                  style="object-position: ${place.imagePosition || "center center"};"
                />
              `
          }
          <div class="place-content">
            <div class="place-top">
              <h3>${place.title}</h3>
              <span class="tag">${place.era}</span>
            </div>
            <p>${place.description}</p>
            <p><strong>Ziyaret notu:</strong> ${place.visitInfo}</p>
            <p><strong>Ulaşım:</strong> ${place.transportInfo}</p>
            <div class="place-actions">
              <a class="map-btn" href="${place.mapUrl}" target="_blank" rel="noreferrer">Konumu Aç</a>
              <button class="speak-btn" data-title="${place.title}">Sesli Dinle</button>
              <button class="ghost-btn favorite-btn" data-title="${place.title}">Favoriye Ekle</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".speak-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = places.find((place) => place.title === button.dataset.title);
      if (!selected) return;
      speakText(`${selected.title}. ${selected.description}. ${selected.visitInfo}`);
    });
  });

  document.querySelectorAll(".favorite-btn").forEach((button) => {
    button.addEventListener("click", () => addFavorite(button.dataset.title));
  });
}

function renderGallery() {
  galleryGrid.innerHTML = galleryImages
    .map(
      (item) => `
        <article class="gallery-card">
          ${
            item.images && item.images.length
              ? `
                <div class="place-media-grid">
                  ${item.images
                    .map(
                      (image) => `
                        <img
                          src="${image.src}"
                          alt="${image.alt || item.title}"
                          loading="lazy"
                          style="object-position: ${image.position || "center center"};"
                        />
                      `
                    )
                    .join("")}
                </div>
              `
              : `
                <img src="${item.file}" alt="${item.title}" loading="lazy" style="object-position: ${item.imagePosition || "center center"};" />
              `
          }
          <div class="content">
            <h3>${item.title}</h3>
            <p>Bu alandaki görselleri istediğin dosyalarla tek tek değiştirebiliriz.</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderFeaturedSpot() {
  const featuredPlace = places[getTodayIndex(places.length)];
  const notes = getFeaturedNotes(featuredPlace);

  featuredMini.innerHTML = `
    <span class="featured-badge">Bugünün önerisi</span>
    <h3>${featuredPlace.title}</h3>
    <p>${notes[0]}</p>
  `;

  featuredSpotCard.innerHTML = `
    <div class="spotlight-layout">
      <div class="spotlight-media">
        <img src="${featuredPlace.image}" alt="${featuredPlace.title}" loading="lazy" style="object-position: ${featuredPlace.imagePosition || "center center"};" />
      </div>
      <div class="spotlight-copy">
        <span class="featured-badge">${featuredPlace.era}</span>
        <h3>${featuredPlace.title}</h3>
        <p>${featuredPlace.description}</p>
        <ul class="spotlight-points">
          ${notes.map((note) => `<li>${note}</li>`).join("")}
        </ul>
        <div class="spotlight-actions">
          <a class="map-btn" href="${featuredPlace.mapUrl}" target="_blank" rel="noreferrer">Haritada Aç</a>
          <button class="ghost-btn featured-speak-btn" data-title="${featuredPlace.title}">Bu Bölümü Dinle</button>
        </div>
      </div>
    </div>
  `;

  document.querySelectorAll(".featured-speak-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = places.find((place) => place.title === button.dataset.title);
      if (!selected) return;
      speakText(`${selected.title}. ${selected.description}. ${getFeaturedNotes(selected).join(" ")}`);
    });
  });
}

function getEmbedUrl(place) {
  return `https://www.google.com/maps?q=${encodeURIComponent(place.title + " Çatalca")}&output=embed`;
}

function renderMapExplorer() {
  mapList.innerHTML = `
    <div class="map-list-items">
      ${places
        .map(
          (place) => `
            <button class="map-list-btn ${place.title === selectedMapPlace.title ? "active" : ""}" data-title="${place.title}">
              <strong>${place.title}</strong>
              <span>${place.era}</span>
            </button>
          `
        )
        .join("")}
    </div>
  `;

  mapPanelCopy.innerHTML = `
    <h3>${selectedMapPlace.title}</h3>
    <p>${selectedMapPlace.description}</p>
    <p><strong>Ulaşım:</strong> ${selectedMapPlace.transportInfo}</p>
    <a class="map-btn" href="${selectedMapPlace.mapUrl}" target="_blank" rel="noreferrer">Haritada Tam Ekran Aç</a>
  `;

  mapFrame.src = getEmbedUrl(selectedMapPlace);

  document.querySelectorAll(".map-list-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = places.find((place) => place.title === button.dataset.title);
      if (!selected) return;
      selectedMapPlace = selected;
      renderMapExplorer();
    });
  });
}

function renderTimeline() {
  timeline.innerHTML = timelineItems
    .map(
      (item) => `
        <article class="timeline-item">
          <span class="timeline-period">${item.period}</span>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");
}

function renderStories() {
  storiesGrid.innerHTML = localStories
    .map(
      (story) => `
        <article class="story-card">
          <span class="story-meta">${story.place}</span>
          <span class="story-status">${story.status}</span>
          <h3>${story.title}</h3>
          <p>${story.text}</p>
          <button class="ghost-btn story-speak-btn" data-title="${story.title}">Notu Dinle</button>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".story-speak-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = localStories.find((story) => story.title === button.dataset.title);
      if (!selected) return;
      speakText(`${selected.place}. ${selected.title}. ${selected.text}`);
    });
  });
}

function renderQuotes() {
  const selectedQuotes = pickRandomItems(inspiringQuotes, 3);

  quotesGrid.innerHTML = selectedQuotes
    .map(
      (quote) => `
        <article class="quote-card">
          <span class="quote-label">${quote.label}</span>
          <blockquote>“${quote.text}”</blockquote>
        </article>
      `
    )
    .join("");
}

function renderQuiz() {
  currentQuizQuestions = pickQuizQuestions(3);

  quizQuestions.innerHTML = currentQuizQuestions
    .map(
      (item, index) => `
        <div class="quiz-item">
          <fieldset>
            <legend>${index + 1}. ${item.question}</legend>
            <div class="quiz-options">
              ${item.options
                .map(
                  (option, optionIndex) => `
                    <label class="quiz-option">
                      <input type="radio" name="question-${index}" value="${optionIndex}" />
                      <span>${option}</span>
                    </label>
                  `
                )
                .join("")}
            </div>
          </fieldset>
        </div>
      `
    )
    .join("");
}

function handleQuizSubmit(event) {
  event.preventDefault();

  let score = 0;
  let answeredCount = 0;
  const explanations = [];

  currentQuizQuestions.forEach((item, index) => {
    const selected = document.querySelector(`input[name="question-${index}"]:checked`);
    if (!selected) return;
    answeredCount += 1;
    const selectedValue = Number(selected.value);
    if (selectedValue === item.answer) score += 1;
    explanations.push(`${index + 1}. ${item.explanation}`);
  });

  if (answeredCount !== currentQuizQuestions.length) {
    quizResult.textContent = "Lütfen tüm soruları cevapla; sonra sonucu birlikte görelim.";
    return;
  }

  quizResult.innerHTML = `
    <strong>Skor: ${score} / ${currentQuizQuestions.length}</strong>
    <p>${score === currentQuizQuestions.length ? "Harika, tüm cevaplar doğru." : "Güzel gidiyor. Açıklamaları inceleyerek bölümü daha da güçlendirebilirsin."}</p>
    <p>${explanations.join(" ")}</p>
  `;
}

function resetQuiz() {
  renderQuiz();
  quizResult.textContent = "Yeni sorular yüklendi. Tüm soruları cevaplayıp sonucu burada görebilirsin.";
}

function renderKids() {
  kidsGrid.innerHTML = kidsDiscoveries
    .map(
      (item) => `
        <article class="kid-card">
          <span class="kid-badge">${item.badge}</span>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
          <button class="ghost-btn kids-speak-btn" data-title="${item.title}">İpucunu Dinle</button>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".kids-speak-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = kidsDiscoveries.find((item) => item.title === button.dataset.title);
      if (!selected) return;
      speakText(`${selected.title}. ${selected.text}`);
    });
  });
}

function setRoute(type) {
  const plan = routePlans[type];
  routeResult.innerHTML = `
    <h3>${plan.title}</h3>
    <p>${plan.text}</p>
  `;

  routeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.route === type);
  });
}

function renderFavorites() {
  favoriteCount.textContent = String(favorites.length);

  if (!favorites.length) {
    favoriteEmpty.style.display = "block";
    favoriteList.innerHTML = "";
    return;
  }

  favoriteEmpty.style.display = "none";
  favoriteList.innerHTML = favorites
    .map(
      (favorite) => `
        <div class="favorite-item">
          <div>
            <strong>${favorite.title}</strong>
            <span>${favorite.era}</span>
          </div>
          <button class="small-btn remove-favorite-btn" data-title="${favorite.title}">Kaldır</button>
        </div>
      `
    )
    .join("");

  document.querySelectorAll(".remove-favorite-btn").forEach((button) => {
    button.addEventListener("click", () => removeFavorite(button.dataset.title));
  });
}

function addFavorite(title) {
  const selected = places.find((place) => place.title === title);
  if (!selected) return;
  if (favorites.some((favorite) => favorite.title === title)) return;

  favorites.push(selected);
  renderFavorites();
}

function removeFavorite(title) {
  favorites = favorites.filter((favorite) => favorite.title !== title);
  renderFavorites();
}

introButton.addEventListener("click", () => {
  speakText(
    "Çatalca'nın tarihi izleri sitesine hoş geldiniz. Bu sayfada tarihi mekânlar, harita üzerinde keşif, zaman çizelgesi, mini bilgi yarışması, çocuklar için keşif ve görseller yer alıyor."
  );
});

stopAudioButton.addEventListener("click", () => {
  stopSpeech();
});

loadVoices();

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

document.addEventListener("click", loadVoices, { once: true });
document.addEventListener("touchstart", loadVoices, { once: true });

routeButtons.forEach((button) => {
  button.addEventListener("click", () => setRoute(button.dataset.route));
});

clearFavoritesButton.addEventListener("click", () => {
  favorites = [];
  renderFavorites();
});

quizForm.addEventListener("submit", handleQuizSubmit);
resetQuizButton.addEventListener("click", resetQuiz);
refreshQuotesButton.addEventListener("click", renderQuotes);

renderPlaces();
renderFeaturedSpot();
renderQuotes();
renderGallery();
renderMapExplorer();
renderTimeline();
renderStories();
renderQuiz();
renderKids();
setRoute("history");
renderFavorites();
