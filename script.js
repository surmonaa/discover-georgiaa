const languageSelect = document.getElementById("languageSelect");

const translations = {
  en: {
    logo: "Discover Georgia",
    home: "Home",
    about: "About",
    tours: "Tours",
    contact: "Contact",

    heroTitle: "Explore Georgia",
    heroText: "Mountains, Sea and Culture",
    heroBtn: "View Tours",

    popularTours: "Popular Tours",
    travelVideo: "Travel Video",

    aboutTitle: "About Us",

    aboutText1:
      "Discover Georgia is a tourism company that helps visitors explore the most beautiful destinations across Georgia.",

    aboutText2:
      "Our mission is to provide unforgettable travel experiences.",

    toursTitle: "Our Tours",

    contactTitle: "Contact Us",
    locationTitle: "Our Location",
    surveyTitle: "Travel Survey",

    sendButton: "Send Message"
  },

  ka: {
    logo: "აღმოაჩინე საქართველო",

    home: "მთავარი",
    about: "ჩვენ შესახებ",
    tours: "ტურები",
    contact: "კონტაქტი",

    heroTitle: "აღმოაჩინე საქართველო",
    heroText: "მთები, ზღვა და კულტურა",
    heroBtn: "ტურების ნახვა",

    popularTours: "პოპულარული ტურები",
    travelVideo: "სამოგზაურო ვიდეო",

    aboutTitle: "ჩვენ შესახებ",

    aboutText1:
      "Discover Georgia არის ტურისტული კომპანია, რომელიც სტუმრებს საქართველოს ულამაზესი ადგილების აღმოჩენაში ეხმარება.",

    aboutText2:
      "ჩვენი მიზანია დაუვიწყარი სამოგზაურო გამოცდილების შექმნა.",

    toursTitle: "ჩვენი ტურები",

    contactTitle: "დაგვიკავშირდით",
    locationTitle: "ჩვენი მდებარეობა",
    surveyTitle: "მოგზაურობის გამოკითხვა",

    sendButton: "გაგზავნა"
  }
};

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function translate(lang) {
  localStorage.setItem("lang", lang);

  const t = translations[lang];

  setText("logo", t.logo);

  setText("navHome", t.home);
  setText("navAbout", t.about);
  setText("navTours", t.tours);
  setText("navContact", t.contact);

  setText("heroTitle", t.heroTitle);
  setText("heroText", t.heroText);
  setText("heroBtn", t.heroBtn);

  setText("popularTours", t.popularTours);
  setText("travelVideo", t.travelVideo);

  setText("aboutTitle", t.aboutTitle);
  setText("aboutText1", t.aboutText1);
  setText("aboutText2", t.aboutText2);

  setText("toursTitle", t.toursTitle);

  setText("contactTitle", t.contactTitle);
  setText("locationTitle", t.locationTitle);
  setText("surveyTitle", t.surveyTitle);

  const button = document.querySelector(".contact-form button");
  if (button) button.textContent = t.sendButton;
}

if (languageSelect) {
  const savedLang = localStorage.getItem("lang") || "en";

  languageSelect.value = savedLang;

  translate(savedLang);

  languageSelect.addEventListener("change", () => {
    translate(languageSelect.value);
  });
}