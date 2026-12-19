// EDIT THIS SECTION'S HTML CONTENT IN THE `markup` STRING BELOW.
// Keep IDs and data attributes used by the interactions unless you update those too.
const markup = "<footer class=\"foot\">\n<div class=\"wrap\">\n<span>© 2026 Creatives by Dinesh. All rights reserved.</span> <span><a href=\"#home\">Home</a>  ·  <a href=\"#portfolio\">Portfolio</a>  ·  <a href=\"#contact\">Contact</a></span>\n</div>\n</footer>";

export default function Footer() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
