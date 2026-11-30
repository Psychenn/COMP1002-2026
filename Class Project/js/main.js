const page = document.body.dataset.page;
const pageMeta = {
    home: {
        title: "Home",
        description: "This is the main page of the site"
    },
    about: {
        title: "About",
        description: "This is the about page of the site"
    },
    contact: {
        title: "Contact",
        description: "This is the contact page of the site"
    }
};
const ctaContent = {
  home: {
    heading: "",
    text: "",
    buttonText: "Home",
    link: "home.html"
  },
  about: {
    heading: "",
    text: "",
    buttonText: "About",
    link: "about.html"
  },
  contact: {
    heading: "",
    text: "",
    buttonText: "Contact",
    link: "contact.html"
  }
}
const meta = pageMeta[page];
renderHead(createMetadata(meta.title, meta.description, meta.robots));
render("#site-header", createHeader(page));
render("#site-footer", createFooter(siteName));
render("#cta", createCallToAction(ctaContent[page]));
const cardHtml = favourites
 .map((item) => createCard(item.title, item.text))
 .join("");

render("#cards", cardsHtml);