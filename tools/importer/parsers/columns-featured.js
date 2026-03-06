/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-featured variant.
 * Base block: columns. Source: https://www.wknd-trendsetters.site/
 * Source selector: .grid-layout.tablet-1-column.grid-gap-lg
 * Structure: Image left + breadcrumbs/heading/author/date right
 *
 * Columns block format (2 columns per row):
 *   Row 1: [image | text content with heading, breadcrumbs, author, date]
 */
export default function parse(element, { document }) {
  // Extract the two column children from source grid layout
  const gridChildren = element.querySelectorAll(':scope > div');

  // Column 1: image
  // Found in captured HTML: <img class="cover-image utility-aspect-3x2">
  const imageCol = gridChildren[0];
  const image = imageCol ? imageCol.querySelector('img.cover-image, img') : null;

  // Column 2: text content
  // Found in captured HTML: .breadcrumbs, h2.h2-heading, author/date spans
  const textCol = gridChildren[1];

  // Build column 2 content
  const col2Content = [];

  if (textCol) {
    // Breadcrumbs: <div class="breadcrumbs"> with links
    const breadcrumbs = textCol.querySelector('.breadcrumbs');
    if (breadcrumbs) {
      // Convert breadcrumbs to simple text with links
      const breadcrumbLinks = Array.from(breadcrumbs.querySelectorAll('a'));
      const breadcrumbP = document.createElement('p');
      breadcrumbLinks.forEach((link, i) => {
        if (i > 0) breadcrumbP.append(' > ');
        breadcrumbP.append(link);
      });
      col2Content.push(breadcrumbP);
    }

    // Heading: <h2 class="h2-heading">
    const heading = textCol.querySelector('h2, .h2-heading');
    if (heading) col2Content.push(heading);

    // Author info: spans inside flex-horizontal divs
    const authorName = textCol.querySelector('.utility-text-black');
    const authorLabel = textCol.querySelector('.utility-text-secondary');
    if (authorLabel && authorName) {
      const authorP = document.createElement('p');
      authorP.textContent = `${authorLabel.textContent} ${authorName.textContent}`;
      col2Content.push(authorP);
    }

    // Date/read time info
    const dateSpans = textCol.querySelectorAll('.utility-margin-top-0-5rem .paragraph-sm');
    if (dateSpans.length > 0) {
      const dateP = document.createElement('p');
      dateP.textContent = Array.from(dateSpans).map((s) => s.textContent).join(' ');
      col2Content.push(dateP);
    }
  }

  // Build cells matching columns block format:
  // Row 1: [column1, column2]
  const cells = [];
  cells.push([image || '', col2Content.length > 0 ? col2Content : '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-featured', cells });
  element.replaceWith(block);
}
