class CopyBox extends HTMLElement {
  connectedCallback() {
    const text = this.textContent.trim();
    const label = this.getAttribute("label") || "Copy";

    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          margin: 1rem 0;
        }
        button {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          width: 100%;
          padding: 0.75rem 1rem;
          font: inherit;
          font-family: ui-monospace, monospace;
          text-align: left;
          color: #1f1a17;
          background: #fff;
          border: 1px solid #d9cfc6;
          border-radius: 8px;
          cursor: pointer;
          transition: border-color 0.15s, background 0.15s;
        }
        button:hover { border-color: royalblue; }
        button:focus-visible { outline: 2px solid royalblue; outline-offset: 2px; }
        button.copied { background: #eaf7ea; border-color: #4caf50; }
        .text {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .badge {
          flex: none;
          font-family: system-ui, sans-serif;
          font-size: 0.8rem;
          color: #8a7d72;
        }
        button.copied .badge { color: #2e7d32; }
      </style>
      <button type="button" aria-label="${label}">
        <span class="text"></span>
        <span class="badge">${label}</span>
      </button>`;

    const btn = this.shadowRoot.querySelector("button");
    this.shadowRoot.querySelector(".text").textContent = text;

    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text);
        this.flash(btn, "Copied");
      } catch {
        this.flash(btn, "Press Ctrl+C");
      }
    });
  }

  flash(btn, message) {
    const badge = btn.querySelector(".badge");
    const original = badge.textContent;
    btn.classList.add("copied");
    badge.textContent = message;
    clearTimeout(this._reset);
    this._reset = setTimeout(() => {
      btn.classList.remove("copied");
      badge.textContent = original;
    }, 1500);
  }
}

customElements.define("copy-box", CopyBox);