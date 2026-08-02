// Maximum drinks allowed in group
let groupCount = 0;

// ----------------------------
// Load Default Drinks
// ----------------------------
const loadAllDrinks = () => {
    fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
        .then(res => res.json())
        .then(data => {
            displayDrinks(data.drinks);
        });
};

// ----------------------------
// Display Drinks
// ----------------------------
const displayDrinks = (drinks) => {

    const productContainer = document.getElementById("product-container");

    // Clear previous drinks
    productContainer.innerHTML = "";

    if (drinks == null) {
        productContainer.innerHTML = `
            <h2 class="text-danger text-center mt-5">
                No Drink Found
            </h2>
        `;
        return;
    }

    drinks.forEach((drink) => {

        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <img class="card-img" src="${drink.strDrinkThumb}" alt="">

            <h3>${drink.strDrink}</h3>

            <h5>Category : ${drink.strCategory}</h5>

            <p>
                ${drink.strInstructions.slice(0,15)}...
            </p>

            <button
                onclick="handleAddToGroup('${drink.strDrink}')">

                Add To Group

            </button>

            <button
                onclick="showDetails('${drink.idDrink}')">

                Details

            </button>
        `;

        productContainer.appendChild(div);

    });

};

// ----------------------------
// Search Drink
// ----------------------------
const searchDrink = () => {

    const text = document.getElementById("search-box").value;

    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${text}`)
        .then(res => res.json())
        .then(data => {

            displayDrinks(data.drinks);

        });

};

// ----------------------------
// Add To Group
// ----------------------------
const handleAddToGroup = (name) => {

    if (groupCount >= 7) {

        alert("You can't add more than 7 drinks.");

        return;
    }

    groupCount++;

    document.getElementById("count").innerText = groupCount;

    const container =
        document.getElementById("cart-main-container");

    const div = document.createElement("div");

    div.classList.add("cart-info");

    div.innerHTML = `
        <p>${groupCount}. ${name}</p>
    `;

    container.appendChild(div);

};

// ----------------------------
// Drink Details
// ----------------------------
const showDetails = (id) => {

    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)

        .then(res => res.json())

        .then(data => {

            const drink = data.drinks[0];

            document.getElementById("modalTitle").innerText =
                drink.strDrink;

            document.getElementById("modalBody").innerHTML = `

                <img
                    src="${drink.strDrinkThumb}"
                    class="img-fluid mb-3">

                <h5>
                    Category :
                    ${drink.strCategory}
                </h5>

                <h5>
                    Alcoholic :
                    ${drink.strAlcoholic}
                </h5>

                <h5>
                    Glass :
                    ${drink.strGlass}
                </h5>

                <h5>
                    Instructions
                </h5>

                <p>
                    ${drink.strInstructions}
                </p>

            `;

            const modal =
                new bootstrap.Modal(
                    document.getElementById("drinkModal")
                );

            modal.show();

        });

};

// ----------------------------
// Load Default Drinks
// ----------------------------
loadAllDrinks();