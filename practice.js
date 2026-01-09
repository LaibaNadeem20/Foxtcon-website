const portfolioitems = [
  {
    title: "Williamsburg Inn",
    location: "Williamsburg, VA",
    image: "Assets/images/hotel-img-2.svg",
    link: "#",
  },
  {
    title: "Sunset Resort",
    location: "Miami, FL",
    image: "Assets/images/hotel-img-3.svg",
    link: "#",
  },
  {
    title: "Mountain Escape",
    location: "Aspen, CO",
    image: "Assets/images/hotel-img-4.svg",
    link: "#",
  },
  {
    title: "Williamsburg Inn",
    location: "Williamsburg, VA",
    image: "Assets/images/hotel-img-2.svg",
    link: "#",
  },
  {
    title: "Sunset Resort",
    location: "Miami, FL",
    image: "Assets/images/hotel-img-3.svg",
    link: "#",
  },
  {
    title: "Mountain Escape",
    location: "Aspen, CO",
    image: "Assets/images/hotel-img-4.svg",
    link: "#",
  },
  {
    title: "Williamsburg Inn",
    location: "Williamsburg, VA",
    image: "Assets/images/hotel-img-2.svg",
    link: "#",
  },
  {
    title: "Sunset Resort",
    location: "Miami, FL",
    image: "Assets/images/hotel-img-3.svg",
    link: "#",
  },
  {
    title: "Mountain Escape",
    location: "Aspen, CO",
    image: "Assets/images/hotel-img-4.svg",
    link: "#",
  },
];

const portfoliocontainer = document.getElementById("portfolioContainer");

portfolioitems.forEach((item) => {
  const card = document.createElement("div");
  card.className = "portfolio-card col-md-6 col-lg-4 mb-3";
  card.innerHTML = `
  
      <img  alt="${item.title}" src="${item.image}">
      <div class="content-overlay">
        <div class="content-header">
          <h3>${item.title}</h3>
        </div>
        <div class="content-footer d-flex justify-content-between align-items-center">
          <p>${item.location}</p>
          <a href="${item.link}" class="text-white text-decoration-none">Visit Website</a>
        </div>
      </div>
    `;
  portfoliocontainer.appendChild(card);
});


// slider js

const pressReleases = [
  {
    image: "Assets/images/hotel-img-4.svg",
    title:
      "Choice Hotels Expands in Kansas City with The Atrium, a Boutique Hotel Experience",
    description:
      "The Modern Kansas City Property Reflects Local Culture with Thoughtful Design and Comfort",
    link: "#",
  },
  {
    image: "Assets/images/hotel-img-4.svg",
    title:
      "Choice Hotels Expands in Kansas City with The Atrium, a Boutique Hotel Experience",
    description:
      "The Modern Kansas City Property Reflects Local Culture with Thoughtful Design and Comfort",
    link: "#",
  },
  {
    image: "Assets/images/hotel-img-4.svg",
    title:
      "Choice Hotels Expands in Kansas City with The Atrium, a Boutique Hotel Experience",
    description:
      "The Modern Kansas City Property Reflects Local Culture with Thoughtful Design and Comfort",
    link: "#",
  },
  {
    image: "Assets/images/hotel-img-4.svg",
    title:
      "Choice Hotels Expands in Kansas City with The Atrium, a Boutique Hotel Experience",
    description:
      "The Modern Kansas City Property Reflects Local Culture with Thoughtful Design and Comfort",
    link: "#",
  },
  {
    image: "Assets/images/hotel-img-4.svg",
    title:
      "Choice Hotels Expands in Kansas City with The Atrium, a Boutique Hotel Experience",
    description:
      "The Modern Kansas City Property Reflects Local Culture with Thoughtful Design and Comfort",
    link: "#",
  },
  {
    image: "Assets/images/hotel-img-4.svg",
    title:
      "Choice Hotels Expands in Kansas City with The Atrium, a Boutique Hotel Experience",
    description:
      "The Modern Kansas City Property Reflects Local Culture with Thoughtful Design and Comfort",
    link: "#",
  },
  // ... other items (repeat or add more as needed)
];

const sliderContainer = document.getElementById("pressReleaseSlider");

pressReleases.forEach((item) => {
  const card = document.createElement("div");
  card.className = "cardz";
  card.innerHTML = `
      <div class="slider-card">
        <div class="image-wrapper">
          <img src="${item.image}" alt="Hotel Image">
        </div>
        <div class="overlay-content">
          <div class="content-detail">
            <h1>${item.title}</h1>
            <div class="separator-line"></div>
            <p>${item.description}</p>
          </div>
          <button class="learn-more-btn">
            Learn More
            <svg width="22" height="14" viewBox="0 0 22 14" xmlns="http://www.w3.org/2000/svg">
              <path d="M21.1452 7.60345L15.9839 12.7647C15.5 13.2889 14.6532 13.2889 14.1694 12.7647C13.6452 12.2809 13.6452 11.4341 14.1694 10.9502L17.1129 7.96636H2.19355C1.46774 7.96636 0.903229 7.40184 0.903229 6.67603C0.903229 5.9099 1.46774 5.38571 2.19355 5.38571H17.1129L14.1694 2.44216C13.6452 1.95829 13.6452 1.11152 14.1694 0.627645C14.6532 0.103452 15.5 0.103452 15.9839 0.627645L21.1452 5.78894C21.6694 6.27281 21.6694 7.11958 21.1452 7.60345Z" fill="#FDA704"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  sliderContainer.appendChild(card);
});


// team section
    