
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});

const items = document.querySelectorAll(".food-card");

function showItems() {
    items.forEach(item => {
        let pos = item.getBoundingClientRect().top;
        if (pos < window.innerHeight - 50) {
            item.classList.add("show");
        }
    });
}

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const websiteInput = document.getElementById("website");
const saveInfoCheckbox = document.getElementById("saveInfo");

window.onload = function() {
    if (localStorage.getItem("saveInfo") === "true") {
        nameInput.value = localStorage.getItem("name") || "";
        emailInput.value = localStorage.getItem("email") || "";
        websiteInput.value = localStorage.getItem("website") || "";
        saveInfoCheckbox.checked = true;
    }
};

saveInfoCheckbox.addEventListener("change", function() {
    if (this.checked) {
        localStorage.setItem("saveInfo", "true");
        localStorage.setItem("name", nameInput.value);
        localStorage.setItem("email", emailInput.value);
        localStorage.setItem("website", websiteInput.value);
    } else {
        localStorage.clear();
    }
});

[nameInput, emailInput, websiteInput].forEach(input => {
    input.addEventListener("input", function() {
        if (saveInfoCheckbox.checked) {
            localStorage.setItem(this.id, this.value);
        }
    });
});

document.getElementById("commentForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Cảm ơn bạn đã gửi bình luận!");
    this.reset();
});


const chatIcon = document.getElementById("chatIcon");
const chatBox = document.getElementById("chatBox");
const closeChat = document.getElementById("closeChat");
const sendBtn = document.getElementById("sendBtn");
const chatInput = document.getElementById("chatInput");
const chatBody = document.getElementById("chatBody");


chatIcon.addEventListener("click", () => {
    chatBox.style.display = "flex";
});


closeChat.addEventListener("click", () => {
    chatBox.style.display = "none";
});


function sendMessage() {
    let text = chatInput.value.trim();
    if (text === "") return;

    chatBody.innerHTML += `<div class="user-msg">${text}</div>`;
    chatInput.value = "";

    setTimeout(() => {
        chatBody.innerHTML += `<div class="bot-msg">Cảm ơn bạn! Chúng tôi sẽ hỗ trợ sớm nhất.</div>`;
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 600);

    chatBody.scrollTop = chatBody.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);

chatInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});



window.addEventListener("scroll", showItems);
showItems();
