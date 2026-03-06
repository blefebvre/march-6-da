/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Trendsetters section breaks and section-metadata.
 * Adds <hr> section breaks and Section Metadata blocks based on template sections.
 * Runs in afterTransform only, uses payload.template.sections.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const sections = payload && payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;

    const main = element.querySelector('main') || element;

    // Collect all top-level section containers in order:
    // header.section is the first section, then section.section children of main
    const allSectionEls = [];
    const header = main.querySelector(':scope > header.section');
    if (header) allSectionEls.push(header);
    const mainSections = main.querySelectorAll(':scope > section.section');
    mainSections.forEach((s) => allSectionEls.push(s));

    // Process sections in reverse order to avoid DOM position shifts
    const count = Math.min(sections.length, allSectionEls.length);
    for (let i = count - 1; i >= 0; i--) {
      const section = sections[i];
      const sectionEl = allSectionEls[i];
      if (!sectionEl) continue;

      // Add Section Metadata block if section has a style
      if (section.style) {
        const sectionMetadata = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        // Insert section-metadata at the end of the section element
        sectionEl.append(sectionMetadata);
      }

      // Add <hr> before each section except the first
      if (i > 0) {
        const hr = document.createElement('hr');
        sectionEl.before(hr);
      }
    }
  }
}
