// ========================================
// MENU
// ========================================

const menu = [

    {
        name: "Buffalo Bites",
        category: "wings",
        emoji: "🍗",
        sizes: {
            S: 100,
            M: 150,
            L: 200
        }
    },

    {
        name: "Buffalo Wings",
        category: "wings",
        emoji: "🍗",
        sizes: {
            S: 125,
            M: 175,
            L: 225
        }
    },

    {
        name: "Battered Bites",
        category: "wings",
        emoji: "🍗",
        sizes: {
            S: 100,
            M: 150,
            L: 200
        }
    },

    {
        name: "Battered Wings",
        category: "wings",
        emoji: "🍗",
        sizes: {
            S: 125,
            M: 175,
            L: 225
        }
    },

    {
        name: "Teriyaki Bites",
        category: "wings",
        emoji: "🍗",
        sizes: {
            S: 100,
            M: 150,
            L: 200
        }
    },

    {
        name: "Teriyaki Wings",
        category: "wings",
        emoji: "🍗",
        sizes: {
            S: 125,
            M: 175,
            L: 225
        }
    },

    {
        name: "Tapa",
        category: "meals",
        emoji: "🥩",
        sizes: {
            S: 120,
            M: 170,
            L: 220
        }
    },

    {
        name: "Fries",
        category: "snacks",
        emoji: "🍟",
        sizes: {
            S: 50,
            M: 100,
            L: 150
        }
    },

    {
        name: "Cheese Stick",
        category: "snacks",
        emoji: "🧀",
        price: 50
    },

    {
        name: "Dynamite",
        category: "snacks",
        emoji: "🌶️",
        price: 100
    },

    {
        name: "Sizzling Hotdog",
        category: "meals",
        emoji: "🌭",
        price: 100
    },

    {
        name: "Cheesy Buttered Corn",
        category: "snacks",
        emoji: "🌽",
        price: 100
    },

    {
        name: "BBQ Ribs",
        category: "meals",
        emoji: "🍖",
        price: 350
    },

    {
        name: "Shanghai",
        category: "snacks",
        emoji: "🥟",
        price: 10
    },

    {
        name: "Buffalo Sauce",
        category: "snacks",
        emoji: "🥣",
        price: 10
    },

    {
        name: "Teriyaki Sauce",
        category: "snacks",
        emoji: "🥣",
        price: 10
    },

    {
        name: "Fried Rice",
        category: "meals",
        emoji: "🍚",
        price: 15
    },

    {
        name: "Plain Rice",
        category: "meals",
        emoji: "🍚",
        price: 12
    }

];


// ========================================
// CART
// ========================================

function getCart() {

    return JSON.parse(
        localStorage.getItem("aqusilogCart") || "[]"
    );

}


function saveCart(cart) {

    localStorage.setItem(
        "aqusilogCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}


function updateCartCount() {

    const cart = getCart();

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const element =
        document.getElementById("cartCount");

    if (element) {

        element.textContent = count;

    }

}


function addToCart(name, price, size) {

    const cart = getCart();

    const key =
        name + "-" + size;


    const existing =
        cart.find(item => item.key === key);


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            key: key,

            name: name,

            price: price,

            size: size,

            quantity: 1

        });

    }


    saveCart(cart);


    alert(
        name +
        (size ? " (" + size + ")" : "") +
        " added to cart!"
    );

}


// ========================================
// DISPLAY MENU
// ========================================

