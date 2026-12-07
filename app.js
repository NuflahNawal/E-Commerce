var allProducts = {
    fashion: {
        jackets: {
            img: "img/Fashion/jacket.jpg",
            brand: "Zara",
            name: "Jeep Spirit – Asymmetric Hooded Jacket",
            discription: "Modern oversized black hooded jacket featuring a stylish asymmetric snap-button front, high neck collar, and deep side pockets.",
            Price: "$79.99",
        },
        "Long Coat": {
            img: "img/Fashion/longCoat.jpg",
            brand: "Zara",
            name: "Tailored Double-Breasted Long Coat",
            discription: "Classic black double-breasted trench coat featuring sharp notched lapels, buttoned cuffs, and a flattering tailored waist.",
            Price: "$120.99",
        },
        dress: {
            img: "img/Fashion/Elegant Navy Bow Dress💗🦋.jpg",
            brand: "Mango",
            name: "Elegant Navy Bow Maxi Dress",
            discription: "Classy navy blue maxi dress featuring a Mandarin collar with delicate bow knots, puffy bishop sleeves, and a flowy pleated skirt.",
            Price: "$28.00",
        },
        hat: {
            img: "img/Fashion/hat.jpg",
            brand: "Breakout",
            name: "Chic Cream Baker Girl Cap",
            discription: "Vintage-inspired cream newsboy cap featuring a structured brim and a sleek gold-buckled strap detail.",
            Price: "$28.00",
        },
        pant: {
            img: "img/Fashion/pants.jpg",
            brand: "Outfitters",
            name: "High-Waisted Pleated Wide-Leg Trousers",
            discription: "Tailored high-waisted wide-leg pants with front pleats and belt loops for a chic, effortless silhouette.",
            Price: "$28.00",
        },
        shirt: {
            img: "img/Fashion/Cream Blouse Outfit _ Brown.jpg",
            brand: "Khaadi",
            name: "Cream Textured Pearl-Button Blouse",
            discription: "Soft cream textured blouse featuring a classic Peter Pan collar, pearl-style buttons, and voluminous bishop sleeves.",
            Price: "$28.00",

        },
        scarf: {
            img: "img/Fashion/scarf.jpg",
            brand: "Sapphire",
            name: "Cozy Cream Fringed Scarf",
            discription: "Soft, warm cream winter scarf finished with classic tasseled fringe edges for effortless layering.",
            Price: "$28.00",
        },
        hijab: {
            img: "img/Fashion/hijab.jpg",
            brand: "Limelight",
            name: "Mauve Chiffon Drape Hijab",
            discription: "Lightweight, breathable dusty-mauve chiffon hijab with a smooth, effortless drape for everyday elegance",
            Price: "$28.00",
        }
    },
    makeUp: {
        foundation: {
            img: "img/makeup/Fenty Beauty Pro Filt'r Foundation.jpg",
            brand: "Fenty Beauty",
            name: "Pro Filt'r Soft Matte Longwear Foundation",
            discription: "Lightweight, long-wear foundation with buildable coverage and a smooth, soft-matte finish.",
            Price: "$28.00",
        },
        mascara: {
            img: "img/makeup/Maybelline Lash Sensational Sky High Washable Mascara.jpg",
            brand: "Maybelline",
            name: "Lash Sensational Sky High Mascara",
            discription: "Bamboo-infused lengthening mascara with a flex-tower brush that delivers limitless volume and sky-high length without clumping.",
            Price: "$28.00",
        },
        "liquid Blush": {
            img: "img/makeup/Best Liquid Blush for a Dewy Glow _ Rare Beauty Soft Pinch Viral Makeup Must Have.jpg",
            brand: "Rare Beauty",
            name: "Soft Pinch Liquid Blush",
            discription: "Weightless, long-lasting liquid blush that blends effortlessly for a soft, healthy flush of color all day.",
            Price: "$28.00",
        },
        lipstick: {
            img: "img/makeup/Macximal Silky Matte - Ruby Woo by MAC for Women _ Classic & Elegent Look.jpg",
            brand: "MAC Cosmetic",
            name: "Ruby Woo Retro Matte Lipstick",
            discription: "Iconic vivid blue-red lipstick with an intense, long-wearing retro matte finish and rich color payoff.",
            Price: "$28.00",
        },
        Eyeshadow: {
            img: "img/makeup/Huda Beauty Nude Palette Holiday 2018 SWATCHES - Beauty Trends and Latest Makeup Collections _ Chic Profile.jpg",
            brand: "Huda Beauty",
            name: "Nude Obsessions Eyeshadow Palette",
            discription: "Compact 9-pan eyeshadow palette featuring rich, blendable matte and shimmer nude shades for effortless day-to-night looks.",
            Price: "$28.00",
        },
        concealar: {
            img: "img/makeup/NARS Radiant Creamy Concealer _ Makeup Must-Have ✨.jpg",
            brand: "NARS",
            name: "Radiant Creamy Concealer",
            discription: "Multi-action, creaseless liquid concealer that brightens, corrects, and hydrates with a natural, luminous finish.",
            Price: "$28.00",
        },
        "lip Gloss": {
            img: "img/makeup/NYX Butter Gloss Cinnamon Roll for Dusty Nude Mauve Shine _ Non-Sticky Lip Gloss.jpg",
            brand: "NYX Professional Makeup",
            name: "Butter Gloss Non-Sticky Lip Gloss",
            discription: "Silky, non-sticky lip gloss offering sheer-to-medium coverage with a sweet scent and high-shine finish.",
            Price: "$28.00",
        },
        "setting Powder": {
            img: "img/makeup/Charlotte Tilbury Airbrush Flawless Blur Loose Powder _ Soft-Focus Finish.jpg",
            brand: "Charlotte Tilbur",
            name: "Airbrush Flawless Finish Setting Powder",
            discription: "Ultra-fine, micro-milled setting powder that blurs imperfections and controls shine for a soft-focus, airbrushed complexion.",
            Price: "$28.00",
        },
        eyeliner: {
            img: "img/makeup/L’Oréal Paris Infallible Super Slim Liquid Eyeliner.jpg",
            brand: "L'Oréal Paris",
            name: "Infallible Pro-Matte Liquid Eyeliner",
            discription: "Smudge-resistant, waterproof liquid eyeliner with a precision felt tip for sharp, intense matte lines.",
            Price: "$28.00",
        }
    },
    skinCare: {
        cleanser: {
            img: "img/SkinCare/Cetaphil Gentle Skin Cleanser 🧴 _ Gentle Daily Face Wash for All Skin Types.jpg",
            brand: "CeraVe",
            name: "Hydrating Facial Cleanser",
            discription: "Gentle, non-foaming daily cleanser with ceramides and hyaluronic acid that cleanses and hydrates without stripping moisture",
            Price: "$9.00"
        },
        serum: {
            img: "img/SkinCare/zinc serum.jpg",
            brand: "The Ordinary",
            name: "Niacinamide 10% + Zinc 1% Serum",
            discription: "High-strength blemish and pore-refining serum that balances excess oil and visibly smooths skin texture.",
            Price: "$12.99"
        },
        sunscreen: {
            img: "img/SkinCare/La Roche-Posay Anthelios SPF 60 Sunscreen for Face and Body.jpg",
            brand: "La Roche-Posay",
            name: "Anthelios Melt-in Milk Sunscreen SPF 60",
            discription: "Fast-absorbing, broad-spectrum SPF 60 sunscreen that leaves skin velvety, hydrated, and protected without a white cast.",
            Price: "$20.00"
        },
        essence: {
            img: "img/SkinCare/COSRX Snail 96 Mucin Essence for Glass Skin _ Hydrating K-Beauty Must-Have.jpg",
            brand: "COSRX",
            name: "Advanced Snail 96 Mucin Power Essence",
            discription: "Lightweight, soothing essence packed with 96% snail secretion filtrate to repair, hydrate, and boost natural glow.",
            Price: "$30.00"
        },
        "skin cleancer": {
            img: "img/SkinCare/Best Cleanser for saves and Repurchase  - The Only Gentle Cleanser You’ll Ever Need.jpg",
            brand: "Cetaphil",
            name: "Gentle Skin Cleanser",
            discription: "Soap-free, hydrating everyday cleanser formulated to soothe and cleanse sensitive skin without irritation.",
            Price: "$20.00"
        },
        moisturizer: {
            img: "img/SkinCare/Neutrogena Hydro Boost Gel Cream SPF _ Hydrating Face Moisturizer.jpg",
            brand: "Neutrogena",
            name: "Hydro Boost Water Gel Moisturizer",
            discription: "Oil-free, refreshing water-gel moisturizer with hyaluronic acid that locks in hydration for smooth, supple skin.",
            Price: "$25.00"
        },
        toner: {
            img: "img/SkinCare/Glow Tonic Original Size - Exfoliating Glycolic Acid Toner.jpg",
            brand: "Pixi",
            name: "Glow Tonic Exfoliating Toner",
            discription: "Alcohol-free glycolic acid toner that gently exfoliates, brightens dull skin, and refines pores for a radiant glow.",
            Price: "$25.00"
        },
        "micellar water": {
            img: "img/SkinCare/Ad _ Bioderma Hydrabio Micellar Water _ Gentle Makeup Remover for Sensitive Skin.jpg",
            brand: "Bioderma",
            name: "Sensibio H2O Micellar Water",
            discription: "Soothing, no-rinse micellar cleansing water that effortlessly removes makeup and impurities while respecting sensitive skin.",
            Price: "$29.99"
        },
        "brightening serum": {
            img: "img/SkinCare/✨ Garnier Bright Complete Vitamin C Booster Serum – For Glowing, Even Skin.jpg",
            brand: "Garnier",
            name: "SkinActive Vitamin C Brightening Serum",
            discription: "Lightweight antioxidant serum infused with Vitamin C to brighten dark spots and even out skin tone.",
            Price: "$24.00"
        },
        "hydrating serum": {
            img: "img/SkinCare/Hyaluronic Acid Serum for Damp Skin Layering — The INKEY List Serum (1 fl oz).jpg",
            brand: "The Inkey List",
            name: "Hyaluronic Acid Hydrating Serum",
            discription: "Ultra-hydrating, fast-absorbing serum that plumps skin, smooths fine lines, and boosts moisture levels all day.",
            Price: "$15.00"
        }
    },
    electronic: {
        "Smart Watch": {
            img: "img/electronic/Samsung Galaxy Watch 7 40mm.jpg",
            brand: "SamSung",
            name: "Galaxy Watch 7 Smartwatch",
            discription: "Sleek everyday smartwatch with advanced health tracking, sleep insights, and seamless smartphone connectivity.",
            Price: "$39.99"
        },
        iPad: {
            img: "img/electronic/pink ipad.jpg",
            brand: "Apple",
            name: "iPad Air (M2) Tablet",
            discription: "Thin, lightweight tablet powered by the blazing-fast M2 chip with a vibrant Liquid Retina display for work and creativity.",
            Price: "$699.00"
        },
        Headphones: {
            img: "img/electronic/Sony WH-1000XM5 Premium Noise Canceling Headphones, Auto NC Optimizer.jpg",
            brand: "Sony",
            name: "WH-1000XM5 Wireless Noise-Canceling Headphones",
            discription: "Ultra-comfortable over-ear headphones delivering industry-leading noise cancellation, crystal-clear calls, and 30-hour battery life.",
            Price: "$129.00"
        },
        "Fitness tracker": {
            img: "img/electronic/Xiaomi Band 8 pro! Xiaomi latest product, hot-selling smart bracelet,new product shipped from China.jpg",
            brand: "Xiaomi",
            name: "Mi Smart Band 8 Fitness Tracker",
            discription: "Sleek, lightweight fitness tracker with an AMOLED display, all-day heart rate monitoring, and 150+ workout modes.",
            Price: "$100.00"
        },
        "Wireless Mouse": {
            img: "img/electronic/Logitech MX Master 3S Wireless Mouse – Graphite _ Premium Productivity Mouse.jpg",
            brand: "ligitech",
            name: "MX Master 3S Wireless Mouse",
            discription: "Ergonomic wireless mouse featuring ultra-quiet clicks, precision tracking on any surface, and fast MagSpeed scrolling",
            Price: "$24.99"
        },
        "Hair Dryer": {
            img: "img/electronic/DYSON.jpg",
            brand: "Dyson",
            name: "Supersonic Hair Dryer",
            discription: "Fast-drying, intelligent hair dryer engineered to protect hair from extreme heat damage while boosting natural shine.",
            Price: "$349.00"
        },
        "Bluetooth Speaker": {
            img: "img/electronic/JBL Flip 6.jpg",
            brand: "JBL",
            name: "Flip 6 Portable Bluetooth Speaker",
            discription: "Compact, waterproof Bluetooth speaker engineered for bold, punchy sound and deep bass wherever you go.",
            Price: "$79.00"
        },
        "Power Bank": {
            img: "img/electronic/power bank.jpg",
            brand: "Anker",
            name: "PowerCore 20,000mAh Portable Power Bank",
            discription: "High-capacity, fast-charging portable power bank that keeps your phone and devices powered up for days.",
            Price: "$29.00"
        },
        "Touchscreen Laptop": {
            img: "img/electronic/Newest Flagship 2019 HP Pavilion x360 15_6_ 2-in-1 FHD IPS Micro-Edge Touchscreen.jpg",
            brand: "HP",
            name: "Pavilion 15 Touchscreen Laptop",
            discription: "Versatile 15.6-inch touchscreen laptop combining smooth everyday performance, crisp visuals, and a sleek portable design.",
            Price: "$649.00"
        }
    },
}


