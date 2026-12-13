/* ===================== SITE DATA =====================
   Edit text, links, skills, reviews and portfolio projects here.
   Layout lives in main.js / portfolio.js and css/. See README.md. */
window.SITE = {
  name: "Asad Ullah",
  eyebrow: "Independent Creative Designer",
  title: "DTC Brand & Performance Creative Designer",
  lede: "I turn one product into a whole revenue surface — brand, ads, landing page, Amazon listing — built around the same hook.",
  about: "Hello! I am Asad Ullah. I turn one product into a whole revenue surface — brand, ads, landing page, Amazon listing — built around the same hook. I work with DTC brands in supplements, skincare & food.",
  tags: ["Brand System", "Meta / TikTok Ad Creatives", "Shopify Landing Pages", "Amazon Listings + A+", "Social Media Design", "Web Graphics"],
  meetUrl: "https://youtu.be/aSWZMVu5fsI",
  photo: "assets/profile/photo.webp", photoSize: [425, 425],
  signature: "assets/profile/signature.webp", signatureSize: [1100, 587],
  email: "asad6410@gmail.com",
  phones: [{ label: "(+92)-340-3031199", tel: "+923403031199" }, { label: "(+92)-333-2913123", tel: "+923332913123" }],
  location: "Mirpurkhas, Pakistan",
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/asad6410/" },
    { label: "Instagram", url: "https://www.instagram.com/asadmpk/" },
    { label: "Behance", url: "https://www.behance.net/asadumer" },
    { label: "Dribbble", url: "https://dribbble.com/asadmpk" }
  ],
  services: [
    { title: "Brand System", text: "One brand, one story. Identity, guidelines and launch assets that make the product recognizable everywhere it appears." },
    { title: "Meta / TikTok Ad Creatives", text: "Static ad concepts built around one hook and one angle — ready to test, so the next ad is ready before the last one fatigues." },
    { title: "Shopify Landing Page", text: "A complete responsive landing page in Figma that sells the same story the ad promised." },
    { title: "Amazon Listing + A+", text: "A 7-image stack and A+ content that match the ad and the landing page — one product, one story." }
  ],
  /* Category order in the filter bar. New categories used by projects are added automatically. */
  categories: ["Advertisement", "Branding", "Book Covers", "Random"],
  skills: {
    technical: [["Adobe Photoshop", 99], ["Adobe Illustrator", 95], ["Adobe Indesign", 90], ["Canva", 98], ["Figma", 88]],
    professional: ["Project Management", "Communication", "Creativity", "Team Work"]
  },
  education: [
    { when: "2020-2021", what: "Fundamentals of Graphic Design", where: "California Institute of the Arts", text: "This was an excellent course to learn and refresh about fundamentals of design." },
    { when: "2012–2017", what: "BSc Computer Science (Software Engineering)", where: "PAF KIET", text: "A significant portion of my Computer Science studies involved Programming and Software Design" }
  ],
  work: [
    { when: "2018-Present", what: "Freelance Graphic Designer", where: "Upwork", list: ["Brand identity, social & ad creative, web graphics", "Project Management"] },
    { when: "2016-2018", what: "Lead Graphic Designer", where: "Benchmark Pakistan", list: ["Advertising Design", "Planning & Illustrating concepts"] }
  ],
  reviewsNote: "Selected client reviews — 67 five-star reviews on Upwork · 100% Job Success · 5.0 rating",
  reviews: [
    { photo: "assets/clients/c-1.webp", quote: "Asadullah was great to work with - quick, respected my deadlines, creative work and understood the brief", name: "Sabine Kühn", role: "Co-Founder - Talent & Truth" },
    { photo: "assets/clients/c-5.webp", quote: "Very communicative, collaborative designer who was a delight to work with. He offered to go the extra mile and make multiple versions of our project, just to make sure we were happy. Highly recommended", name: "Robert Elder", role: "CDO, Bulletin of the Atomic Scientists" },
    { photo: "assets/clients/c-3.webp", quote: "Asadullah is very responsive, skilled at what he does, and willing to satisfy expectations. I would definitely hire him again for projects in the future", name: "Tiffany Domena", role: "KOHA Inc." },
    { photo: "assets/clients/c-4.webp", quote: "Asadullah was an absolute pleasure to work with. He's the kind of resource that is always willing to do one extra thing to help you move your project forward. He's extremely receptive to comments and responsive. Hire him!", name: "Ben Kamper", role: "Fresh Start Funding" },
    { photo: "assets/clients/c-2.webp", quote: "Asadullah was a gem! Such a pleasure to work with. He was very kind, patient and followed instructions very well. Very talented graphic designer. I'm looking forward to working with him again", name: "Renee Clendenen", role: "CEO, The Pop Agency" },
    { photo: "assets/clients/c-6.webp", quote: "Excellent work by Asadullah, extremely professional, responsive, very helpful, and delivers on his commitments", name: "Ahmad Mourad", role: "Public Speaker" }
  ]
};

