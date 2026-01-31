let data = [];
let itemsPerPage = 5;
let currentPage = 1;

fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(result => {
    data = result.products;
    showData();
  });

function showData() {
  let list = document.getElementById("list");
  list.innerHTML = "";
  document.getElementById("page").innerText = `Page ${currentPage}`;

  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;

  let pageData = data.slice(start, end);

  pageData.forEach(item => {
    let card = document.createElement("div");
    card.className = "product-card";

    let img = document.createElement("img");
    img.src = item.thumbnail;  

    let title = document.createElement("p");
    title.innerText = item.title;

    card.appendChild(img);
    card.appendChild(title);
    list.appendChild(card);
  });
}



document.getElementById("next").addEventListener("click", () => {
  let totalPages = Math.ceil(data.length / itemsPerPage);

  //data.length = 23 products
  //itemsPerPage = 5
  //23/5 = 4.6
  // Math.ceil(4.6) 5 items per page

  if (currentPage < totalPages) {
    currentPage++;
    showData();
    
  }
});

document.getElementById("prev").addEventListener("click",()=>{
    
    if (currentPage > 1) {
    currentPage--;
    showData();
    
  }
})