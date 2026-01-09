const teammember = [
  {
    id: 1,
    name: "Principal Interactions Engineer",
    role: "Senior Leadership",
    image: "Assets/images/profile-1.jpg",
  },
  {
    id: 2,
    name: "VP of Operations",
    role: "Senior Leadership",
    image: "Assets/images/profile-2.jpg",
  },
  {
    id: 3,
    name: "Business Development Manager",
    role: "Business Development",
    image: "Assets/images/profile-3.jpg",
  },
  {
    id: 4,
    name: "Finance Analyst",
    role: "Finance",
    image: "Assets/images/profile-4.jpg",
  },
  {
    id: 5,
    name: "People & Culture Lead",
    role: "People & Culture",
    image: "Assets/images/profile-5.jpg",
  },
  {
    id: 6,
    name: "Senior Leadership Advisor",
    role: "Senior Leadership",
    image: "Assets/images/profile-6.jpg",
  },
  {
    id: 7,
    name: "Operations Coordinator",
    role: "Operation",
    image: "Assets/images/profile-7.jpg",
  },
  {
    id: 8,
    name: "Business Analyst",
    role: "Business Development",
    image: "Assets/images/profile-8.jpg",
  },
  {
    id: 9,
    name: "Finance Manager",
    role: "Finance",
    image: "Assets/images/profile-9.jpg",
  },
  // Extra cards (initially hidden)
  {
    id: 10,
    name: "Finance Analyst",
    role: "Finance",
    image: "Assets/images/profile-4.jpg",
  },
  {
    id: 11,
    name: "People & Culture Lead",
    role: "People & Culture",
    image: "Assets/images/profile-5.jpg",
  },
  {
    id: 12,
    name: "Senior Leadership Advisor",
    role: "Senior Leadership",
    image: "Assets/images/profile-6.jpg",
  },
  {
    id: 13,
    name: "Operations Coordinator",
    role: "Operation",
    image: "Assets/images/profile-7.jpg",
  },
  {
    id: 14,
    name: "Business Analyst",
    role: "Business Development",
    image: "Assets/images/profile-8.jpg",
  },
  {
    id: 15,
    name: "Finance Manager",
    role: "Finance",
    image: "Assets/images/profile-9.jpg",
  },
];


const teamContainer = document.getElementById("teamcontent");

teammember.forEach((member, index) => {
  const cardHTML = `
    <div class="col-12 col-md-6 col-lg-4 mt-4${index >= 9 ? " extra-card d-none" : ""}" data-role="${member.role}">
      <article class="team-card h-100">
        <img src="${member.image}" alt="${member.name}">
        <div class="content-overlay">
          <div class="content-box">
            <h1>${member.name}</h1>
            <p>${member.role}</p>
          </div>
        </div>
      </article>
    </div>
  `;

  teamContainer.innerHTML += cardHTML;
});

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".tabs-btn button");
  const allCards = document.querySelectorAll("#teamcontent > div");
  const seeMoreBtn = document.querySelector(".team-btn");

  let showingAll = false;

  function updateCards(filter) {
    let visibleCount = 0;

    allCards.forEach((card, index) => {
      const role = card.getAttribute("data-role");
      const matches = filter === "all" || role === filter;

      const isExtra = index >= 9;

      if (matches && (!isExtra || showingAll)) {
        card.classList.remove("d-none");
        visibleCount++;
      } else {
        card.classList.add("d-none");
      }
    });

    // Show or hide the button
    if (
      filter === "all" &&
      Array.from(allCards).filter(
        (c, i) => i >= 9 && c.getAttribute("data-role")
      ).length > 0
    ) {
      seeMoreBtn.classList.remove("d-none");
      seeMoreBtn.textContent = showingAll ? "Load Less" : "Load More";
    } else {
      seeMoreBtn.classList.add("d-none");
    }
  }

  // Default view on page load
  updateCards("all");

  // Filter buttons
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      const filter = btn.dataset.filter;

      showingAll = false; // Reset to only 9 on tab switch
      updateCards(filter);
    });
  });

  // Toggle Load More / Load Less
  seeMoreBtn.addEventListener("click", () => {
    showingAll = !showingAll;

    const activeBtn = document.querySelector(".tabs-btn button.active");
    const currentFilter = activeBtn ? activeBtn.dataset.filter : "all";

    updateCards(currentFilter);
  });
});