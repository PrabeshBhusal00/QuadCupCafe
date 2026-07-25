
document.addEventListener("DOMContentLoaded", function () {

    
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            menuToggle.textContent =
                navLinks.classList.contains("active")
                ? "✕"
                : "☰";

        });

    }

    

    const links = document.querySelectorAll(".nav-links a");

    links.forEach(function(link){

        link.addEventListener("click", function(){

            if(navLinks){

                navLinks.classList.remove("active");

            }

            if(menuToggle){

                menuToggle.textContent = "☰";

            }

        });

    });

    

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function(){

        if(window.scrollY > 30){

            navbar.style.boxShadow =
            "0 8px 20px rgba(0,0,0,0.12)";

        }

        else{

            navbar.style.boxShadow =
            "0 5px 20px rgba(0,0,0,0.08)";

        }

    });



    document.querySelectorAll('a[href^="#"]').forEach(function(anchor){

        anchor.addEventListener("click", function(e){

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if(target){

                e.preventDefault();

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

   

    const animatedItems = document.querySelectorAll(

        ".card, .feature-card, .benefit-card, .gallery-item, .menu-card, .info-card"

    );

    const observer = new IntersectionObserver(function(entries){

        entries.forEach(function(entry){

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";

                entry.target.style.transform = "translateY(0)";

            }

        });

    },{

        threshold:0.15

    });

    animatedItems.forEach(function(item){

        item.style.opacity = "0";

        item.style.transform = "translateY(30px)";

        item.style.transition =

        "all .6s ease";

        observer.observe(item);

    });

    
    const year = document.getElementById("year");

    if(year){

        year.textContent =

        new Date().getFullYear();

    }

});