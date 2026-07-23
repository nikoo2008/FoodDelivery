// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();


// isotope js
$(window).on('load', function () {
    $('.filters_menu li').click(function () {
        $('.filters_menu li').removeClass('active');
        $(this).addClass('active');

        var data = $(this).attr('data-filter');
        $grid.isotope({
            filter: data
        })
    });

    var $grid = $(".grid").isotope({
        itemSelector: ".all",
        percentPosition: false,
        masonry: {
            columnWidth: ".all"
        }
    })
});

// nice select
$(document).ready(function() {
    $('select').niceSelect();
  });

/** google_map js **/
function myMap() {
    var mapProp = {
        center: new google.maps.LatLng(40.712775, -74.005973),
        zoom: 18,
    };
    var map = new google.maps.Map(document.getElementById("googleMap"), mapProp);
}

// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        768: {
            items: 2
        },
        1000: {
            items: 2
        }
    }
});

/* ==========================================================
   FOODEXPRESS SHOPPING CART
   Add this at the END of custom.js
========================================================== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Cart badge
function updateBadge() {
    let badge = document.getElementById("cart-count");

    if (!badge) return;

    let total = 0;

    cart.forEach(item => {
        total += item.quantity;
    });

    badge.innerHTML = total;
}

// Add product
function addToCart(name, price, image) {

    let item = cart.find(p => p.name === name);

    if (item) {
        item.quantity++;
    } else {

        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });

    }

    saveCart();
    updateBadge();

    alert(name + " added to cart!");

}

// Increase quantity
function increase(index) {

    cart[index].quantity++;

    saveCart();

    renderCart();

    updateBadge();

}

// Decrease quantity
function decrease(index) {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();

    renderCart();

    updateBadge();

}

// Remove product
function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    renderCart();

    updateBadge();

}

// Render Cart
function renderCart() {

    let body = document.getElementById("cartItems");

    if (!body) return;

    body.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        body.innerHTML = `
        <tr>
            <td colspan="3" class="text-center">
                Your Cart is Empty
            </td>
        </tr>
        `;

        let grand = document.getElementById("grandTotal");

        if (grand)
            grand.innerHTML = "$0";

        return;
    }

    cart.forEach((item, index) => {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        body.innerHTML += `

<tr>

<td>

${item.name}

<br>

<button class="btn btn-sm btn-danger mt-2"

onclick="removeItem(${index})">

Remove

</button>

</td>

<td>

<button class="btn btn-warning btn-sm"

onclick="decrease(${index})">

-

</button>

&nbsp; ${item.quantity} &nbsp;

<button class="btn btn-warning btn-sm"

onclick="increase(${index})">

+

</button>

</td>

<td>

$${subtotal}

</td>

</tr>

`;

    });

    let grand = document.getElementById("grandTotal");

    if (grand)
        grand.innerHTML = "$" + total;

}

// Checkout
function placeOrder() {

    let address = document.getElementById("address");

    let time = document.getElementById("deliveryTime");

    if (!address || address.value.trim() === "") {

        alert("Please enter delivery address");

        return;

    }

    localStorage.setItem(
        "deliveryAddress",
        address.value
    );

    localStorage.setItem(
        "deliveryTime",
        time.value
    );

    localStorage.removeItem("cart");

    window.location = "tracking.html";

}

// Payment
function confirmPayment() {

    alert("Payment Successful!");

    let paymentModal = document.getElementById("paymentModal");

    if (paymentModal) {

        if (typeof bootstrap !== "undefined") {

            let modal = bootstrap.Modal.getInstance(paymentModal);

            if (modal) modal.hide();

        } else if (typeof $ !== "undefined") {

            $(paymentModal).modal("hide");

        }

    }

    let locationModal = document.getElementById("locationModal");

    if (locationModal) {

        if (typeof bootstrap !== "undefined") {

            new bootstrap.Modal(locationModal).show();

        } else if (typeof $ !== "undefined") {

            $(locationModal).modal("show");

        }

    }

}

// Load when page opens
document.addEventListener("DOMContentLoaded", function () {

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    updateBadge();

    renderCart();

});