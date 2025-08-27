var swiper = new Swiper(".main-slide", {
    spaceBetween: 30,
    centeredSlides: true,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});

var swiper = new Swiper(".category-container", {
    slidesPerView: 1,
    spaceBetween: 10,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    breakpoints: {
        800: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        1100: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1300: {
            slidesPerView: 4,
            spaceBetween: 40,
        },
        1500: {
            slidesPerView: 5,
            spaceBetween: 50,
        },
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});
var swiper = new Swiper(".offer-container", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        500: {
            slidesPerView: 2,
            spaceBetween: 60,
        },
        670: {
            slidesPerView: 3,
            spaceBetween: 40,
        },
        1000: {
            slidesPerView: 4,
            spacebetween: 50,
        },
        1150: {
            slidesPerView: 5,
            spaceBetween: 40,
        },
        1400: {
            slidesPerView: 6,
            spaceBetween: 55,
        },
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});
var swiper = new Swiper(".most-container", {
    slidesPerView: 1,
    spaceBetween: 10,
    loop: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: true,
    },
    breakpoints: {
        0: {
            slidesPerView: 2,
            spaceBetween: 40,
        },
        500: {
            slidesPerView: 2,
            spaceBetween: 60,
        },
        670: {
            slidesPerView: 3,
            spaceBetween: 40,
        },
        1000: {
            slidesPerView: 4,
            spacebetween: 50,
        },
        1600: {
            slidesPerView: 5,
            spaceBetween: 40,
        },
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});
let menu = document.querySelector(".dmenu i");
let body = document.querySelector("body");
let header = document.querySelector("header");
let headerSlider = document.querySelector(".header-slider");
let headerTop = document.querySelector(".header-top");
let headerBottom = document.querySelector(".header-bottom");
let up = document.querySelector(".up");
let boxShop = document.querySelector(".shop-box");
let shopShow = document.querySelectorAll(".show-shop");
let shopHide = boxShop.querySelector(".bx");
let priceBuying = document.querySelector(".text-shopping span");

body.addEventListener("click", (e) => {
    if (!e.target.classList.contains("skip") && !e.target.classList.contains("active")) {
        headerSlider.classList.remove("active");
    }
});

let meScroll = 0;
window.addEventListener("scroll", () => {
    let currentScroll = window.scrollY;
    if (currentScroll > 0) {
        header.classList.add("showHeader");
    } else {
        header.classList.remove("showHeader");
    }

    if (window.scrollY > 0) {
        headerSlider.classList.remove("active");
        up.classList.add("show");
        headerTop.classList.add("hiddenNav");
        headerBottom.classList.add("hiddenNav");
    } else {
        up.classList.remove("show");
        headerTop.classList.remove("hiddenNav");
        headerBottom.classList.remove("hiddenNav");
    }
    meScroll = currentScroll;
});

up.addEventListener("click", () => {
    window.scroll({
        top: 0,
        behavior: "smooth",
    });
});

menu.addEventListener("click", () => {
    headerSlider.classList.add("active");
});

let offerContents = document.querySelectorAll(".offer-content");

offerContents.forEach((e, i) => {
    e.addEventListener("mouseover", () => {
        e.classList.add("show");
    });
    e.addEventListener("mouseout", () => {
        if (e.classList.contains("show")) {
            e.classList.remove("show");
        }
    });
});

let firstClick = 0;
let lastClick = 0;

document.addEventListener("mousedown", (e) => {
    firstClick = e.clientX;
});

document.addEventListener("mouseup", (e) => {
    lastClick = e.clientX;
});

shopShow.forEach((e, i) => {
    e.addEventListener("click", () => {
        boxShop.classList.add("shown");
        up.classList.remove("show");
    });
});

shopHide.addEventListener("click", () => {
    boxShop.classList.remove("shown");
    up.classList.add("show");
});

boxShop.addEventListener("click", () => {
    if (firstClick < lastClick) {
        boxShop.classList.remove("shown");
    }
});

let prod = document.querySelectorAll(".add-product");
prod.forEach((e) => {
    e.addEventListener("click", () => {
        document.querySelectorAll(".swiper-slide").forEach((x) => {
            if (x.contains(e)) {
                x.classList.add("buying");
            }
        });
    });
});

if (document.readyState == "loading") {
    document.addEventListener("DOMContentLoaded", start);
} else {
    start();
}

function start() {
    update();
    addEvents();
}

function update() {
    addEvents();
    handleGetPrice();
}

let dataPro = [];
function addEvents() {
    let remover = document.querySelectorAll(".remove");
    remover.forEach((e, i) => {
        e.addEventListener("click", handleRemoveCard);
    });

    let cartQuantitys = document.querySelectorAll(".box-quantity");
    cartQuantitys.forEach((e) => {
        e.addEventListener("change", handleQuantityChanges);
    });

    let AddProducts = document.querySelectorAll(".add-product");
    AddProducts.forEach((e) => {
        e.addEventListener("click", handleAddCarts);
    });
    let operationDone = document.querySelector(".progess-buying");
    operationDone.addEventListener("click", handleEndOperation)

}

function handleRemoveCard() {
    this.parentElement.remove();
    dataPro = dataPro.filter((el) => el.title !== this.parentElement.querySelector(".title-box").innerHTML);
    update();
}

function handleQuantityChanges() {
    if (isNaN(this.value) || this.value < 1) {
        this.value = 1;
    }
    this.value = Math.floor(this.value);
    update();
}

function handleAddCarts() {
    document.querySelectorAll(".buying").forEach((x) => {
        if (x.contains(this)) {
            let title = x.querySelector("h4").innerHTML;
            let price = x.querySelector(".current-price").innerHTML;
            let imgSrc = x.querySelector("img").src;
            let newPro = { title, price, imgSrc };
            if (dataPro.find((el) => el.title == newPro.title)) {
                alert("You have already added this product\nChoose another product to add");
                return;
            } else {
                dataPro.push(newPro);
            }
            let compainFunction = compnent(title, price, imgSrc);
            let newNode = document.createElement("div");
            newNode.innerHTML = compainFunction;
            newNode.classList.add("test-box");
            const contentBox = document.querySelector(".content-box");
            contentBox.appendChild(newNode);
            update();
        }
    });
}

function handleGetPrice() {
    let price = 0;
    let Boxes = document.querySelectorAll(".test-box");
    let PriceTotal = document.querySelector(".total-price");
    Boxes.forEach((box) => {
        let priceBox = parseFloat(box.querySelector(".price-box").innerHTML.replace("LE", ""));
        let QuantityBox = box.querySelector(".box-quantity").value;
        price += priceBox * QuantityBox;
    });
    priceBuying.textContent = price.toFixed(2)
    PriceTotal.innerHTML = `${price.toFixed(2)} LE`;
}

function compnent(title, price, imgSrc) {
    return `
            <img src=${imgSrc} alt="" />
            <div class="content">
                <h4 class="title-box">${title}</h4>
                <span class="price-box">${price}</span>
                <input type="number" value="1" class="box-quantity">
            </div>
             <i class='bx bxs-trash-alt remove'></i>
    `;
}
function handleEndOperation() {
  if (dataPro.length < 1) {
    alert("There are no products to buy\nPlease choose first!")
    return;
  }
  dataPro = [];
  const contentBox = document.querySelector(".content-box");
  contentBox.textContent = "";
  handleGetPrice();
  alert("The Operation is done")
}