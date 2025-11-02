// Add videos
const videos = document.querySelector("#videos");
const VIDEOS_PER_PAGE = 5;

for (let i = 0; i < VIDEOS_PER_PAGE; i++) {
	// create a "video element"
	const video = document.createElement("div");
	video.setAttribute("class", "video-container");
	videos.appendChild(video);
}

// Toggle-able sidebar
const sidebar = document.querySelector("#sidebar");
sidebar.style.display = "none";
