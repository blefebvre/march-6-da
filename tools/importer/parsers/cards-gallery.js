/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-gallery variant.
 * Base block: cards. Source: https://www.wknd-trendsetters.site/
 * Source selector: .grid-layout.desktop-4-column.tablet-2-column-1.mobile-portrait-1-column.grid-gap-sm
 * Structure: 4x2 grid of 8 square images (no text)
 *
 * Cards block format (1 column per row for image-only cards):
 *   Each row: [image]
 */
export default function parse(element, { document }) {
  // Extract all image containers from source grid
  // Found in captured HTML: <div class="utility-aspect-1x1"><img class="cover-image">
  const imageContainers = element.querySelectorAll(':scope > div');

  const cells = [];

  imageContainers.forEach((container) => {
    const img = container.querySelector('img.cover-image, img');
    if (img) {
      // Each card row: single cell with just the image
      cells.push([img]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-gallery', cells });
  element.replaceWith(block);
}
