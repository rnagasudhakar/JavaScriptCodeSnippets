const ratings = document.querySelectorAll("span");
const ratingCount = document.getElementById("ratingCount");

ratings.forEach((rating, index) => {
  rating.addEventListener("click", () => {
    ratingCount.innerHTML = index + 1;
    ratings.forEach((innerrating, innerIndex) => {
      if (innerIndex <= index) {
        innerrating.classList.add("clickRating");
      }
      if (innerIndex > index) {
        innerrating.classList.remove("clickRating");
      }
    });
  });

  rating.addEventListener("mouseenter", () => {
    ratings.forEach((innerrating, innerIndex) => {
      if (innerIndex <= index) {
        innerrating.classList.add("ratingHover");
      }
    });
  });
  rating.addEventListener("mouseleave", () => {
    ratings.forEach((innerrating, innerIndex) => {
      if (innerIndex <= index) {
        innerrating.classList.remove("ratingHover");
      }
    });
  });
});
