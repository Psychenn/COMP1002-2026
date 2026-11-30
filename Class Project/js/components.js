const siteName = "Half Life 25th Anniversary";
const navLinks = [
  {label: "Home", href: "home.html", page: "home"},
  {label: "About", href: "about.html", page: "about"},
  {label: "Contact", href: "contact.html", page: "contact"}
];
function escapeAttribute(text){
  return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
function createMetadata(title, description, robots = "index, nofollow"){
  // every page title end with the site name for example "About | Bright Bean Coffee"
  const fullTitle = `${title} | ${siteName}`;
  return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="${escapeAttribute(robots)}">
    <meta name="description" content="${escapeAttribute(description)}">
    <title>${escapeAttribute(fullTitle)}</title>
  `;
}
function createHeader(currentPage){
  const links = navLinks
    .map((link) => {
      const current = link.page === currentPage ? 'aria-current="page"' : "";
      return `<li><a href="${link.href}" ${current}>${link.label}</a></li>`;
    })
    .join("");
    return `
      <a class="logo" href="index.html">${siteName}</a>
      <nav>
        <menu>
          ${links}
        </menu>
      </nav>
    `;
}
function createFooter(name, year = new Date().getFullYear()){
  return `
    <p>&copy; ${year} ${name}. All right reserved.</p>
    <p>Some Address</p>
  `;
}
function createCallToAction(content){
  return `
    <h2>${content.heading}</h2>
    <p>${content.text}</p>  
    <a class="button" href="${content.link}">${content.buttonText}</a>
  `;
}
function createCard(title, text){
  return `
    <article class="card">
      <h3>${title}</h3>
      <p>${text}</p>
    </article>
  `;
}
function render(selector, html){
  const element = document.querySelector(selector);
  if(element === null){
    console.log("Could not find " + selector + " on this page.");
    return;
  }
  element.innerHTML = html;
}
function renderHead(html){
  document.head.insertAdjacentHTML("afterbegin", html);
}