/* ===================== PORTFOLIO =====================
   image   : file name inside assets/portfolio/ (thumbnail lives in assets/portfolio/thumbs/)
   gallery : optional extra images for a multi-image project
   Order here = order on the site. */
window.portfolioProjects = [
  { title: "Book Cover", type: "Playful", category: "Book Covers", image: "g4.webp" },
  { title: "Book Cover", type: "Image Manipulation", category: "Book Covers", image: "g2.webp" },
  { title: "Book Cover", type: "Image Manipulation", category: "Book Covers", image: "g3.webp" },
  { title: "Book Cover", type: "Image Manipulation", category: "Book Covers", image: "g5.webp" },
  { title: "Dental Illustration", type: "Vector Illustration", category: "Random", image: "r2.webp", gallery: ["dental1.webp", "dental2.webp", "dental3.webp", "dental4.webp", "dental5.webp", "dental6.webp", "dental7.webp", "dental8.webp"] },
  { title: "Event Post", type: "Creative", category: "Random", image: "r1.webp" },
  { title: "Book Cover", type: "Creative", category: "Book Covers", image: "g1.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r3.webp" },
  { title: "Stationery", type: "Business Card", category: "Branding", image: "b1.webp" },
  { title: "Stationery", type: "Business Card", category: "Branding", image: "b2.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a1.webp" },
  { title: "Print Advertisement", type: "Performance Report", category: "Advertisement", image: "a3.webp" },
  { title: "Logo Design", type: "Software House", category: "Branding", image: "b7.webp" },
  { title: "Logo Design", type: "Design Agency", category: "Branding", image: "b8.webp" },
  { title: "Logo Design", type: "Association Logo", category: "Branding", image: "b9.webp" },
  { title: "Stationery", type: "Business Card", category: "Branding", image: "b3.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a7.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a8.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a9.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a10.webp" },
  { title: "Editorial Design", type: "Performance Report", category: "Advertisement", image: "a11.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a12.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a13.webp" },
  { title: "Social Media Advertisement", type: "Linkedin Post", category: "Advertisement", image: "a22.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a14.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a15.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a16.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a17.webp" },
  { title: "Social Media Advertisement", type: "Facebook Post", category: "Advertisement", image: "a21.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a18.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a19.webp" },
  { title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "a20.webp" },
  { title: "Stationery", type: "Business Card", category: "Branding", image: "b4.webp" },
  { title: "Illustration", type: "Financial Infographic", category: "Random", image: "r4.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r5.webp" },
  { title: "Brand Identity Design", type: "Logo Design", category: "Branding", image: "b12.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r6.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r7.webp" },
  { title: "Banner Design", type: "Youtube Banners", category: "Random", image: "r46.webp" },
  { title: "Brand Identity Design", type: "Logo Design", category: "Branding", image: "b11.webp", gallery: ["rafey1.webp", "rafey2.webp", "rafey3.webp", "rafey4.webp", "rafey5.webp"] },
  { title: "Thumbnail Design", type: "Youtube Thumbnail", category: "Random", image: "r47.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r8.webp" },
  { title: "Book Cover", type: "Creative", category: "Book Covers", image: "g6.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r9.webp" },
  { title: "Stationery", type: "Business Card", category: "Branding", image: "b10.webp" },
  { title: "Stationery", type: "Business Card", category: "Branding", image: "b6.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r10.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r11.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r12.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r13.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r29.webp" },
  { title: "Book Cover", type: "Creative", category: "Book Covers", image: "g7.webp" },
  { title: "Youtube Thumbnail", type: "Podcast Channel", category: "Random", image: "r30.webp" },
  { title: "Youtube Thumbnail", type: "Podcast Channel", category: "Random", image: "r31.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r14.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r15.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r16.webp" },
  { title: "Youtube Thumbnail", type: "Podcast Channel", category: "Random", image: "r32.webp", gallery: ["eden1.webp", "eden2.webp", "eden3.webp", "eden4.webp"] },
  { title: "Icon Design", type: "Vector Illustration", category: "Random", image: "r45.webp", gallery: ["squijig1.webp", "squijig2.webp", "squijig3.webp", "squijig4.webp", "squijig5.webp"] },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r17.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r18.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r19.webp" },
  { title: "Wall Art", type: "Vector Illustration", category: "Random", image: "r43.webp" },
  { title: "Icon Design", type: "Costom Icons", category: "Random", image: "r44.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r20.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r21.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r22.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r23.webp" },
  { title: "3d Modeling", type: "Pents Design", category: "Random", image: "r33.webp", gallery: ["pent1.webp", "pent2.webp"] },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r24.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r25.webp" },
  { title: "Infographic", type: "Progress Infographic", category: "Random", image: "r40.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r26.webp" },
  { title: "Banner Design", type: "Blog Post", category: "Random", image: "r28.webp" },
  { title: "Stationery", type: "Business Card", category: "Branding", image: "b5.webp" },
];
