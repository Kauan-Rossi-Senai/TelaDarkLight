let icon = document.getElementById("icon");

let main = document.querySelector("main");
let h1 = document.querySelector("h1");

icon.addEventListener("click", function(){
    icon.classList.toggle("fa-sun");
    icon.classList.toggle("fa-moon");
    

    main.classList.toggle("dark");
    h1.classList.toggle("dark");
})