// ===== HTML ELEMENTS =====
var productsContainer = document.getElementById("productsContainer")
var productMenu = document.getElementById("productMenu")
var sidebar = document.querySelector("#sidebar")

var currentCategory = ""
var currentBrands = []

// ===== FUNCTIONS =====
function makeCard(p) {
    return `
    <div class="col">
        <div class="card h-100 product-card">
            <img src="${p.img}" class="card-img-top" alt="${p.name}">
            <div class="card-body">
                <h4 class="card-title">${p.brand}</h4>
                <h5 class="card-title">${p.name}</h5>
                <p class="card-text">${p.discription}</p>
                <h4 class="card-title">${p.Price}/-</h4>
            </div>
            <button class="cart2-button d-block mx-auto text-light mb-4 mt-0" onclick="addToCart()"><b>Place Order</b></button>
        </div>
    </div>`
}

// brand khali ho to category ke saare products, warna sirf us brand ke
function addCards(category, brand) {
    for (var item in allProducts[category]) {
        var p = allProducts[category][item]
        if (!brand || p.brand === brand) {
            productsContainer.innerHTML += makeCard(p)
        }
    }
}

function closeSidebar() {
    sidebar.style.display = "none"
}

// Sidebar mein selected category ke brands
function filterProducts(category) {
    currentCategory = category
    currentBrands = []

    for (var item in allProducts[category]) {
        var b = allProducts[category][item].brand
        if (currentBrands.indexOf(b) === -1) {
            currentBrands.push(b)
        }
    }

    sidebar.innerHTML = `
        <button class="btn btn-outline-secondary mt-3 w-100 mb-3" onclick="closeSidebar()">✕ Close</button>
        <h4 class="mb-3 text-center">${category.toUpperCase()}</h4>
        <button class="btn btn-outline-light w-100 mb-3 text-center" onclick="filterBrands(-1)">ALL BRANDS</button>`

    for (var i = 0; i < currentBrands.length; i++) {
        sidebar.innerHTML += `
        <h6 class="btn btn-outline-light w-100 mb-3 text-center" onclick="filterBrands(${i})">${currentBrands[i].toUpperCase()}</h6>`
    }

    sidebar.style.display = "block"
}