function displayMenu(category = "all") {

    const container =
        document.getElementById("menuGrid");


    if (!container) return;


    container.innerHTML = "";


    const filtered =
        category === "all"
            ? menu
            : menu.filter(
                item => item.category === category
            );


    filtered.forEach(item => {


        const card =
            document.createElement("div");


        card.className =
            "menu-card";


        let selectedSize =
            item.sizes
                ? Object.keys(item.sizes)[0]
                : "";


        let price =
            item.sizes
                ? item.sizes[selectedSize]
                : item.price;


        let sizeHTML = "";


        if (item.sizes) {

            sizeHTML = `

                <div class="size-buttons">

                    <button
                        class="size-btn selected"
                        onclick="selectSize(this, '${item.name}', 'S', ${item.sizes.S})">

                        S<br>
                        ₱${item.sizes.S}

                    </button>


                    <button
                        class="size-btn"
                        onclick="selectSize(this, '${item.name}', 'M', ${item.sizes.M})">

                        M<br>
                        ₱${item.sizes.M}

                    </button>


                    <button
                        class="size-btn"
                        onclick="selectSize(this, '${item.name}', 'L', ${item.sizes.L})">

                        L<br>
                        ₱${item.sizes.L}

                    </button>

                </div>

            `;

        }


        card.innerHTML = `

            <div class="food-image">

                ${item.emoji}

            </div>


            <h3>
                ${item.name}
            </h3>


            <p>
                ${
                    item.sizes
                        ? "Choose your size"
                        : "Single serving"
                }
            </p>


            ${sizeHTML}


            <div class="menu-bottom">

                <span class="price">

                    ₱${price}

                </span>


                <button
                    class="btn small"
                    onclick="addMenuItem(this, '${item.name}', ${price}, '${selectedSize}')">

                    + Add

                </button>

            </div>

        `;


        container.appendChild(card);

    });

}


// ========================================
// SELECT SIZE
// ========================================

function selectSize(
    button,
    name,
    size,
    price
) {

    const parent =
        button.parentElement;


    parent
        .querySelectorAll(".size-btn")
        .forEach(btn => {

            btn.classList.remove(
                "selected"
            );

        });


    button.classList.add(
        "selected"
    );


    const card =
        button.closest(".menu-card");


    const priceElement =
        card.querySelector(".price");


    priceElement.textContent =
        "₱" + price;


    const addButton =
        card.querySelector(".btn.small");


    addButton.setAttribute(
        "data-price",
        price
    );


    addButton.setAttribute(
        "data-size",
        size
    );

}


// ========================================
// ADD MENU ITEM
// ========================================

function addMenuItem(
    button,
    name,
    originalPrice,
    originalSize
) {

    const price =
        button.getAttribute(
            "data-price"
        ) || originalPrice;


    const size =
        button.getAttribute(
            "data-size"
        ) || originalSize;


    addToCart(
        name,
        Number(price),
        size
    );

}


// ========================================
// FILTER MENU
// ========================================

function filterMenu(
    category,
    button
) {

    document
        .querySelectorAll(".category")
        .forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });


    button.classList.add(
        "active"
    );


    displayMenu(category);

}


// ========================================
// DISPLAY CART
// ========================================

function displayCart() {

    const container =
        document.getElementById(
            "cartItems"
        );


    if (!container) return;


    const cart =
        getCart();


    container.innerHTML = "";


    let subtotal = 0;


    if (cart.length === 0) {

        container.innerHTML = `

            <div style="
                text-align:center;
                padding:30px;
                color:#777;
            ">

                🛒

                <br><br>

                Your cart is empty.

                <br><br>

                <a
                    href="menu.html"
                    style="
                        color:#d95025;
                        font-weight:bold;
                    ">

                    Browse Menu

                </a>

            </div>

        `;

    }


    cart.forEach(item => {

        subtotal +=
            item.price *
            item.quantity;


        const div =
            document.createElement(
                "div"
            );


        div.className =
            "cart-item";


        div.innerHTML = `

            <div>

                <strong>
                    ${item.name}
                </strong>

                <br>

                <small>

                    ${
                        item.size
                            ? "Size: " +
                              item.size +
                              " • "
                            : ""
                    }

                    ₱${item.price}

                </small>

            </div>


            <div class="qty">

                <button
                    onclick="changeQuantity('${item.key}', -1)">

                    −

                </button>


                <span>
                    ${item.quantity}
                </span>


                <button
                    onclick="changeQuantity('${item.key}', 1)">

                    +

                </button>

            </div>

        `;


        container.appendChild(
            div
        );

    });


    const delivery =
        document.getElementById(
            "orderType"
        )?.value === "Delivery"
            ? 50
            : 0;


    document.getElementById(
        "subtotal"
    ).textContent =
        "₱" + subtotal;


    document.getElementById(
        "deliveryFee"
    ).textContent =
        "₱" + delivery;


    document.getElementById(
        "total"
    ).textContent =
        "₱" +
        (subtotal + delivery);


    updateCartCount();

}


