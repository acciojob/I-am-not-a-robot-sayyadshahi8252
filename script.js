// Get all the elements we need
const flexContainer = document.querySelector(".flex");
const heading = document.getElementById("h");
const para = document.getElementById("para");
const resetBtn = document.getElementById("reset");
const verifyBtn = document.getElementById("verify");

// 1. Array of 5 unique image URLs
const imageSources = [
   "https://picsum.photos/id/237/200/300",
   "https://picsum.photos/seed/picsum/200/300",
    "https://picsum.photos/200/300?grayscale",
    "https://picsum.photos/200/300/",
    "https://picsum.photos/200/300.jpg"
];

// This will store the two clicked images
let selectedImages = [];

// Helper function to shuffle an array
function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
}

// Function to start the game
function loadGame() {
    // State 1: Reset everything
    selectedImages = [];
    flexContainer.innerHTML = "";
    heading.innerText = "Please click on the identical tiles to verify that you are not a robot.";
    para.innerText = "";
    resetBtn.style.display = "none";
    verifyBtn.style.display = "none";

    // --- Create 6 images ---
    // 1. Pick one random image to be the duplicate
    const duplicateURL = imageSources[Math.floor(Math.random() * imageSources.length)];
    
    // 2. Create our array of 6 images
    const gameImages = [...imageSources, duplicateURL];
    
    // 3. Shuffle them
    shuffle(gameImages);

    // 4. Add them to the page
    for (const url of gameImages) {
        const img = document.createElement("img");
        img.src = url;
        // We use 'data-id' to check if they are identical
        img.dataset.id = url; 
        img.addEventListener("click", onImageClick);
        flexContainer.appendChild(img);
    }
}

// Function to handle clicking on an image
function onImageClick(event) {
    const clickedImage = event.target;

    // Do nothing if 2 images are already selected
    // Do nothing if this image is *already* selected
    if (selectedImages.length >= 2 || clickedImage.classList.contains("selected")) {
        return;
    }

    // Add selection
    clickedImage.classList.add("selected");
    selectedImages.push(clickedImage);

    // State 2: At least one tile clicked
    if (selectedImages.length > 0) {
        resetBtn.style.display = "inline-block";
    }

    // State 3: Both tiles clicked
    if (selectedImages.length === 2) {
        verifyBtn.style.display = "inline-block";
    }
}

// Function to reset the game state (State 1)
function resetGame() {
    // This just resets the UI, it doesn't re-shuffle
    selectedImages = [];
    heading.innerText = "Please click on the identical tiles to verify that you are not a robot.";
    para.innerText = "";
    resetBtn.style.display = "none";
    verifyBtn.style.display = "none";
    
    document.querySelectorAll(".flex img").forEach(img => {
        img.classList.remove("selected");
    });
}

// Function to check the answers (State 4)
function verifySelection() {
    // Get the unique data-id from both images
    const id1 = selectedImages[0].dataset.id;
    const id2 = selectedImages[1].dataset.id;

    // Check if they are identical
    if (id1 === id2) {
        para.innerText = "You are a human. Congratulations!";
    } else {
        para.innerText = "We can't verify you as a human. You selected the non-identical tiles.";
    }

    // Hide verify button and reset button
    verifyBtn.style.display = "none";
    // We keep the Reset button visible as per common-sense UI
}

// Add event listeners to the buttons
resetBtn.addEventListener("click", resetGame);
verifyBtn.addEventListener("click", verifySelection);

// Start the game when the page loads
loadGame();