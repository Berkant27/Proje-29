// 1. Gezegen Verileri (JSON Obje Yapısı) - DOĞRULANMIŞ GÖRSELLER VE VERİLER
const planets = {
    gunes: {
        name: "GÜNEŞ",
        desc: "Güneş Sistemi'nin kütle merkezidir ve enerji kaynağıdır. Yüksek ısıda plazmadan oluşur.",
        temp: "5500°C", // Yüzey sıcaklığı
        gravity: 27.9, // Dünya'nın 27.9 katı
        img: "https://svs.gsfc.nasa.gov/vis/a010000/a010900/a010931/sun_4k.jpg" 
    },
    merkur: {
        name: "MERKÜR",
        desc: "Güneş'e en yakın ve en küçük gezegendir. Uydusu yoktur ve yüzeyi kraterlerle doludur.",
        temp: "167°C", // Ortalama
        gravity: 0.38,
        img: "https://i.imgur.com/rL4r10m.png" 
    },
    venus: {
        name: "VENÜS",
        desc: "Karbondioksitli yoğun atmosferi nedeniyle en sıcak gezegendir. Sabah ve Akşam Yıldızı olarak da bilinir.",
        temp: "464°C",
        gravity: 0.91,
        img: "https://i.imgur.com/4q0r3B1.png"
    },
    dunya: {
        name: "DÜNYA",
        desc: "Üzerinde yaşam olduğu bilinen tek gezegendir. %71'i sularla kaplıdır.",
        temp: "14°C",
        gravity: 1, // Referans Değer
        img: "https://i.imgur.com/vH1Wf2G.png" 
    },
    ay: {
        name: "AY",
        desc: "Dünya'nın doğal uydusu. Dünya'daki gelgit olaylarında büyük rol oynar.",
        temp: "-20°C",
        gravity: 0.166,
        img: "https://i.imgur.com/5z4kU7U.png" 
    },
    mars: {
        name: "MARS",
        desc: "Kızıl Gezegen olarak bilinir. İnce atmosferi ve devasa volkanları vardır.",
        temp: "-63°C",
        gravity: 0.38,
        img: "https://i.imgur.com/kS9Yn9l.png" 
    },
    jupiter: {
        name: "JÜPİTER",
        desc: "Güneş sisteminin en büyük gaz devi. Büyük Kırmızı Leke adı verilen kalıcı bir fırtınaya sahiptir.",
        temp: "-108°C",
        gravity: 2.4,
        img: "https://i.imgur.com/2s45Lq7.png" 
    },
    saturn: {
        name: "SATÜRN",
        desc: "Buz ve kayalardan oluşan devasa halka sistemiyle ünlüdür. Yoğunluğu sudan düşüktür.",
        temp: "-139°C",
        gravity: 1.06,
        img: "https://i.imgur.com/Y1gB7sL.png" 
    },
    uranus: {
        name: "URANÜS",
        desc: "Buz devidir ve ekseni neredeyse yan yatmış durumdadır. Mavi-yeşil rengini metan gazına borçludur.",
        temp: "-195°C",
        gravity: 0.9,
        img: "https://i.imgur.com/7b7r1yA.png" 
    },
    neptun: {
        name: "NEPTÜN",
        desc: "Güneş'e en uzak gezegendir. Güneş Sistemindeki en hızlı rüzgarlara sahiptir.",
        temp: "-201°C",
        gravity: 1.14,
        img: "https://i.imgur.com/pZ2sY6h.png" 
    }
};

let currentGravity = planets.gunes.gravity;

// 2. Gezegeni Değiştiren Fonksiyon
function changePlanet(planetKey) {
    const data = planets[planetKey];

    // Metinleri Güncelle
    document.getElementById("planet-name").innerText = data.name;
    document.getElementById("planet-desc").innerText = data.desc;
    document.getElementById("planet-temp").innerText = data.temp;
    document.getElementById("planet-gravity").innerText = data.gravity;

    // Resmi Animasyonlu Değiştir
    const img = document.getElementById("planet-img");
    img.style.transform = "scale(0.8)"; 
    img.style.opacity = "0"; 
    
    setTimeout(() => {
        img.src = data.img;
        img.style.transform = "scale(1)"; 
        img.style.opacity = "1"; 
    }, 300);

    currentGravity = data.gravity;
    calculateWeight();
    updateActiveButton(planetKey);
}

// 3. Kilo Hesaplama Fonksiyonu
function calculateWeight() {
    const weight = document.getElementById("user-weight").value;
    const resultBox = document.getElementById("result");

    if (weight) {
        const finalWeight = (weight * currentGravity).toFixed(1);
        resultBox.innerText = `Bu gök cismindeki kilonuz: ${finalWeight} kg`;
    } else {
        resultBox.innerText = "Bu gök cismindeki kilonuz: -- kg";
    }
}

// 4. Aktif Buton Güncelleme
function updateActiveButton(activeKey) {
    const buttons = document.querySelectorAll('.planet-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    const activeBtn = Array.from(buttons).find(btn => 
        btn.getAttribute('onclick').includes(`'${activeKey}'`)
    );
    
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}