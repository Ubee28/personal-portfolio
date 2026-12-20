const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");

     updateThemeLabel();
     themeToggle.addEventListener('click', ()=>{
        if(root.getAttribute("data-theme") === "dark"){
            root.setAttribute("data-theme", "light");
            localStorage.setItem("data-theme", "light");
        }else{
            root.setAttribute("data-theme", "dark");
            localStorage.setItem("data-theme", "dark");
        }

        updateThemeLabel();
     })

     function updateThemeLabel(){
        if (root.getAttribute("data-theme") === "dark") {
             themeToggle.setAttribute("aria-label", "Switch to light mode");
        }else{
            themeToggle.setAttribute("aria-label", "Switch to dark mode");
        }
     }