// Brand button par click
function filterBrands(index) {
    var brand = index === -1 ? "" : currentBrands[index]
    productsContainer.innerHTML = ""
    addCards(currentCategory, brand)
}

// Category dropdown change
function productChange() {
    productsContainer.innerHTML = ""
    var selected = productMenu.value

    if (selected === "") {
        for (var c in allProducts) {
            addCards(c, "")
        }
        closeSidebar()
    } else {
        addCards(selected, "")
        filterProducts(selected)
    }
}

// ===== DROPDOWN FILL + START =====
productMenu.innerHTML = `<option value="">All Products</option>`
for (var cat in allProducts) {
    productMenu.innerHTML += `<option value="${cat}">${cat.toUpperCase()}</option>`
}

closeSidebar()
productChange()

function addToCart() {
    Swal.fire({
        title: "Your order has been placed successfully! 🎉",
        icon: "success",
        draggable: true
    });
}












// // HTML ELEMENT

// var productsContainer = document.getElementById("productsContainer")

// // ALL FUNCTIONS

// for (products in allProducts) {
//     for (brand in allProducts[products]) {
//         productsContainer.innerHTML += `
//             <div class="row row-cols-1 md:row-cols-3 g-4"> 
//         <div class="col">
//             <div class="card h-100 product-card">
//                 <img src= "${allProducts[products][brand].img}" class="card-img-top" alt="...">
//                 <div class="card-body">
//                     <h4 class="card-title">${allProducts[products][brand].brand}</h4>
//                     <h5 class="card-title">${allProducts[products][brand].name}</h5>
//                     <p class="card-text">${allProducts[products][brand].discription}</p>
//                     <h4 class="card-title">${allProducts[products][brand].Price}/- </h4>
//                 </div>
//                 <button class="cart2-button d-block mx-auto text-light mb-4 mt-0"><b>Add To Cart</b> </button>

