// Smooth Page Transition
function changePage(page) {
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = page;
  }, 600);
}

// Project Button Functions
function openCode() {
  // 👉 Change this to GitHub project link later
  alert("This button will open the GitHub link for the project.");
}

function openDemo() {
  // 👉 Change this to Live Demo link later
  alert("This button will open the live demo of the project.");
}
