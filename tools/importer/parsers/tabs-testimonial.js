/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-testimonial variant.
 * Base block: tabs. Source: https://www.wknd-trendsetters.site/
 * Source selector: .tabs-wrapper
 * Structure: 4 testimonial panels with person image/name/role/quote + tab menu
 *
 * Tabs block format (2 columns per row):
 *   Row N: [tab label | tab content]
 */
export default function parse(element, { document }) {
  // Extract tab panes from source: <div class="tab-pane">
  const tabPanes = Array.from(element.querySelectorAll('.tab-pane'));

  // Extract tab menu buttons for labels: <button class="tab-menu-link">
  const tabButtons = Array.from(element.querySelectorAll('.tab-menu-link, button.tab-menu-link'));

  const cells = [];

  tabPanes.forEach((pane, i) => {
    // Tab label: person name from tab button or pane heading
    let label = '';
    if (tabButtons[i]) {
      const nameEl = tabButtons[i].querySelector('strong');
      label = nameEl ? nameEl.textContent.trim() : `Tab ${i + 1}`;
    }

    // Tab content: image + name + role + testimonial quote
    const contentElements = [];

    // Person image from pane: <img class="cover-image">
    const personImg = pane.querySelector('img.cover-image, img');
    if (personImg) contentElements.push(personImg);

    // Person name: <strong> inside .paragraph-xl
    const nameStrong = pane.querySelector('.paragraph-xl strong');
    if (nameStrong) {
      const nameP = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = nameStrong.textContent.trim();
      nameP.append(strong);
      contentElements.push(nameP);
    }

    // Role: text div after the name (not paragraph-xl, not strong)
    const nameContainer = pane.querySelector('.paragraph-xl.utility-margin-bottom-0');
    if (nameContainer && nameContainer.parentElement) {
      const roleDiv = nameContainer.parentElement.querySelector(':scope > div:not(.paragraph-xl)');
      if (roleDiv && roleDiv.textContent.trim()) {
        const roleP = document.createElement('p');
        roleP.textContent = roleDiv.textContent.trim();
        contentElements.push(roleP);
      }
    }

    // Testimonial quote: <p class="paragraph-xl">
    const quote = pane.querySelector('p.paragraph-xl');
    if (quote) contentElements.push(quote);

    cells.push([label, contentElements]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-testimonial', cells });
  element.replaceWith(block);
}
