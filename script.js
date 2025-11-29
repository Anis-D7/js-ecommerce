
// 1. Fetch the data
let allProducts = [];
let cart = [];
async function fetchProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        allProducts = await response.json();
        displayProducts(allProducts);

    } catch (error) {
        console.log("Error happened:", error);
    }
}

// 2. Display the data  
function displayProducts(productList){
    const container = document.getElementById("product-container");// container is like the warehouse 
    container.innerHTML="";

    productList.forEach((product) => {
       const cardHtml = `
    <div class="product-card">
    <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <P>$${product.price}<P>
<button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
`;  
// adding it to the page 
container.innerHTML+= cardHtml; 
    });
}
   fetchProducts();  
   
//filtering prodcuts 
   function filterProducts(category){
    console.log("filtering by :",category)  
    if(category ===`all`) {
displayProducts(allProducts);
return;
    }
    const filteredList = allProducts.filter((product)=>{
        return product.category === category ;
        
    });
    displayProducts(filteredList);

   } 
// adding search input 
    const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", (e) => {
    // 1. Get what the user typed (converted to lowercase)
    const searchTerm = e.target.value.toLowerCase();

    // 2. Filter the Master List
    const searchResults = allProducts.filter((product) => {
        // Convert the Product Title to lowercase
        const titleLower = product.title.toLowerCase();

        // Check if the title contains the search term
        return titleLower.includes(searchTerm);
    });

    // 3. Render the results
    displayProducts(searchResults);
});
function addToCart(productId) {
    // 1. Find the item
    const productToAdd = allProducts.find((item) => {
        return item.id === productId;
    });

    // 2. Add to global cart
    if (productToAdd) {
        cart.push(productToAdd);
    }

    // 3. Update the counter 
    const cartCountElement = document.getElementById("cart-count"); 
    cartCountElement.innerText = "Cart: " + cart.length;

    // 4. Debug
    console.log("Added:", productToAdd);
}
 function showCart(){
    if(cart.length === 0){
        alert("the cart is empty")
        return;
    }
    let cartList = "Your Items:\n"; 
     cart.forEach((product)=>{
        cartList += "- " + product.title + "\n";
     });
     alert(cartList);
     
 }
 fetchProducts(); 
 


   
     
   

    


    