const allproduct = () => {
    fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
        .then((res) => res.json())
        .then((data) => {
            show_product(data.drinks);
        });
};

const show_product = (products) => {
    const productholder = document.getElementById("product_container");
    productholder.innerHTML = "";
    if (!products) {
        productholder.innerHTML = "<h3>Your Searched Drink Is Not Found</h3>";
        return;
    }

    products.forEach((product) => {
        const div = document.createElement("div");
        div.innerHTML = `
            <div class = "indivutual-product">
            <img class="imgmodify" src="${product.strDrinkThumb}" alt="${product.strDrink}" />
            <h2 class="details1">Name: ${product.strGlass}</h2>
            <h3 class="details2">Category: ${product.strCategory}</h3>
            <h4 class="details3">Instructions: ${product.strInstructions.slice(0, 50)}...</h4>
            <button class="button_modify"onclick="addToCart('${product.strDrinkThumb}','${product.strGlass}')">Add to Cart</button>
            <button class="button_modify1"onclick="showDetails('${product.idDrink}')">Details</button>
            </div>
        `
            ;
        productholder.appendChild(div);
    });
};

const searchfun = (inner_text) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inner_text}`)
        .then((response) => response.json())
        .then((data) => {
            show_product(data.drinks);
        });
};

document.getElementById("search_button").addEventListener("click", () => {
    const inputtext = document.getElementById("inner_text").value.trim();
    if (inputtext != "") {
        searchfun(inputtext);
    }
});

const showDetails = (id) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then((res) => res.json())
        .then((data) => {
            details(data.drinks);
        });

};

const details = (products) => {
    const product_holder = document.getElementById("details");
    product_holder.innerHTML = ``;
    product_holder.style.display = "flex";

    products.forEach((product) => {
        const div = document.createElement("div");
        div.classList.add("details_modify");
        div.innerHTML = `
            <h2 class="detailsname">${product.strGlass}</h2>
            <img class="imgmodify" src="${product.strDrinkThumb}" alt="${product.strDrink}" />
            <h1 class="details1">Details</h1>
            <h3 class="details2">Category: ${product.strCategory}</h3>
            <h3 class="details3">Alcoholic: ${product.strAlcoholic}</h3>
            <h4 class="details3">Instructions: ${product.strInstructionsDE.slice(0, 50)}...</h4>
            <button onclick="close_function()">Close</button>
        `;
        product_holder.appendChild(div);
    });

};

const close_function = () => {
    const product_holder = document.getElementById("details");
    product_holder.innerHTML = "";
    product_holder.style.display = "none";
};

const addToCart = (img, name) => {
    const adddiv = document.getElementsByClassName("adddiv")[0];
    let count = document.getElementById("count").innerText;
    let convertedcount = parseInt(count);
    convertedcount = convertedcount + 1;
    if (convertedcount <= 7) {
        document.getElementById("count").innerText = convertedcount;

        console.log(convertedcount, img, name);
        const div = document.createElement("div");
        div.classList.add("newdivmodify");
        div.innerHTML = `
        <p class="sl">${convertedcount}</p>
        <img class='img' class="add_cart" src="${img}"/>
        <p class='name'>${name}</p>
    `;
        adddiv.appendChild(div);
    }
    else {
        alert("You have already added 7 items to the cart.");
    }
};

allproduct();
