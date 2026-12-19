// EDIT THIS SECTION'S HTML CONTENT IN THE `markup` STRING BELOW.
// Keep IDs and data attributes used by the interactions unless you update those too.
const markup = "<section class=\"block\" id=\"testimonials\" style=\"padding-top:0\">\n<div class=\"wrap\">\n<div class=\"sec-head reveal\">\n<div>\n<div class=\"kicker\">Client results</div>\n<h2 class=\"h\">Why clients come back <em>for more.</em></h2>\n</div>\n<p>Three things every project is built around, from first brief to final file.</p>\n</div>\n<div class=\"quotes\">\n<figure class=\"quote reveal\">\n<span class=\"num\">01</span>\n<h3>Clear direction from day one</h3>\n<p>Each brief is turned into a short plan with goals, audience and a delivery date, so nothing is left to guesswork.</p>\n</figure>\n<figure class=\"quote reveal d1\">\n<span class=\"num\">02</span>\n<h3>Work that fits every channel</h3>\n<p>Designs are built as systems, so one campaign runs cleanly across print, social, web and packaging.</p>\n</figure>\n<figure class=\"quote reveal d2\">\n<span class=\"num\">03</span>\n<h3>Feedback that gets to the point</h3>\n<p>Revisions are scheduled and focused, with one round of structured feedback before each final delivery.</p>\n</figure>\n</div>\n</div>\n</section>";

export default function Testimonials() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
