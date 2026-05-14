// markdown-inline.js
// Wraps zero-md with a `markdown` attribute for easy inline use in Wix.

import 'https://cdn.jsdelivr.net/npm/zero-md@3?register';

class MarkdownInline extends HTMLElement {
    static get observedAttributes() {
        return ['markdown', 'src'];
    }

    connectedCallback() {
        this._render();
    }

    attributeChangedCallback() {
        if (this.isConnected) this._render();
    }

    _render() {
        // Clear previous content
        this.innerHTML = '';

        const zeroMd = document.createElement('zero-md');

        const src = this.getAttribute('src');
        if (src) {
            zeroMd.setAttribute('src', src);
        } else {
            const raw = this.getAttribute('markdown') || '';

            // Decode HTML entities — Wix often escapes attribute values
            const decoder = document.createElement('textarea');
            decoder.innerHTML = raw;
            const decoded = decoder.value;

            const script = document.createElement('script');
            script.type = 'text/markdown';
            script.textContent = decoded;
            zeroMd.appendChild(script);
        }

        this.appendChild(zeroMd);
    }
}

customElements.define('markdown-inline', MarkdownInline);