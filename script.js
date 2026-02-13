// --- Data ---
const products = [
    { 
        id: 1, 
        name: "Womens Together Love God Tank Top", 
        price: 18.99, 
        image: "pics/WomensTank.jpg", 
        description: "Inspirational Romans 8:28 design.",
        amazonLink: "https://www.amazon.com/Womens-Together-Flowers-Promises-Faith/dp/B0GLF1438M/ref=sr_1_13?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770946974&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-13&customId=B07MZPCMNG&customizationToken=MC_Assembly_1%23B07MZPCMNG&th=1&psc=1" 
    },
    { 
        id: 2, 
        name: "Together Love God Zip Hoodie", 
        price: 30.99, 
        image: "pics/GodFlowersHoodie.jpg", 
        description: "Faith and hope floral design.",
        amazonLink: "https://www.amazon.com/Together-Flowers-Promises-Faith-Hoodie/dp/B0GMRCQP4W/ref=sr_1_8?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770946974&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-8&customId=B07P7YGFHL&customizationToken=MC_Assembly_1%23B07P7YGFHL&th=1&psc=1"
    },
    { 
        id: 3, 
        name: "Prostate Cancer Awareness Hoodie", 
        price: 30.99, 
        image: "pics/CancerRibbonHoodie.jpg", 
        description: "Emotional support for the battle.",
        amazonLink: "https://www.amazon.com/Prostate-Cancer-Awareness-Support-Empower/dp/B0GM2JV1B7/ref=sr_1_5?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770946974&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-5&customId=B07PB7M4F1&customizationToken=MC_Assembly_1%23B07PB7M4F1&th=1&psc=1"
    },
    { 
        id: 4, 
        name: "Basset Hound Mom T-Shirt", 
        price: 14.99, 
        image: "pics/BassetTshirt.jpg", 
        description: "Dog mom and pups exploring nature.",
        amazonLink: "https://www.amazon.com/Bassett-Nature-Explore-Curious-T-Shirt/dp/B0GJW9FBDK/ref=sr_1_16?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770946974&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-16"
    },
    { 
        id: 5, 
        name: "Basset Hound Mom Sweatshirt", 
        price: 31.99, 
        image: "pics/BassetHoodie.jpg", 
        description: "Heartwarming nature-styled design.",
        amazonLink: "https://www.amazon.com/Bassett-Nature-Explore-Curious-Sweatshirt/dp/B0GK2WPYNJ/ref=sr_1_15?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770946974&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-15&customId=B078RZCQZR&customizationToken=MC_Assembly_1%23B078RZCQZR&th=1&psc=1"
    },
    { 
        id: 6, 
        name: "Bassie Love Tote Bag", 
        price: 18.99, 
        image: "pics/BassetTote.jpg", 
        description: "Durable tote with Basset design.",
        amazonLink: "https://www.amazon.com/Design-Title-Bassie-Love-Tote/dp/B0GKQSRRQP/ref=sr_1_14?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770946974&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-14"
    },
    {
        id: 7,
        name: "Womens Together Love God Tank Top",
        price: 18.99,
        image: "pics/GodFlowersTank.jpg",
        description: "Message of goodness, promise, and faith. Faith and hope work together through God.",
        amazonLink: "https://www.amazon.com/Womens-Together-Flowers-Promises-T-Shirt/dp/B0GMXZN7T3/ref=sr_1_7?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770949510&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-7&customId=B07KZ2LXGM&customizationToken=MC_Assembly_1%23B07KZ2LXGM&th=1&psc=1"
    },
    {
        id: 8,
        name: "Armor of God Raglan Baseball Tee",
        price: 23.99,
        image: "pics/SpirtualWarriorTee.jpg",
        description: "Bible-based design centered on Ephesians 6:10-18 for prayer and devotion.",
        amazonLink: "https://www.amazon.com/Christian-Spiritual-Growth-Warfare-Baseball/dp/B0GLT2VH6L/ref=sr_1_12?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770949510&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-12&customId=B07N721TBH&customizationToken=MC_Assembly_1%23B07N721TBH&th=1&psc=1"
    },
    {
        id: 9,
        name: "Christian Positive Florals T-Shirt",
        price: 14.99,
        image: "pics/BloomTee.jpg",
        description: "Celebrate with 'Bloom with Grace.' A heart-shaped design embodying compassion and love.",
        amazonLink: "https://www.amazon.com/dp/B0GN474D65/ref=sr_1_6?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770946974&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-6&customId=B0B5B47YMK&customizationToken=MC_Assembly_1%23B0B5B47YMK&th=1&psc=1"
    },
    {
        id: 10,
        name: "Together Love God Tri-Blend T-Shirt",
        price: 20.99,
        image: "pics/LoveGodTee.jpg",
        description: "Divine reassurance and hope. Premium tri-blend fabric for a soft, comfortable feel.",
        amazonLink: "https://www.amazon.com/Together-Flowers-Promises-Premium-Tri-Blend/dp/B0GMKN2LVR/ref=sr_1_9?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770946974&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-9&customId=B075382RFP&customizationToken=MC_Assembly_1%23B075382RFP&th=1&psc=1"
    },
    {
        id: 11,
        name: "Womens Love God Premium T-Shirt",
        price: 20.99,
        image: "pics/LoveGodWomen.jpg",
        description: "Carries the message of goodness and love for God. A gentle reminder of faith.",
        amazonLink: "https://www.amazon.com/Womens-Together-Flowers-Promises-T-Shirt/dp/B0GMXZN7T3/ref=sr_1_7?dib=eyJ2IjoiMSJ9.XziuHgH0EK_ZEdKvKxZTVDd3emYw66e7G0h_RRYH6-o2edpoilwzbrP-bRTDV7ZHGhyTmCFSzxU582xeXDiIFB1etNux0OPPXupuSISHOdFRAZVGX0PRN5n0NoGc0IbZrjrs4yTYEUVyfh2jhTODmR83gZzX_EyqBU-AOx4J4G1_W86jA-ucNEWMrw6xDqAc.HWHYChFMG0ACYUMjrhukjQa-6JVs6oId4sAHI3QGw5Q&dib_tag=se&qid=1770946974&refinements=p_4%3AComfydesigns4U&s=apparel&sr=1-7&customId=B07KZ2LXGM&customizationToken=MC_Assembly_1%23B07KZ2LXGM&th=1&psc=1"
    }
    // ... Repeat for your other items
];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});

function renderProducts() {
    const grid = document.getElementById('product-grid');
    if(!grid) return;
    grid.innerHTML = '';

    products.forEach(p => {
        const card = document.createElement('div');
        card.className = "bg-white rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300";
        card.innerHTML = `
            <div class="h-80 overflow-hidden">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover">
            </div>
            <div class="p-6 flex-1 flex flex-col">
                <h3 class="text-lg font-bold mb-2">${p.name}</h3>
                <p class="text-gray-500 text-sm mb-4 flex-1">${p.description}</p>
                <div class="flex items-center justify-between mt-auto">
                    <span class="text-xl font-bold text-gray-900">$${p.price.toFixed(2)}</span>
                    <a href="${p.amazonLink}" target="_blank" class="bg-orange-400 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-orange-500 transition flex items-center gap-2">
                        View on Amazon <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                    </a>
                </div>
            </div>`;
        grid.appendChild(card);
    });
}