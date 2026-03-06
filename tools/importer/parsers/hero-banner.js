/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-banner variant.
 * Base block: hero. Source: https://www.wknd-trendsetters.site/
 * Source selector: header.section.secondary-section
 * Structure: H1 heading + description + 2 CTA buttons + 3-image grid
 *
 * Hero block format (1 column):
 *   Row 1: images (background)
 *   Row 2: heading + description + CTA links
 */
export default function parse(element, { document }) {
  // Extract heading from source: <h1 class="h1-heading">
  const heading = element.querySelector('h1, h2, .h1-heading');

  // Extract description from source: <p class="subheading">
  const description = element.querySelector('p.subheading, p');

  // Extract CTA links from source: <a class="button"> inside .button-group
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a.button, a.button'));

  // Extract images from source: <img class="cover-image"> in the image grid
  const images = Array.from(element.querySelectorAll('img.cover-image'));

  // Build cells matching hero block library format (1 column):
  // Row 1: images
  // Row 2: heading + description + CTAs
  const cells = [];

  // Row 1: images
  if (images.length > 0) {
    cells.push(images);
  }

  // Row 2: text content
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  contentCell.push(...ctaLinks);
  cells.push(contentCell);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
