const cartIcon = document.querySelector("#cart-icon"),
    cart = document.querySelector(".cart"),
    cartClose = document.querySelector("#cart-close");

cartIcon.addEventListener("click", () => {
    cart.classList.add("active");
});

cartClose.addEventListener("click", () => {
    cart.classList.remove("active");
});

if (document.readyState == "loading") {
    document.addEventListener("DOMContentLoaded", start);
} else {
    start();
}

function start() {
    update();
    addEvent();
}

function update() {
    addEvent();
    updateTotal();
}

function addEvent() {
    let cartRemoveBtn = document.querySelectorAll(".cart-remove");
    cartRemoveBtn.forEach((cart) => {
        cart.addEventListener("click", handleRemoveCart);
    });

    let cartQuantityInputs = document.querySelectorAll(".cart-quantity");
    cartQuantityInputs.forEach((input) => {
        input.addEventListener("change", handleChangeQuantity);
    });

    let addCartBtn = document.querySelectorAll(".add-cart");
    addCartBtn.forEach((cart) => {
        cart.addEventListener("click", handleAddCart);
    });

    let buyBtn = document.querySelector(".btn");
    buyBtn.addEventListener("click", handleBuyNow);
}

// =============== HANDLE EVENTS FUNCTIONS ==================

let itemAdd = [];

function handleAddCart() {
    let product = this.parentElement;
    let title = product.querySelector(".product-title").innerHTML;
    let price = product.querySelector(".product-price").innerHTML;
    let imgSrc = product.querySelector(".product-img").src;
    let newToAdd = {
        title,
        price,
        imgSrc,
    };

    if (itemAdd.find((el) => el.title == newToAdd.title)) {
        alert("This Item is Already Exist!");
        return;
    } else {
        itemAdd.push(newToAdd);
    }

    // Add product to cart
    let cartBoxElement = cartBoxComponent(title, price, imgSrc);
    let newNode = document.createElement("div");
    newNode.innerHTML = cartBoxElement;
    const cartContent = document.querySelector(".cart-content");
    cartContent.appendChild(newNode);
    update();
}

function handleRemoveCart() {
    this.parentElement.remove();
    itemAdd = itemAdd.filter((el) => el.title != this.parentElement.querySelector(".cart-product-title").innerHTML);

    update();
}

function handleChangeQuantity() {
    if (isNaN(this.value) || this.value < 1) {
        this.value = 1;
    }
    this.value = Math.floor(this.value);
    update();
}

function updateTotal() {
    let cartBoxes = document.querySelectorAll(".cart-box");
    const totalElement = document.querySelector(".total-price");
    let total = 0;
    cartBoxes.forEach((cartBox) => {
        let cartPrice = cartBox.querySelector(".cart-price");
        let price = parseFloat(cartPrice.innerHTML.replace("$", ""));
        let quantity = cartBox.querySelector(".cart-quantity").value;
        total += price * quantity;
    });
    totalElement.innerHTML = `$${total.toFixed(2)}`;
}

function handleBuyNow() {
    if (itemAdd.length > 0) {
        itemAdd.splice(0);
        const cartContent = document.querySelector(".cart-content");
        cartContent.innerHTML = "";
        alert("Thanks for buying\nWaiting you again");
        update();
    } else {
        alert("There is no products to buy\nPlease choose first");
        return;
    }
}

function cartBoxComponent(title, price, imgSrc) {
    return ` <div class="cart-box">
        <img src=${imgSrc} alt="" class="cart-img" />
        <div class="detail-box">
             <div class="cart-product-title">${title}</div>
                <div class="cart-price">${price}</div>
                <input type="number" value="1" class="cart-quantity" />
            </div>
            <!-- Remove Cart -->
            <i class="bx bxs-trash-alt cart-remove"></i>
          </div>
    `;
}
