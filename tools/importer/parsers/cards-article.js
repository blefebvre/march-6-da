/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-article variant.
 * Base block: cards. Source: https://www.wknd-trendsetters.site/
 * Source selector: .article-card.card-link (matches each individual card)
 * Structure: 4 article cards with image, category tag, date, heading, linked
 *
 * Cards block format (2 columns per row):
 *   Row N: [image | text content with heading, tag, date, link]
 *
 * Note: selector matches individual cards. Parser gathers all sibling cards
 * on first call and creates a single block with all rows.
 */
export default function parse(element, { document }) {
  // Skip if element was already removed from DOM by a previous sibling parser call
  if (!element.parentElement) {
    const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells: [] });
    element.replaceWith(block);
    return;
  }

  // Gather all sibling article cards from parent container
  // Found in captured HTML: <a class="article-card card-link"> inside .grid-layout
  const parent = element.closest('.grid-layout') || element.parentElement;
  const allCards = Array.from(parent.querySelectorAll('.article-card.card-link'));

  // Only process on the first card
  if (allCards.length > 0 && allCards[0] !== element) {
    const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells: [] });
    element.replaceWith(block);
    return;
  }

  const cells = [];

  allCards.forEach((card) => {
    // Image: <img class="cover-image"> inside .article-card-image
    const image = card.querySelector('.article-card-image img, img.cover-image, img');

    // Text content
    const contentCell = [];

    // Category tag: <span class="tag">
    const tag = card.querySelector('.tag');
    if (tag) contentCell.push(tag);

    // Date: <span class="paragraph-sm"> inside .article-card-meta
    const date = card.querySelector('.article-card-meta .paragraph-sm');
    if (date) contentCell.push(date);

    // Heading: <h3 class="h4-heading">
    const heading = card.querySelector('h3, .h4-heading');
    if (heading) contentCell.push(heading);

    // Preserve the card link
    if (card.href) {
      const link = document.createElement('a');
      link.href = card.href;
      link.textContent = heading ? heading.textContent : card.href;
      contentCell.push(link);
    }

    cells.push(image ? [image, contentCell] : [contentCell]);
  });

  // Remove sibling cards (they've been incorporated into this block)
  allCards.forEach((card, i) => {
    if (i > 0) card.remove();
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells });
  element.replaceWith(block);
}
