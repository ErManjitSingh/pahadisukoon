// Local images from public/images/ - Pahadi Sukoon property photos only

const img = (file) => `/images/${file}`;

export const images = {
  logo: img("logo.jpeg"),

  // Hero banner — exterior property shots only
  heroSlides: [
    img("exterior-entrance-1.png"),
    img("exterior-entrance-2.png"),
  ],

  // About — full A-frame interior with loft
  about: img("interior-view-1.png"),

  // CTA background
  cta: img("exterior-entrance-2.png"),

  // Cottages
  cottage1: img("interior-sofa-1.png"),
  cottage2: img("interior-sofa-2.png"),
  cottage3: img("interior-view-1.png"),
  cottage4: img("IMG_0081.JPG"),

  // Gallery — all property photos
  gallery: [
    img("exterior-entrance-1.png"),
    img("exterior-entrance-2.png"),
    img("interior-view-1.png"),
    img("interior-sofa-1.png"),
    img("interior-sofa-2.png"),
    img("IMG_0039.JPG"),
    img("IMG_0045.JPG"),
    img("IMG_0047.JPG"),
    img("IMG_0065.JPG"),
    img("IMG_0067.JPG"),
    img("IMG_0068.JPG"),
    img("IMG_0080.JPG"),
    img("IMG_0081.JPG"),
    img("IMG_0083.JPG"),
    img("IMG_0088.JPG"),
  ],

  // Experiences — curated mountain adventures
  experiences: {
    adventure: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/56/01/e5/caption.jpg?w=1200&h=-1&s=1",
    natureWalk: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzvmI3Vl_PRLXCPZlv7tG_zpji2Ks56JE2hFQu3j7FwwLOs95yb3rINzVX&s=10",
    photography: img("IMG_0083.JPG"),
    camping: "https://itscarlshen.me/wp-content/uploads/2024/12/Mcleodganj-2.jpg",
    sunrise: "https://i0.wp.com/stampedmoments.com/wp-content/uploads/2025/04/dhauladhar-mcleod-ganj-dharamshala.jpg?fit=1024%2C682&ssl=1",
    bonfire: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoiLsQdtnujKOyICoJx4bEfIeIVoX813KRdIYylQ4cUFAOQME-Fjw4vijQ&s=10",
    localFood: img("IMG_0065.JPG"),
  },

  // Nearby attractions
  attractions: [
    img("exterior-entrance-1.png"),
    img("exterior-entrance-2.png"),
    img("interior-view-1.png"),
    img("IMG_0083.JPG"),
  ],
};