// ========================================
// CHANGE QUANTITY
// ========================================

function changeQuantity(
    key,
    amount
) {

    let cart =
        getCart();


    const item =
        cart.find(
            item => item.key === key
        );


    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                item => item.key !== key
            );

    }


    saveCart(cart);


    displayCart();

}


// ========================================
// CLEAR CART
// ========================================

function clearCart() {

    localStorage.removeItem(
        "aqusilogCart"
    );


    displayCart();


    updateCartCount();

}


// ========================================
// CHECKOUT
// ========================================

const orderForm =
    document.getElementById(
        "orderForm"
    );


if (orderForm) {

    orderForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const cart =
                getCart();


            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                return;

            }


            const name =
                document.getElementById(
                    "customerName"
                ).value;


            const orderNumber =
                "AQ-" +
                Date.now()
                    .toString()
                    .slice(-6);

            const newOrder = {

    id: orderNumber,

    customer: name,

    items: cart.map(item =>
        item.name +
        " x" +
        item.quantity
    ).join(", "),

    total: cart.reduce(
        (sum, item) =>
            sum +
            (item.price * item.quantity),
        0
    ),

    type:
        document.getElementById(
            "orderType"
        ).value,

    payment:
        document.getElementById(
            "paymentMethod"
        ).value,

    status: "Pending"

};


const currentOrders =
    JSON.parse(
        localStorage.getItem(
            "aqusilogOrders"
        ) || "[]"
    );


currentOrders.unshift(
    newOrder
);


localStorage.setItem(
    "aqusilogOrders",
    JSON.stringify(
        currentOrders
    )
);        


            document.getElementById(
                "orderNumber"
            ).textContent =
                orderNumber;




            document.getElementById(
                "successModal"
            ).style.display =
                "grid";


            localStorage.removeItem(
                "aqusilogCart"
            );


            updateCartCount();

        }
    );

}


// ========================================
// DELIVERY FEE UPDATE
// ========================================

const orderType =
    document.getElementById(
        "orderType"
    );


if (orderType) {

    orderType.addEventListener(
        "change",
        displayCart
    );

}


// ========================================
// START
// ========================================

updateCartCount();

// ========================================
// CUSTOMER ORDERS
// ========================================

let orders = JSON.parse(
    localStorage.getItem("aqusilogOrders")
);


if (!orders) {

    orders = [

        {
            id: "AQ-1005",
            customer: "Sophia Garcia",
            items: "Battered Bites x2, Cheese Stick x1",
            total: 250,
            type: "Delivery",
            payment: "Cash",
            status: "Pending"
        },

        {
            id: "AQ-1004",
            customer: "Mark Dela Cruz",
            items: "Teriyaki Wings x2",
            total: 350,
            type: "Pickup",
            payment: "Cash",
            status: "Preparing"
        },

        {
            id: "AQ-1003",
            customer: "Angela Cruz",
            items: "BBQ Ribs x1, Plain Rice x2",
            total: 374,
            type: "Delivery",
            payment: "GCash",
            status: "Completed"
        },

        {
            id: "AQ-1002",
            customer: "John Reyes",
            items: "Buffalo Bites x1, Fries x1",
            total: 150,
            type: "Pickup",
            payment: "Cash",
            status: "Pending"
        },

        {
            id: "AQ-1001",
            customer: "Maria Santos",
            items: "Buffalo Wings x2",
            total: 350,
            type: "Delivery",
            payment: "GCash",
            status: "Preparing"
        }

    ];


    localStorage.setItem(
        "aqusilogOrders",
        JSON.stringify(orders)
    );

}


