/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-faq variant.
 * Base block: accordion. Source: https://www.wknd-trendsetters.site/
 * Source selector: .faq-list
 * Structure: 4 FAQ items with question + answer
 *
 * Accordion block format (2 columns per row):
 *   Row N: [question text | answer content]
 */
export default function parse(element, { document }) {
  // Extract FAQ items from source: <details class="faq-item">
  const faqItems = Array.from(element.querySelectorAll('details.faq-item, .faq-item'));

  const cells = [];

  faqItems.forEach((item) => {
    // Question: <summary class="faq-question"> > <span>
    const questionSpan = item.querySelector('summary span, summary .faq-question span, summary');
    const questionText = questionSpan ? questionSpan.textContent.trim() : '';

    // Answer: <div class="faq-answer"> containing <p>
    const answerDiv = item.querySelector('.faq-answer');
    const answerContent = [];
    if (answerDiv) {
      const paragraphs = answerDiv.querySelectorAll('p');
      paragraphs.forEach((p) => answerContent.push(p));
      // Fallback if no <p> tags
      if (answerContent.length === 0 && answerDiv.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = answerDiv.textContent.trim();
        answerContent.push(p);
      }
    }

    if (questionText) {
      cells.push([questionText, answerContent.length > 0 ? answerContent : '']);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