//             </div>
//         </div>
//         </div>`
//     }
// }

// function makeCard(p) {
//     return `
//     <div class="col">
//         <div class="card h-100 product-card">
//             <img src="${p.img}" class="card-img-top" alt="${p.name}">
//             <div class="card-body">
//                 <h4 class="card-title">${p.brand}</h4>
//                 <h5 class="card-title">${p.name}</h5>
//                 <p class="card-text">${p.discription}</p>
//                 <h4 class="card-title">${p.Price}/-</h4>
//             </div>
//             <button class="cart2-button d-block mx-auto text-light mb-4 mt-0" onclick="addToCart()"><b>Place Order</b></button>
//         </div>
//     </div>`
// }

// productMenu.innerHTML = `<option value="">Select Product</option>`
// for (var category in allProducts) {
//     productMenu.innerHTML += `<option value="${category}">${category.toUpperCase()}</option>`
// }


// var prductMenu = document.getElementById("productMenu")

// function productChange() {
//     productsContainer.innerHTML = ""

//     if (productMenu.value === "") {
//         for (var category in allProducts) {
//             for (var item in allProducts[category]) {
//                 productsContainer.innerHTML += makeCard(allProducts[category][item])
//             }
//         }
//         return
//     }

//     var selected = allProducts[productMenu.value]
//     for (var item in selected) {
//         productsContainer.innerHTML += makeCard(selected[item])
//     }
// }

