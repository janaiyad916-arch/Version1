let speaking = false;
let speech;

function readText(){
    let text = document.getElementById("homeText").innerText;
    if(!speaking){
        speech = new SpeechSynthesisUtterance(text);
        speech.lang = "ar-SA";
        speechSynthesis.speak(speech);
        speaking = true;
        speech.onend = () => { speaking = false; }; // يرجع الوضع بعد انتهاء الصوت
    } else {
        speechSynthesis.cancel();
        speaking = false;
    }
}

function zoomIn(){
    document.body.style.zoom = "110%";
}

function zoomOut(){
    document.body.style.zoom = "90%";
}

function toggleMenu(){
    let nav = document.getElementById("navLinks");
    if(nav.style.display === "block"){
        nav.style.display = "none";
    } else {
        nav.style.display = "block";
    }
}
let currentZoom = 1; // نسبة التكبير الافتراضية

function zoomIn(){
    currentZoom += 0.1;
    document.body.style.transform = `scale(${currentZoom})`;
    document.body.style.transformOrigin = "top center";
}

function zoomOut(){
    currentZoom -= 0.1;
    if(currentZoom < 0.5) currentZoom = 0.5; // الحد الأدنى
    document.body.style.transform = `scale(${currentZoom})`;
    document.body.style.transformOrigin = "top center";
}

function recommendPackage() {
    let walks = prompt("كم مرة بدك الكلب يتمشى يوميًا؟ (1-4)");
    let care = prompt("هل بدك عناية كاملة (نعم / لا)؟");

    walks = parseInt(walks);

    if (walks >= 4 || care === "نعم") {
        alert("✨ ننصحك بالحزمة المميزة 🐾");
    } 
    else if (walks === 3) {
        alert("👍 ننصحك بالحزمة الكلاسيكية 🐶");
    } 
    else {
        alert("😊 حزمة اليوم الواحد مناسبة إلك 🐕");
    }
}