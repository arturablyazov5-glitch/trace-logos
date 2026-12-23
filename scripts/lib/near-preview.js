// The real src remains in the HTML for crawlers and visitors without JS.
// Browsers running JS select a transparent pixel until the image approaches.
function nearPreview(image) {
  return '<picture class="near-preview"><source media="(scripting: enabled)" srcset="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=">' + image + '</picture>';
}
module.exports = { nearPreview };
