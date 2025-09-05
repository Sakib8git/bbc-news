const ById = (id) => {
  return document.getElementById(id);
};
// *--------------------------------------

// !fixme:---------"lodeCategory"-------------------------
const lodeCategory = () => {
  const categoryURL = "https://news-api-fs.vercel.app/api/categories";
  fetch(categoryURL)
    .then((res) => res.json())
    .then((data) => {
      const dataCategoies = data.categories;
      //   console.log(dataCategoies);
      displayCategory(dataCategoies);
    })
    .catch((err) => {
      console.log("Error loading categories:", err);
    });
};
// *-------------------"displayCategory"-----------------
const displayCategory = (categories) => {
  //   *parent
  const categoriesCon = ById("categories-con");
  //   *forEach
  categories.forEach((category) => {
    // console.log(category.title);
    //   *child
    const categoryLi = document.createElement("ul");
    categoryLi.innerHTML = `
        <li id="${category.id} " class="hover:border-b-4 border-red-600 cursor-pointer">${category.title}</li>
            
    `;

    categoriesCon.append(categoryLi);
  });
  //   *---------note:"click border to category"--------
  categoriesCon.addEventListener("click", (e) => {
    const allLi = document.querySelectorAll("li");
    allLi.forEach((itemLi) => {
      itemLi.classList.remove("border-b-4");
    });
    if (e.target.localName === "li") {
      e.target.classList.add("border-b-4");
      lodeNewsByCategory(e.target.id);
    }
  });
};

// !fixme:--------------lodenewsBy category-----------
const lodeNewsByCategory = (categoryId) => {
  console.log(categoryId);
  const NewsByCategoryURL = `https://news-api-fs.vercel.app/api/categories/${categoryId}`;
  //   console.log(NewsByCategoryURL);
  fetch(NewsByCategoryURL)
    .then((res) => res.json())
    .then((data) => {
      const newsbycategories = data.articles;
      //   console.log(newsbycategories);
      displayNewsByCategory(newsbycategories);
    })
    .catch((err) => {
      console.log("Error loading categories:", err);
    });
};

// -------------------------
// 
// -------------------------
const displayNewsByCategory = (articles) => {
  const newsCategoriesCon = ById("news-categories-con");
  newsCategoriesCon.innerHTML = "";

  articles.forEach((article) => {
    const newsbycatChild = document.createElement("div");
    newsbycatChild.innerHTML = `
    
      <div>
        <img src="${article.image?.srcset?.[5]?.url || ''}" alt="">
      </div>
      <h1>${article.title}</h1>
      <p>${article.time || '⏳ Time not available'}</p>
    `;
    newsCategoriesCon.append(newsbycatChild);
  });
};

lodeCategory();