// productChange()

// var sidebar = document.querySelector("#sidebar")

// sidebar.style.display = "none"
// function filterProcuts() {
//     sidebar.style.display = "block"
//     sidebar.innerHTML = ""
//     productsContainer.innerHTML = ""
//     for (brands in allProducts[prductMenu.value]) {
//         sidebar.innerHTML += `
//          <button onclick="filterBrands('${brands}')" class="btn btn-success w-100">${brands.toUpperCase()}</button> `
//         // console.log(allProducts[productMenu.value][brands]);

//         for (var items in allProducts[prductMenu.value][brands]) {
//             // console.log(allProducts[productMenu.value][brands]);
//             var itemDetailes = allProducts[prductMenu.value][brands][items]
//             productsContainer.innerHTML += `
//                 <div class="col">
//                 <div class="card h-100">
//                     <img src=${itemDetailes.img} class="card-img-top" alt="${itemDetailes.name}">
//                 <div class="card-body">
    
//                 <h5 class="card-title">${itemDetailes.name}</h5>
//                 <p class="card-text">${itemDetailes.discription}</p>
//                 <nav aria-label="breadcrumb">
//                     <ol class="breadcrumb">
//                     <li class="breadcrumb-item active" aria-current="page">${brands.toUpperCase()}</li>
//                     </ol>
//                 </nav>
//             <div class="card-footer">
//                 <small class="text-body-secondary d-flex flex-md-column justify-content-between">
//                     <span class="mt-2">Price: Rs. ${itemDetailes.price}/- </span>
//                     <button class="btn btn-success">Add To Cart</button>
//                 </small>
//             </div>
//         </div>
//     </div>
//   </div>`
//         }

//     }
// }

