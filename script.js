const reasons = [

    "Your smile makes everyone happy 😊",
    "You are kind and caring 💕",
    "You always spread positive vibes ✨",
    "You are a wonderful friend 🌷",
    "You make people laugh 😂",
    "You are supportive 🤗",
    "You have a beautiful heart ❤️",
    "You are fun to talk to 💬",
    "You are creative 🎨",
    "You make memories special 📸",
    "You stay true to yourself 🌸",
    "You brighten every room ☀️",
    "You are thoughtful 💝",
    "You are friendly 🐱",
    "You inspire people 🌟",
    "You are talented 🎀",
    "You are cheerful 🍭",
    "You make life sweeter 🍰",
    "You are unique 💎",
    "You deserve all happiness 🎂"

];

const container = document.getElementById("reasons");

reasons.forEach(reason => {
    const div = document.createElement("div");
    div.classList.add("reason");
    div.innerHTML = reason;
    container.appendChild(div);
});

setInterval(() => {

            const heart = document.createElement("div");

            heart.innerHTML = "💖";

            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.top = "-20px";
            heart.style.fontSize = "25px";

            document.body.appendChild(heart);

            let pos = 0;

            const fall = setInterval(() => {

                pos += 4;
                heart.style.top = pos + "px";

                if (pos > window.innerHeight) {
                    heart.remove();
                    clearInterval(fall);
                }

            }, 20);