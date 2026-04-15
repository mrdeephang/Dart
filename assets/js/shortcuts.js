import {
  addElementToModal,
  displayModal,
} from './theme/modules/helpers.min.js';

// Function to display a shortcut example
window.scExample = scExample;
function scExample() {
  let el = document.createElement('div');
  el.classList.add('shortcut-example');
  el.innerHTML = '{{- i18n "shortcut_example" -}}';
  addElementToModal(el);
  displayModal();
}

/**
 * DartRun Feature: Automatically add "Run" buttons to Dart code blocks
 */
function initDartRun() {
  const codeBlocks = document.querySelectorAll('pre code.language-dart');
  
  codeBlocks.forEach((codeBlock) => {
    // Avoid double-processing
    if (codeBlock.dataset.dartRunInitialized) return;
    codeBlock.dataset.dartRunInitialized = "true";

    // Create the container
    const container = document.createElement('div');
    container.className = 'dart-run-container';
    
    // Find the wrapper (usually a .highlight div)
    const wrapper = codeBlock.closest('.highlight') || codeBlock.closest('pre');
    if (!wrapper) return;

    // Insert container before wrapper and move wrapper inside
    wrapper.parentNode.insertBefore(container, wrapper);
    container.appendChild(wrapper);

    // Create the Run button
    const btn = document.createElement('button');
    btn.className = 'dart-run-button';
    btn.innerHTML = '<i class="fa-solid fa-play"></i> Run Code';
    btn.title = 'Run in DartPad';
    
    btn.addEventListener('click', () => {
      const code = codeBlock.innerText.trim();
      const iframe = document.createElement('iframe');
      const encodedCode = encodeURIComponent(code);
      
      // Use DartPad's inline embedder
      iframe.src = `https://dartpad.dev/embed-inline.html?code=${encodedCode}&theme=dark&split=50`;
      iframe.className = 'dartpad-iframe';
      
      // Update button state
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
      btn.style.opacity = '0.7';
      btn.disabled = true;
      
      iframe.onload = () => {
        btn.style.display = 'none';
      };
      
      container.appendChild(iframe);
    });

    container.appendChild(btn);
  });
}

// Run on initial load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDartRun);
} else {
  initDartRun();
}

// Export if needed, though we use auto-init
export { initDartRun };
