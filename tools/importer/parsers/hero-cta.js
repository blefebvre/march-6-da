/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-cta variant.
 * Base block: hero. Source: https://www.wknd-trendsetters.site/
 * Source selector: section.section.inverse-section .utility-position-relative
 * Structure: Full-width background image with dark overlay + heading + description + CTA
 *
 * Hero block format (1 column):
 *   Row 1: background image
 *   Row 2: heading + description + CTA link
 */
export default function parse(element, { document }) {
  // Background image from source: <img class="cover-image utility-overlay">
  const bgImage = element.querySelector('img.cover-image, img');

  // Text content from source: <div class="card-body utility-max-width-lg utility-text-on-overlay">
  const cardBody = element.querySelector('.card-body, .utility-text-on-overlay');

  // Heading: <h2 class="h1-heading">
  const heading = cardBody ? cardBody.querySelector('h2, h1, .h1-heading') : null;

  // Description: <p class="subheading">
  const description = cardBody ? cardBody.querySelector('p.subheading, p') : null;

  // CTA link: <a class="button inverse-button"> inside .button-group
  const ctaLinks = cardBody
    ? Array.from(cardBody.querySelectorAll('.button-group a.button, a.button'))
    : [];

  // Build cells matching hero block format (1 column):
  // Row 1: background image
  // Row 2: heading + description + CTAs
  const cells = [];

  if (bgImage) {
    cells.push([bgImage]);
  }

  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  contentCell.push(...ctaLinks);
  cells.push(contentCell);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-cta', cells });
  element.replaceWith(block);
}
