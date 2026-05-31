let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

emailjs.init({
    publicKey: "1oTSlwgmLUMmf8iNO",
});


const form = document.getElementById("contact-form");
console.log(form);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs
        .sendForm(
            "service_dqmpcif",
            "template_r0ys938",
            form
        )
        .then(() => {
            alert("Message sent successfully!");
            form.reset();
        })
        .catch((error) => {
    console.log("FULL ERROR:", error);
    console.log("STATUS:", error.status);
    console.log("TEXT:", error.text);
            alert("Failed to send message.");
        });
});

menuIcon.onclick = ()=>{
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
}