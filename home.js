const randomBetween = (min, max) => min + Math.random() * (max - min);

function decorateLetters(text) {
  const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest('.title-arrow')
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  for (const node of nodes) {
    const fragment = document.createDocumentFragment();
    for (const character of node.textContent) {
      if (/\s/u.test(character)) {
        fragment.append(document.createTextNode(character));
        continue;
      }
      const letter = document.createElement('span');
      letter.className = 'animated-letter';
      letter.textContent = character;
      const duration = randomBetween(3.8, 6.8);
      const properties = {
        '--letter-y': `${randomBetween(-0.08, 0.08).toFixed(3)}em`,
        '--letter-y-mid': `${randomBetween(-0.14, 0.14).toFixed(3)}em`,
        '--letter-y-end': `${randomBetween(-0.14, 0.14).toFixed(3)}em`,
        '--letter-scale': randomBetween(0.92, 1.08).toFixed(3),
        '--letter-angle': `${randomBetween(-5.5, 5.5).toFixed(2)}deg`,
        '--letter-angle-mid': `${randomBetween(-8, 8).toFixed(2)}deg`,
        '--letter-angle-end': `${randomBetween(-8, 8).toFixed(2)}deg`,
        '--letter-duration': `${duration.toFixed(3)}s`,
        '--letter-phase': `${(-Math.random() * duration).toFixed(3)}s`
      };
      for (const [property, value] of Object.entries(properties)) {
        letter.style.setProperty(property, value);
      }
      fragment.append(letter);
    }
    node.replaceWith(fragment);
  }
}

for (const heading of document.querySelectorAll('.home-name, [data-letter-heading]')) {
  const name = heading.textContent.trim();
  const text = document.createElement('span');
  text.className = 'name-text';
  text.textContent = name;
  text.setAttribute('aria-hidden', 'true');
  decorateLetters(text);
  // Cloning the timing and transforms keeps each projected letter in sync.
  const shadow = text.cloneNode(true);
  shadow.className = 'name-shadow';
  heading.setAttribute('aria-label', name);
  heading.replaceChildren(text, shadow);
}

for (const link of document.querySelectorAll('.title-link, [data-letter-title]')) {
  const text = link.querySelector('.title-text');
  if (!text) continue;
  link.setAttribute('aria-label', text.textContent.replace(/\s*>\s*$/u, '').trim());
  text.setAttribute('aria-hidden', 'true');
  decorateLetters(text);
  const shadow = text.cloneNode(true);
  shadow.className = 'title-shadow';
  const previous = link.querySelector('.title-shadow');
  if (previous) previous.replaceWith(shadow);
  else link.append(shadow);
}
