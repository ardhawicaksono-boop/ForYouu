let text = "Untuk kamu, Zzziitull.";
let i = 0;

function typingEffect() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 60);
    }
}
typingEffect();

/* text muncul satu-satu */
let paragraphs = document.querySelectorAll("#text-top p");
let index = 0;

function showText() {
    if (index < paragraphs.length) {
        paragraphs[index].classList.add("show");
        index++;
        setTimeout(showText, 1400);
    }
}
setTimeout(showText, 1500);

/* tombol */
function nextPage() {
    document.body.classList.add("warm");

    let next = document.getElementById("next");
    let btn = document.getElementById("btn");

    btn.style.display = "none";
    next.classList.add("show");

    // munculin text bawah
    let nextTexts = document.querySelectorAll("#next p");
    nextTexts.forEach((p, i) => {
        setTimeout(() => {
            p.classList.add("show");
        }, i * 800);
    });

    // scroll
    setTimeout(() => {
        next.scrollIntoView({ behavior: "smooth" });
    }, 300);

    // nama muncul terakhir
    setTimeout(() => {
        document.getElementById("from").style.opacity = 1;
    }, 2500);
}