
// ========== ACTIVE NAVBAR ==========

let links = document.querySelectorAll(".Header2 a");

links.forEach(function(link) {

    link.onclick = function() {

        links.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    };

});


// ========== DARK MODE ==========

function darkMode() {

    document.body.classList.toggle("dark");

    let btn = document.querySelector(".theme-btn");

    if(document.body.classList.contains("dark")) {
        btn.innerHTML = "☀️";
    }

    else {
        btn.innerHTML = "🌙";
    }

}


// ========== CONTACT FORM ==========

function sendMessage(event) {

    event.preventDefault();

    alert("Thank You! Your message has been received.");

    event.target.reset();

}
