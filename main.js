function scrollToProducts(){
    document.getElementById("products").scrollIntoView({
        behavior:"smooth"
    });
}

function addToCart(){
    alert("Added to cart 🛒");
}

/* Mobile Menu */
function toggleMenu(){
    document.getElementById("nav").classList.toggle("active");
}

/* Reviews Slider */
let reviews=[
"Best supplements ever 💪",
"Fast delivery & amazing quality 🔥",
"I gained muscle in 1 month!"
];

let i=0;

setInterval(()=>{
    i=(i+1)%reviews.length;
    document.getElementById("review").innerText=reviews[i];
},3000);