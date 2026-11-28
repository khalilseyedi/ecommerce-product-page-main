const hamburger = document.querySelector('#hamburger');
const close = document.querySelector('#closeIcon');
const navigation = document.querySelector('#navigationBar');
const overlay = document.querySelector('#overlay');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');
const mainImage = document.querySelector('.main-image img');
const decrement = document.querySelector('.decrement');
const count = document.querySelector('.quantity-selector .count');
const increment = document.querySelector('.increment');
const cartIcon = document.querySelector('.cart-icon');
const emptyCart = document.querySelector('.empty-cart');
const addToCart = document.querySelector('.add-to-cart');
const cart = document.querySelector('.cart');
const counterProduct = document.querySelector('#counterProduct');
const priceElement  = document.querySelector('.details-product .price');
const counting = document.querySelector('.counting');
const totalPrice = document.querySelector('.total-price');
const deleteButton = document.querySelector('.delete-icon');
const productThumbnails = document.querySelectorAll('.product-gallery .thumbnail');
const lightBox = document.querySelector('.lightBox');
const closeLightBox = document.querySelector('.close_lightBox');
const productImage = document.querySelector('.product-gallery .main-image img');
const lightBoxImage = document.querySelector('.lightBox-gallery .main-image img');
const lightBoxThumbnails = document.querySelectorAll('.lightBox .thumbnail');
const lightBoxNext = document.querySelector('.lightBox .lightBox-gallery .next');
const lightBoxPrev = document.querySelector('.lightBox .lightBox-gallery .prev');
const darkMode = document.querySelector('#darkMode');
const lightMode = document.querySelector('#lightMode');

const images = [
    './images/image-product-1.jpg',
    './images/image-product-2.jpg',
    './images/image-product-3.jpg',
    './images/image-product-4.jpg',
]
let currentIndex = 0;
let counter = 0;
let cartCount = 0;

let isCartOpen = false;

// Events hamburger icon, close icon, overlay and Escape
hamburger.addEventListener('click', () => {
   openMenu()
})
close.addEventListener('click', () => {
    closeMenu()
})
overlay.addEventListener('click', () => {
    closeMenu()
})
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMenu()
    }
})
// Hamburger Icon
function openMenu() {
    navigation.classList.add('active');
    overlay.classList.add('active');
}
// close icon
function closeMenu() {
    navigation.classList.remove('active');
    overlay.classList.remove('active');
}
// Events about change photo with next and prev
next.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.src = images[currentIndex]
})
prev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    mainImage.src = images[currentIndex]
})
// change status counter
increment.addEventListener('click', () => {
    counter++;
    count.textContent = counter;
})
decrement.addEventListener('click', () => {
    if (counter > 0){
        counter--;
        count.textContent = counter;
    }
})
// cart show or hidden with cartIcon
cartIcon.addEventListener('click', () => {
    if (!isCartOpen){
        if (cartCount === 0){
            emptyCart.classList.add('active')
        }else {
            emptyCart.classList.remove('active')
            cart.classList.add('active');
        }
    }else {
        emptyCart.classList.remove('active');
        cart.classList.remove('active');
    }
    isCartOpen = !isCartOpen;
})
// dark mode
darkMode.addEventListener('click', () => {
    darkMode.classList.add('active');
    lightMode.classList.add('active');
    document.body.classList.add('dark-theme');
})
lightMode.addEventListener('click', () => {
    darkMode.classList.remove('active');
    lightMode.classList.remove('active');
    document.body.classList.remove('dark-theme');
})
// add to cartButton
addToCart.addEventListener('click', () => {
    if (counter > 0) {
        emptyCart.classList.remove('active');
        cart.classList.add('active');
        isCartOpen = true;
        cartCount += counter;
        counterProduct.style.display = 'block';
        counterProduct.textContent = cartCount;
        updateCart()
    }
})
// update cart
function updateCart() {
    const price = Number(priceElement.textContent.replace('$', ''));
    counting.textContent = `x ${cartCount}`;
    totalPrice.textContent = `$${(cartCount * price).toFixed(2)}`;
}
// delete button in cart
deleteButton.addEventListener('click', () => {
    cart.classList.remove('active');
    emptyCart.classList.add('active');
    cartCount = 0
    counter = 0
    count.textContent = counter;
    counterProduct.style.display = 'none';
    isCartOpen = true;
    updateCart()
})
// change photo with thumbnails
productThumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        currentIndex = index;
        productThumbnails.forEach(img => {
            img.classList.remove('active')
        })
        const thumbnailImage = thumbnail.querySelector('img');
        mainImage.src = thumbnailImage.src.replace('-thumbnail', '');
        thumbnail.classList.add('active');
    })
})
// gallery modal
productImage.addEventListener('click', () => {
    if (window.innerWidth >= 768){
        lightBoxImage.src = productImage.src;
        lightBox.classList.add('active');
    }
})

//close light Box with icon and Escape key
closeLightBox.addEventListener('click', () => {
    lightBox.classList.remove('active');
})
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        lightBox.classList.remove('active');

    }
})
// change photo during lightBox with thumbnails
lightBoxThumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        currentIndex = index;
        productThumbnails.forEach((img, i) => {
            img.classList.remove('active');

            console.log(i, currentIndex);
            if (i === currentIndex) {
                img.classList.add('active');
                console.log(img.className);
            }
        })
        lightBoxThumbnails.forEach((img) => {
            img.classList.remove('active');
        })
        lightBoxImage.src = thumbnail.dataset.image;
        mainImage.src = lightBoxImage.src;
        thumbnail.classList.add('active');
    })
})
// event click in lightBox and remove it
lightBox.addEventListener('click', (e) => {
    if (e.target === lightBox){
        lightBox.classList.remove('active');
    }
})

// change photo during lightBox with next and prev
lightBoxNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage()
})
lightBoxPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage()
})
// update change photo between thumbnails and base image
function updateImage() {
    mainImage.src = images[currentIndex]
    lightBoxImage.src = images[currentIndex]

    productThumbnails.forEach((img, i) => {
        img.classList.remove('active');

        if (i === currentIndex) {
            img.classList.add('active');
        }
    });
    lightBoxThumbnails.forEach((img, i) => {
        img.classList.remove('active');
        if (i === currentIndex) {
            img.classList.add('active');
        }
    });
}