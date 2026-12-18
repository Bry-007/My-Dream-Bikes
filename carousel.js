// Select all bike images on the current page
var images = document.querySelectorAll(".bike-image");
var currentImage = 0;

// Only run on pages with images
if (images.length > 1) {

    var carousel = document.createElement("div");
    carousel.className = "carousel";

    var previousButton = document.createElement("button");
    previousButton.textContent = "Previous";
    previousButton.className = "carousel-button";

    var nextButton = document.createElement("button");
    nextButton.textContent = "Next";
    nextButton.className = "carousel-button";

    var imageContainer = document.createElement("div");
    imageContainer.className = "carousel-images";

    // Move existing images into the carousel
    images.forEach(function (image, index) {
        imageContainer.appendChild(image);

        if (index !== 0) {
            image.classList.add("hidden");
        }
    });

    carousel.appendChild(previousButton);
    carousel.appendChild(imageContainer);
    carousel.appendChild(nextButton);

    // Place the carousel before the first paragraph
    var firstParagraph = document.querySelector(".bike-details p");

    if (firstParagraph) {
        document.querySelector(".bike-details").insertBefore(
            carousel,
            firstParagraph
        );
    }

    previousButton.addEventListener("click", function () {
        showPreviousImage();
    });

    nextButton.addEventListener("click", function () {
        showNextImage();
    });

    function showPreviousImage() {
        var visibleImages = imageContainer.querySelectorAll(".bike-image");

        visibleImages[currentImage].classList.add("hidden");

        currentImage = currentImage - 1;

        if (currentImage < 0) {
            currentImage = visibleImages.length - 1;
        }

        visibleImages[currentImage].classList.remove("hidden");
    }

    function showNextImage() {
        var visibleImages = imageContainer.querySelectorAll(".bike-image");

        visibleImages[currentImage].classList.add("hidden");

        currentImage = currentImage + 1;

        if (currentImage >= visibleImages.length) {
            currentImage = 0;
        }

        visibleImages[currentImage].classList.remove("hidden");
    }
}