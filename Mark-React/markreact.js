<script>
class MarkReact extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline !important;
        }
        span {
          display: inline;
          font: inherit;
          color: var(--mark-fg, #1a1a1a);
          background: var(--mark-bg, #ffe066);
          padding: 0.05em 0.25em;
          border-radius: 3px;
        }
      </style>
      <span><slot></slot></span>`;

    this.updateColors();
    window.addEventListener("resize", () => this.updateColors());
  }

  updateColors() {
    const text = getComputedStyle(this).color;
    const opposite = invert(text);
    this.shadowRoot.host.style.setProperty("--mark-bg", opposite);
    this.shadowRoot.host.style.setProperty("--mark-fg", text);
  }
}

function invert(color) {
  const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return "#ffe066";
  const [r, g, b] = [m[1], m[2], m[3]].map(Number).map(v => 255 - v);
  return `rgb(${r}, ${g}, ${b})`;
}

customElements.define("mark-react", MarkReact);
</script>
