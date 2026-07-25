
document.addEventListener("DOMContentLoaded", function () {

    const menuContainer = document.getElementById("menu-container");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let menuItems = [];

 
    fetch("./data/menu.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("HTTP Error: " + response.status);
            }
            return response.json();
        })
        .then(data => {
            menuItems = data;
            displayMenu(menuItems);
        })
        .catch(error => {
            console.error("Fetch Error:", error);

            menuContainer.innerHTML = `
                <div class="no-items">
                    <h3>Menu could not be loaded.</h3>
                    <p>${error.message}</p>
                </div>
            `;
        });

    
    function displayMenu(items) {

        if (!menuContainer) return;

        if (items.length === 0) {

            menuContainer.innerHTML = `

                <div class="no-items">

                    <h3>No menu items found.</h3>

                </div>

            `;

            return;

        }

        menuContainer.innerHTML = "";

        items.forEach(function (item) {

            menuContainer.innerHTML += `

                <div class="menu-card">

                    <img src="${item.image}" alt="${item.name}">

                    <div class="menu-content">

                        <div class="menu-header">

                            <h3>${item.name}</h3>

                            <span class="price">NPR ${item.price}</span>

                        </div>

                        <p>${item.description}</p>

                        <span class="category">

                            ${item.category}

                        </span>

                    </div>

                </div>

            `;

        });

    }

    
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            const category = button.dataset.filter;

            if (category === "all") {

                displayMenu(menuItems);

                return;

            }

            const filteredItems = menuItems.filter(function (item) {

                return item.category.toLowerCase() === category.toLowerCase();

            });

            displayMenu(filteredItems);

        });

    });

});