// ========================================
// DISPLAY ORDERS
// ========================================

function displayOrders(
    filter = "All"
) {

    const table =
        document.getElementById(
            "ordersTable"
        );


    if (!table) return;


    orders =
        JSON.parse(
            localStorage.getItem(
                "aqusilogOrders"
            )
        ) || [];


    table.innerHTML = "";


    let filteredOrders = orders;


    if (filter !== "All") {

        filteredOrders =
            orders.filter(
                order =>
                    order.status === filter
            );

    }


    filteredOrders.forEach(order => {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>

                <strong>
                    ${order.id}
                </strong>

            </td>


            <td>

                <strong>
                    ${order.customer}
                </strong>

            </td>


            <td>

                <span class="order-items">
                    ${order.items}
                </span>

            </td>


            <td>

                <strong class="order-price">
                    ₱${order.total}
                </strong>

            </td>


            <td>

                <span class="type-badge">
                    ${order.type}
                </span>

            </td>


            <td>

                ${order.payment}

            </td>


            <td>

                <span class="
                    status-badge
                    status-${order.status.toLowerCase()}
                ">

                    ${order.status}

                </span>

            </td>


            <td>

                <select
                    class="status-select"
                    onchange="
                        updateOrderStatus(
                            '${order.id}',
                            this.value
                        )
                    ">

                    <option
                        ${
                            order.status === "Pending"
                            ? "selected"
                            : ""
                        }>

                        Pending

                    </option>


                    <option
                        ${
                            order.status === "Preparing"
                            ? "selected"
                            : ""
                        }>

                        Preparing

                    </option>


                    <option
                        ${
                            order.status === "Completed"
                            ? "selected"
                            : ""
                        }>

                        Completed

                    </option>


                    <option
                        ${
                            order.status === "Cancelled"
                            ? "selected"
                            : ""
                        }>

                        Cancelled

                    </option>

                </select>

            </td>

        `;


        table.appendChild(row);

    });


    updateOrderStatistics();

}


// ========================================
// UPDATE ORDER STATUS
// ========================================

function updateOrderStatus(
    id,
    newStatus
) {

    const order =
        orders.find(
            order => order.id === id
        );


    if (!order) return;


    order.status =
        newStatus;


    localStorage.setItem(
        "aqusilogOrders",
        JSON.stringify(orders)
    );


    displayOrders();


}


// ========================================
// FILTER ORDERS
// ========================================

function filterOrders(
    status,
    button
) {

    document
        .querySelectorAll(".order-filter")
        .forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });


    button.classList.add(
        "active"
    );


    displayOrders(status);

}


// ========================================
// ORDER STATISTICS
// ========================================

function updateOrderStatistics() {

    const total =
        orders.length;


    const sales =
        orders
            .filter(
                order =>
                    order.status !== "Cancelled"
            )
            .reduce(
                (sum, order) =>
                    sum + order.total,
                0
            );


    const pending =
        orders.filter(
            order =>
                order.status === "Pending"
        ).length;


    const preparing =
        orders.filter(
            order =>
                order.status === "Preparing"
        ).length;


    const totalElement =
        document.getElementById(
            "totalOrders"
        );


    const salesElement =
        document.getElementById(
            "totalSales"
        );


    const pendingElement =
        document.getElementById(
            "pendingOrders"
        );


    const preparingElement =
        document.getElementById(
            "preparingOrders"
        );


    if (totalElement)
        totalElement.textContent =
            total;


    if (salesElement)
        salesElement.textContent =
            "₱" + sales;


    if (pendingElement)
        pendingElement.textContent =
            pending;


    if (preparingElement)
        preparingElement.textContent =
            preparing;


}


// ========================================
// DATE
// ========================================

const todayDate =
    document.getElementById(
        "todayDate"
    );


if (todayDate) {

    todayDate.textContent =
        new Date().toLocaleDateString(
            "en-PH",
            {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            }
        );

}
