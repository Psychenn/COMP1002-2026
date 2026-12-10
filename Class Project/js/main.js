const page = document.body.dataset.page;
const pageMeta = {
    home: {
        title: "Home",
        description: "This is the main page of the site"
    },
    contact: {
        title: "Contact",
        description: "This is the contact page of the site"
    },
      spin: {
        title: "Spin",
        description: "This is the page with the spinning bullsquid"
    }
};
const ctaContent = {
  home: {
    heading: "",
    text: "",
    buttonText: "Home",
    link: "home.html"
  },
  contact: {
    heading: "",
    text: "",
    buttonText: "Contact",
    link: "contact.html"
  },
    spin: {
    heading: "",
    text: "",
    buttonText: "Spin",
    link: "spin.html"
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