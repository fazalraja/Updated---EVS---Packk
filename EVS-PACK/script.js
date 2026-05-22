// 3. UI Interactions & DOM Handling
document.addEventListener("DOMContentLoaded", () => {
  // Grab Elements
  const classCards = document.querySelectorAll(".card-class");
  const chaptersSection = document.getElementById("chaptersSection");
  const classTitleDisplay = document.getElementById("classTitleDisplay");
  const chaptersGrid = document.getElementById("chaptersGrid");
  
  const videoOverlay = document.getElementById("videoOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const closeBtn = document.getElementById("closeBtn");
  const modalContainer = document.getElementById("modalContainer");
  
  // Custom Player Elements
  const htmlVideo = document.getElementById("htmlVideo");
  const fallbackCanvas = document.getElementById("fallbackCanvas");
  const fallbackAvatar = document.getElementById("fallbackAvatar");
  const fallbackText = document.getElementById("fallbackText");
  
  const playBtn = document.getElementById("playBtn");
  const muteBtn = document.getElementById("muteBtn");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const progressBar = document.getElementById("progressBar");
  const progressContainer = document.getElementById("progressContainer");
  const timeDisplay = document.getElementById("timeDisplay");
  
  // State Variables
  let activeChapterObj = null;
  let isSimulatedVideo = false;
  let simPlayTimer = null;
  let simCurrentTime = 0;
  const simDuration = 24; // 24 seconds simulated lesson video

  // Sound effects on mouse hover
  classCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      playPop();
    });
    
    // Class Card Selector Click Listener
    card.addEventListener("click", () => {
      const selectedClass = card.getAttribute("data-class");
      window.location.hash = "class" + selectedClass;
      playChime();
      
      // Toggle active states
      classCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      
      renderChapters(selectedClass);
    });
  });

  // Auto-load class from URL Hash (for returning from Activity page)
  const hashClass = window.location.hash.replace("#class", "");
  if (hashClass) {
    const targetCard = Array.from(classCards).find(c => c.getAttribute("data-class") === hashClass);
    if (targetCard) {
      setTimeout(() => targetCard.click(), 100);
    }
  }

  // Render chapters dynamically
  function renderChapters(classNum) {
    chaptersSection.style.display = "none";
    chaptersGrid.innerHTML = "";
    
    const evsClassObj = evsData[`class${classNum}`];
    const chapters = evsClassObj.chapters;
    classTitleDisplay.innerText = `${evsClassObj.name} Chapters 📖`;
    
    chapters.forEach((chapter, index) => {
      const card = document.createElement("div");
      card.className = "card-chapter";
      
      card.innerHTML = `
        <div class="chapter-img-container">
          <img class="chapter-img" src="${chapter.image}" alt="${chapter.title}">
          <span class="chapter-badge">Chapter ${index + 1}</span>
        </div>
        <div class="chapter-body">
          <h3 class="chapter-title">${chapter.title}</h3>
          
          <div class="chapter-item-list">
            <button class="btn-item-link btn-item-video">
              <span>${chapter.video.title}</span>
            </button>
            <a href="${chapter.flipbook.path}" class="btn-item-link btn-item-flipbook" ${chapter.flipbook.path === '#' ? "onclick=\"alert('Flipbook coming soon!'); return false;\"" : ""}>
              <span>${chapter.flipbook.title}</span>
            </a>
            <a href="activities/game-room.html?classId=class${classNum}&chapterId=${index}" class="btn-item-link btn-item-activity">
              <span>🧩 Activity</span>
            </a>
          </div>
        </div>
      `;
      
      // Wire pop sounds to hovering over buttons
      card.querySelectorAll(".btn-item-link").forEach(link => {
        link.addEventListener("mouseenter", playPop);
      });
      
      // Wire video click to open modal
      card.querySelector(".btn-item-video").addEventListener("click", () => {
        playChime();
        openVideoPlayer(chapter);
      });

      chaptersGrid.appendChild(card);
    });
    
    // Animate display in
    chaptersSection.style.display = "block";
    chaptersSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // 4. Custom Video Player Controls
  
  function openVideoPlayer(chapter) {
    activeChapterObj = chapter;
    
    // Set video title directly
    modalTitle.innerText = chapter.title;
    
    // Reset control variables
    simCurrentTime = 0;
    isSimulatedVideo = false;
    
    // Show Modal Overlay
    videoOverlay.classList.add("show");
    
    // Set Video Src
    htmlVideo.src = chapter.video.path;
    htmlVideo.load();
    
    // Try playing
    let playPromise = htmlVideo.play();
    
    if (playPromise !== undefined) {
      playPromise.then(() => {
        // Real MP4 plays successfully!
        isSimulatedVideo = false;
        htmlVideo.style.display = "block";
        fallbackCanvas.style.display = "none";
        playBtn.innerText = "⏸️";
        setupRealVideoEvents();
      }).catch(err => {
        // Offline placeholder fallback active
        console.log("Real MP4 failed or is placeholder. Activating Simulated EVS Puppet Show!");
        activateSimulatedVideo();
      });
    }
  }

  // Handle Video closing
  function closeVideoPlayer() {
    playChime();
    videoOverlay.classList.remove("show");
    
    // Exit fullscreen if active on close
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }
    
    // Stop real video
    htmlVideo.pause();
    htmlVideo.src = "";
    
    // Stop simulated video
    stopSimulatedPlayback();
  }

  closeBtn.addEventListener("click", closeVideoPlayer);
  
  // Close modal when clicking background overlay
  videoOverlay.addEventListener("click", (e) => {
    if (e.target === videoOverlay) {
      closeVideoPlayer();
    }
  });

  // Action: Play/Pause button click
  playBtn.addEventListener("click", () => {
    playPop();
    if (isSimulatedVideo) {
      if (simPlayTimer) {
        pauseSimulatedVideo();
      } else {
        startSimulatedVideo();
      }
    } else {
      if (htmlVideo.paused) {
        htmlVideo.play();
        playBtn.innerText = "⏸️";
      } else {
        htmlVideo.pause();
        playBtn.innerText = "▶️";
      }
    }
  });

  // Action: Mute/Unmute
  muteBtn.addEventListener("click", () => {
    playPop();
    if (isSimulatedVideo) {
      if (muteBtn.innerText === "🔊") {
        muteBtn.innerText = "🔇";
      } else {
        muteBtn.innerText = "🔊";
      }
    } else {
      htmlVideo.muted = !htmlVideo.muted;
      muteBtn.innerText = htmlVideo.muted ? "🔇" : "🔊";
    }
  });

  // Action: Fullscreen Toggle for Videos
  fullscreenBtn.addEventListener("click", () => {
    playPop();
    if (isSimulatedVideo) {
      // For simulated cartoon show, put the whole modal container into fullscreen!
      if (!document.fullscreenElement) {
        modalContainer.requestFullscreen().catch(err => {
          console.warn("Fullscreen request blocked: ", err);
        });
      } else {
        document.exitFullscreen();
      }
    } else {
      // For real video player, toggle direct fullscreen!
      if (htmlVideo.requestFullscreen) {
        htmlVideo.requestFullscreen();
      } else if (htmlVideo.webkitRequestFullscreen) {
        htmlVideo.webkitRequestFullscreen();
      } else if (htmlVideo.msRequestFullscreen) {
        htmlVideo.msRequestFullscreen();
      }
    }
  });

  // Action: Seek progress bar
  progressContainer.addEventListener("click", (e) => {
    playPop();
    const rect = progressContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    
    if (isSimulatedVideo) {
      simCurrentTime = Math.floor(pos * simDuration);
      updateProgressBar(simCurrentTime, simDuration);
      renderSimulatedFrame();
    } else {
      htmlVideo.currentTime = pos * htmlVideo.duration;
    }
  });

  // Real Video Player Events
  function setupRealVideoEvents() {
    htmlVideo.ontimeupdate = () => {
      updateProgressBar(htmlVideo.currentTime, htmlVideo.duration);
    };
    
    htmlVideo.onended = () => {
      playBtn.innerText = "▶️";
      updateProgressBar(0, htmlVideo.duration);
    };
  }

  function updateProgressBar(current, duration) {
    if (isNaN(duration) || duration <= 0) return;
    const percentage = (current / duration) * 100;
    progressBar.style.width = `${percentage}%`;
    
    const curMin = Math.floor(current / 60);
    const curSec = Math.floor(current % 60);
    const durMin = Math.floor(duration / 60);
    const durSec = Math.floor(duration % 60);
    
    timeDisplay.innerText = `${curMin}:${curSec < 10 ? '0' : ''}${curSec} / ${durMin}:${durSec < 10 ? '0' : ''}${durSec}`;
  }

  // ==========================================================================
  // SIMULATED PUPPET THEATRE SYSTEM
  // ==========================================================================
  function activateSimulatedVideo() {
    isSimulatedVideo = true;
    htmlVideo.style.display = "none";
    fallbackCanvas.style.display = "flex";
    fallbackAvatar.src = activeChapterObj.image;
    
    startSimulatedVideo();
  }

  function startSimulatedVideo() {
    playBtn.innerText = "⏸️";
    renderSimulatedFrame();
    
    simPlayTimer = setInterval(() => {
      simCurrentTime++;
      
      if (simCurrentTime >= simDuration) {
        simCurrentTime = 0;
        playPop(); 
      }
      
      updateProgressBar(simCurrentTime, simDuration);
      renderSimulatedFrame();
    }, 1000);
  }

  function pauseSimulatedVideo() {
    playBtn.innerText = "▶️";
    stopSimulatedPlayback();
  }

  function stopSimulatedPlayback() {
    if (simPlayTimer) {
      clearInterval(simPlayTimer);
      simPlayTimer = null;
    }
  }

  function renderSimulatedFrame() {
    const subtitleSet = activeChapterObj.subtitles;
    const textIndex = Math.floor((simCurrentTime / simDuration) * subtitleSet.length);
    
    if (subtitleSet[textIndex]) {
      fallbackText.innerText = subtitleSet[textIndex];
    }
    
    if (simCurrentTime % 2 === 0) {
      fallbackAvatar.style.transform = "translateY(-12px) rotate(-3deg) scale(1.05)";
    } else {
      fallbackAvatar.style.transform = "translateY(0px) rotate(3deg) scale(1)";
    }
  }
});
