class DartRunnerElement extends HTMLElement {
  private initialized = false;
  private messageHandler: ((event: MessageEvent) => void) | null = null;

  connectedCallback() {
    if (this.initialized) return;
    this.initialized = true;

    const runBtn = this.querySelector<HTMLButtonElement>('[data-dart-run]');
    if (!runBtn) return;

    let stage: HTMLDivElement | null = null;
    let isOpen = false;

    const getCode = (): string => {
      const copyBtn = this.querySelector<HTMLButtonElement>('.copy button');
      const dataCode = copyBtn?.dataset.code;
      if (dataCode) {
        return dataCode.replace(/\u007f/g, '\n').trim();
      }
      const lines = this.querySelectorAll('.ec-line .code');
      if (lines.length > 0) {
        return Array.from(lines)
          .map((line) => (line.textContent ?? '').replace(/\r?\n$/, ''))
          .join('\n')
          .trim();
      }
      const codeEl = this.querySelector('pre code') ?? this.querySelector('pre');
      return (codeEl?.textContent ?? '').trim();
    };

    const getTheme = (): 'light' | 'dark' => {
      return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    };

    runBtn.addEventListener('click', () => {
      if (!stage) {
        const code = getCode();
        if (!code) return;

        stage = document.createElement('div');
        stage.className = 'dart-runner-stage';

        const status = document.createElement('div');
        status.className = 'dart-runner-status';
        status.textContent = 'Loading DartPad with this example…';

        const iframe = document.createElement('iframe');
        iframe.className = 'dart-runner-iframe';
        iframe.title = 'Interactive DartPad Runner';
        iframe.loading = 'lazy';
        iframe.allow = 'clipboard-read; clipboard-write';

        let sent = false;
        const injectCode = () => {
          if (sent || !iframe.contentWindow) return;
          sent = true;
          iframe.contentWindow.postMessage(
            { type: 'sourceCode', sourceCode: code },
            'https://dartpad.dev',
          );
          status.remove();
        };

        this.messageHandler = (event: MessageEvent) => {
          if (event.origin !== 'https://dartpad.dev') return;
          if (event.source !== iframe.contentWindow) return;
          const data = event.data as { type?: unknown } | null;
          if (data && typeof data === 'object' && data.type === 'ready') {
            injectCode();
          }
        };
        window.addEventListener('message', this.messageHandler);

        const params = new URLSearchParams({
          sample: 'dart',
          sdk: 'dart',
          mode: 'console',
          embed: 'true',
          theme: getTheme(),
          panels: '+console,-preview,-filetree',
        });
        iframe.src = `https://dartpad.dev/?${params.toString()}`;

        stage.appendChild(status);
        stage.appendChild(iframe);
        this.appendChild(stage);

        isOpen = true;
        runBtn.textContent = 'Hide DartPad';
        runBtn.classList.remove('dart-runner-btn--primary');
        runBtn.classList.add('dart-runner-btn--secondary');
        return;
      }

      isOpen = !isOpen;
      stage.hidden = !isOpen;
      if (isOpen) {
        runBtn.textContent = 'Hide DartPad';
        runBtn.classList.remove('dart-runner-btn--primary');
        runBtn.classList.add('dart-runner-btn--secondary');
      } else {
        runBtn.textContent = '▶ Run in DartPad';
        runBtn.classList.remove('dart-runner-btn--secondary');
        runBtn.classList.add('dart-runner-btn--primary');
      }
    });
  }

  disconnectedCallback() {
    if (this.messageHandler) {
      window.removeEventListener('message', this.messageHandler);
      this.messageHandler = null;
    }
  }
}

if (!customElements.get('dart-runner')) {
  customElements.define('dart-runner', DartRunnerElement);
}
