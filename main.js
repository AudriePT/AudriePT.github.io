const searchInput = document.getElementById("search");
const resultsBox = document.getElementById("searchResults");
const articles = document.querySelectorAll(".book");

searchInput.addEventListener("input", function(){

let keyword = this.value.toLowerCase().trim();

resultsBox.innerHTML = "";

if(keyword === ""){
resultsBox.style.display = "none";
return;
}

let matches = [];

articles.forEach(article => {

let title = article.querySelector("p").textContent;

if(title.toLowerCase().includes(keyword)){
matches.push(title);
}

});

if(matches.length > 0){

resultsBox.style.display = "block";

matches.forEach(match => {

let item = document.createElement("div");
item.classList.add("result-item");
item.textContent = match;

item.addEventListener("click", function(){

searchInput.value = match;
resultsBox.style.display = "none";

});

resultsBox.appendChild(item);

});

}else{
resultsBox.style.display = "none";
}

});

// Hide dropdown when clicking outside
document.addEventListener("click", function(e){
if(!e.target.closest(".search-box")){
resultsBox.style.display="none";
}
});