// function filterBrands(brand) {
//     // console.log("brands", brand);
//     productsContainer.innerHTML = ""
//     for (var items in allProducts[productMenu.value][brand]) {
//         // console.log(items);
//         var itemDetails = allProducts[productMenu.value][brand][items]
//         productsContainer.innerHTML += `
//                 <div class="col">
//     <div class="card h-100">
//       <img src=${itemDetails.src} class="card-img-top" alt="${itemDetails.name}">
//       <div class="card-body">
    
//         <h5 class="card-title">${itemDetails.name}</h5>
//         <p class="card-text">${itemDetails.description}</p>
//           <nav aria-label="breadcrumb">
//   <ol class="breadcrumb">
//     <li class="breadcrumb-item active" aria-current="page">${brand.toUpperCase()}</li>
//   </ol>
// </nav>
//          <div class="card-footer">
//         <small class="text-body-secondary d-flexflex-md-column justify-content-between">
//             <span class="mt-2">Price: Rs. ${itemDetails.price}/- </span>
//             <button class="btn btn-success">Add To Cart</button>
//         </small>
//       </div>
//       </div>
//     </div>
//   </div>`
//     }

// }








// CARD

// function getProduct(id) {
//     for (var i = 0; i < products.length; i++) {
//         if (products[i].id === id) {
//             return products[i];
//         }
//     }
// }

// function addToCart(productId, button) {
//     // Is the product already in the cart?
//     var found = null;
//     for (var i = 0; i < cart.length; i++) {
//         if (cart[i].id === productId) {
//             found = cart[i];
//         }
//     }

//     if (found) {
//         found.quantity = found.quantity + 1;
//     } else {
//         cart.push({ id: productId, quantity: 1 });
//     }

//     updateCart();

//     // Small feedback on the button
//     button.textContent = "Added ✓";
//     setTimeout(function () {
//         button.textContent = "Add to Cart";
//     }, 1000);
// }

// // amount is +1 or -1
// function changeQuantity(productId, amount) {
//     for (var i = 0; i < cart.length; i++) {
//         if (cart[i].id === productId) {
//             cart[i].quantity = cart[i].quantity + amount;

//             if (cart[i].quantity <= 0) {
//                 cart.splice(i, 1); // remove from the cart
//             }
//             break;
//         }
//     }

//     updateCart();
// }

// function removeFromCart(productId) {
//     for (var i = 0; i < cart.length; i++) {
//         if (cart[i].id === productId) {
//             cart.splice(i, 1);
//             break;
//         }
//     }

//     updateCart();
// }

// // Redraws the cart panel, the total and the cart count
// function updateCart() {
//     var cartItems = document.getElementById("cart-items");
//     cartItems.innerHTML = "";

//     var total = 0;
//     var count = 0;

//     if (cart.length === 0) {
//         cartItems.innerHTML = "<p class='text-center mt-5 fs-5'>Your cart is empty 🛒</p>";
//     }

//     for (var i = 0; i < cart.length; i++) {
//         var p = getProduct(cart[i].id);
//         var quantity = cart[i].quantity;

//         total = total + p.price * quantity;
//         count = count + quantity;

//         cartItems.innerHTML += `
//             <div class="cart-item">
//                 <img src="${encodeURI(p.img)}" class="cart-img" alt="${p.name}"
//                      onerror="this.onerror=null; this.src=placeholder">
//                 <div class="cart-info">
//                     <strong>${p.name}</strong><br>
//                     <small>$${(p.price * quantity).toFixed(2)}</small>
//                 </div>
//                 <button class="qty-btn" onclick="changeQuantity(${p.id}, -1)">−</button>
//                 <span>${quantity}</span>
//                 <button class="qty-btn" onclick="changeQuantity(${p.id}, 1)">+</button>
//                 <button class="remove-btn" onclick="removeFromCart(${p.id})">🗑️</button>
//             </div>
//         `;
//     }

//     document.getElementById("cart-total").textContent = "$" + total.toFixed(2);
//     document.getElementById("cart-count").textContent = count;
// }

// function checkout() {
//     if (cart.length === 0) {
//         alert("Your cart is empty!");
//         return;
//     }

//     alert("Thank you for shopping at VibeVault! 💖");
//     cart = [];
//     updateCart();
// }