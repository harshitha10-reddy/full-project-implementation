let products = [

    {
        name:"Laptop",
        category:"Electronics",
        price:60000,
        image:"image/laptop.jpg.jpeg"
    },
    
    {
        name:"Mobile",
        category:"Electronics",
        price:25000,
        image:"image/mobile.jpg.jpeg"
    },
    
    {
        name:"Headphones",
        category:"Electronics",
        price:3000,
        image:"image/headphones.jpg.jpeg"
    },
    
    {
        name:"T-Shirt",
        category:"Clothing",
        price:800,
        image:"image/tshirt.jpg.jpeg"
    },
    
    {
        name:"Jeans",
        category:"Clothing",
        price:1500,
        image:"image/jeans.jpg.jpeg"
    },
    
    {
        name:"Shoes",
        category:"Clothing",
        price:2500,
        image:"image/shoes.jpg.jpeg"
    }
    
    ];
    
    displayProducts(products);
    
    function displayProducts(list){
    
        let output="";
    
        list.forEach(product=>{
    
            output += `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h2>${product.name}</h2>
                <p class="category">${product.category}</p>
                <p class="price">₹${product.price}</p>
                <button class="buy">Buy Now</button>
            </div>
            `;
        });
    
        document.getElementById("productList").innerHTML = output;
    }
    
    function filterProducts(){
    
        let category=document.getElementById("category").value;
    
        if(category==="All"){
            displayProducts(products);
            return;
        }
    
        let filtered=products.filter(product=>product.category===category);
    
        displayProducts(filtered);
    }
    
    function sortProducts(){
    
        let option=document.getElementById("sort").value;
    
        let sorted=[...products];
    
        if(option==="low"){
            sorted.sort((a,b)=>a.price-b.price);
        }
    
        if(option==="high"){
            sorted.sort((a,b)=>b.price-a.price);
        }
    
        displayProducts(sorted);
    }