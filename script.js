const accessKey = "5Q1jWirFc3Sf9pSRRULwEpV-t6soh2sWd2sH2MtSsa4";
const searchForm = document.querySelector("form");
const searchInput = document.querySelector(".search-input");
const imagesController = document.querySelector(".images-controller");
const loadMoreBtn = document.querySelector(".loadMoreBtn");

let page = 1;

//function to fetch images using unsplash API
const fetchImages = async (query, pageNo) => {
  try {
    if (pageNo === 1) {
      imagesController.innerHTML = "";
    }
    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=28&page=${pageNo}&client_id=${accessKey}`;

    const response = await fetch(url);
    const data = await response.json();

    data.results.forEach((photo) => {
      //creating image div
      const imageElement = document.createElement("div");
      imageElement.classList.add("imageDiv");
      imageElement.innerHTML = `<img src="${photo.urls.regular}"/>`;

      //creating overlay
      const overlayElement = document.createElement("div");
      overlayElement.classList.add("overlay");

      //creating overlay text
      const overlayText = document.createElement("h3");
      overlayText.innerText = `${photo.alt_description}`;

      overlayElement.appendChild(overlayText);
      imageElement.appendChild(overlayElement);
      imagesController.appendChild(imageElement);
    });

    if (data.results.length > 0) {
      if (data.total_pages === pageNo) {
        loadMoreBtn.style.display = "none";
      } else {
        loadMoreBtn.style.display = "block";
      }
    } else {
      imagesController.innerHTML = `<h2>No image found.</h2>`;
      if (loadMoreBtn.style.display === "block")
        loadMoreBtn.style.display === "none";
    }
  } catch (error) {
    imagesController.innerHTML = `<h2>failed to fetch images. Please try again later.</h2>`;
  }
};

// Adding Event Listener to search form
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputText = searchInput.value.trim();
  if (inputText !== "") {
    page = 1;
    fetchImages(inputText, page);
  } else {
    imagesController.innerHTML = `<h2>Please enter a search query.</h2>`;
    if (loadMoreBtn.style.display === "block")
      loadMoreBtn.style.display === "none";
  }
});

// Adding Event Listener to load more button to fetch more images
loadMoreBtn.addEventListener("click", () => {
  fetchImages(searchInput.value.trim(), ++page);
});
// Application ID
// 823815
// Access Key
// 5Q1jWirFc3Sf9pSRRULwEpV-t6soh2sWd2sH2MtSsa4

// Secret key
// EPn6syhVwrt_xgzGPuVrKi2zoFhpXekibcxFr8nb7Ao

// https://api.unsplash.com/photos/?client_id=YOUR_ACCESS_KEY
