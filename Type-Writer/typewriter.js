class TypeWriter extends HTMLElement {
  connectedCallback() {
    const text = this.textContent.trim();
    const speed = Number(this.getAttribute("speed")) || 40;
    const showCursor = this.getAttribute("cursor") !== "false";

    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: ui-monospace, monospace;
          white-space: pre-wrap;
        }
        .cursor {
          display: inline-block;
          width: 0.55em;
          height: 1.1em;
          margin-left: 0.1em;
          vertical-align: -0.15em;
          background: currentColor;
          animation: blink 1s steps(1) infinite;
        }
        @keyframes blink { 50% { opacity: 0; } }
      </style>
      <span class="text"></span>${showCursor ? '<span class="cursor"></span>' : ""}`;

    const out = this.shadowRoot.querySelector(".text");
    let i = 0;
    const tick = () => {
      if (i >= text.length) return;
      out.textContent += text[i++];
      this._timer = setTimeout(tick, speed);
    };
    tick();
  }

  disconnectedCallback() {
    clearTimeout(this._timer);
  }
}

customElements.define("type-writer", TypeWriter);