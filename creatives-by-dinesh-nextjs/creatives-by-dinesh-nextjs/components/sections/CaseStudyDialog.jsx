// EDIT THIS SECTION'S HTML CONTENT IN THE `markup` STRING BELOW.
// Keep IDs and data attributes used by the interactions unless you update those too.
const markup = "<dialog aria-labelledby=\"case-title\" class=\"case\" id=\"case\">\n<div class=\"wrapper\">\n<img alt=\"\" id=\"case-img\" src=\"\"/> <button aria-label=\"Close case study\" class=\"close\" id=\"case-close\">\n<svg class=\"i\" viewbox=\"0 0 24 24\">\n<path d=\"M6 6l12 12M18 6L6 18\"></path>\n</svg>\n</button>\n<div class=\"case-body\">\n<div>\n<div class=\"kicker\" id=\"case-tag\"></div>\n<h3 id=\"case-title\"></h3>\n<p id=\"case-brief\"></p>\n<p id=\"case-result\"></p>\n<a class=\"btn btn-solid\" href=\"#contact\" id=\"case-cta\" style=\"margin-top:26px\">Start a similar project <span aria-hidden=\"true\">→</span></a>\n</div>\n<dl class=\"case-meta\">\n<dt>Deliverables</dt>\n<dd id=\"case-deliv\"></dd>\n<dt>Formats</dt>\n<dd id=\"case-formats\"></dd>\n<dt>Timeline</dt>\n<dd id=\"case-time\"></dd>\n</dl>\n</div>\n</div>\n</dialog>";

export default function CaseStudyDialog() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
