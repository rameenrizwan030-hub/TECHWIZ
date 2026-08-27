import fs from 'fs';

const content = fs.readFileSync('src/legacyMarkup.js', 'utf8');
const portalStart = content.indexOf('<section class="app-page" id="portal">');
const portalEnd = content.indexOf('<!-- PET DETAILS BOOTSTRAP MODAL -->');
const portalSection = content.substring(portalStart, portalEnd);

// Regex for opening or closing tags of block elements
const tagRegex = /<\/?(div|section|aside|nav|main|form|article)[^>]*>/gi;
let match;
let stack = [];

while ((match = tagRegex.exec(portalSection)) !== null) {
  const fullTag = match[0];
  const isClosing = fullTag.startsWith('</');
  const tagName = fullTag.replace(/<\/?([a-zA-Z0-9]+)[\s\S]*/, '$1').toLowerCase();
  
  if (isClosing) {
    if (stack.length === 0) {
      console.log('Unmatched closing tag at index ' + match.index + ': ' + fullTag);
    } else {
      const top = stack.pop();
      if (top.tagName !== tagName) {
        console.log(`Mismatch! Expected </${top.tagName}> for ${top.fullTag} (at ${top.index}) but got ${fullTag} (at ${match.index})`);
      }
    }
  } else if (!fullTag.endsWith('/>')) {
    stack.push({ tagName, fullTag, index: match.index });
  }
}

console.log('Stack length at end:', stack.length);
stack.forEach(s => console.log('Unclosed tag:', s.fullTag, 'at index', s.index));
