// ---------- SEARCH HANDLER ----------
(function(){
  const searchBox = document.getElementById('searchBox');

  // keyword -> page map (add real paths if different)
  const routes = {
    'category': 'differentcategory.html',
    'cat': 'differentcategory.html',
    'feature': 'featurebenefits.html',
    'feat': 'featurebenefits.html',
    'fet': 'featurebenefits.html',
    'detail': 'productdetails.html',
    'det': 'productdetails.html'
  };

  // Called by onkeydown on your input: checkEnter(event)
  window.checkEnter = function(event) {
    // If Enter pressed
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSearch();
    }
  };

  function handleSearch() {
    if (!searchBox) return;
    const raw = (searchBox.value || '').trim().toLowerCase();
    if (!raw) {
      alert('Please type: category, feature or detail.');
      return;
    }

    // Direct exact match
    if (routes[raw]) {
      window.location.href = routes[raw];
      return;
    }

    // Partial match: look for any keyword contained in text
    for (const key in routes) {
      if (raw.includes(key)) {
        window.location.href = routes[key];
        return;
      }
    }

    // Not found
    alert('No match found. Try: category, feature, detail.');
  }

  // expose for debugging if needed
  window.__search_routes = routes;
})();



function goTo(page) {
  document.body.classList.add("slide-out");

  setTimeout(() => {
    window.location.href = page;
  }, 500); // must match animation timing
}
function changeToLogout() {
    const btn = document.getElementById("regBtn");
    btn.textContent = "Login";
    btn.style.background = "green";   // optional – change color
}

 // Toggle dropdown on profile pic click
const profilePic = document.getElementById("regBtn");
    const dropdownMenu = document.getElementById("dropdownMenu");

    // Toggle dropdown on profile pic click
    profilePic.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent event bubbling
      dropdownMenu.classList.toggle("active");
    });

    // Close dropdown when clicking anywhere else
    document.addEventListener("click", (e) => {
      if (!dropdownMenu.contains(e.target) && e.target !== profilePic) {
        dropdownMenu.classList.remove("active");
      }
    });

function checkEnter(event) {
    if (event.key === "Enter") {
        let text = document.getElementById("searchBox").value.toLowerCase();

        if (text.includes("category")) {
            window.location.href = "differentcategory.html";
        }
        else if (text.includes("feature")) {
            window.location.href = "featurebenefits.html";
        }
        else if (text.includes("detail")) {
            window.location.href = "productdetails.html";
        }
        else {
            alert("No match found!");
        }
    }
}

