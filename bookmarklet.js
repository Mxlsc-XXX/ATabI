(() => {
  const OVERLAY_ID = "bookmarkletModalOverlay";
  const existing = document.getElementById(OVERLAY_ID);
  if (existing) {
    existing.style.display = "flex";
    return;
  }

  const style = document.createElement("style");
  style.textContent = [
    `.bookmarklet-modal-overlay{display:flex;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.45);justify-content:center;align-items:center;z-index:2147483647;font-family:sans-serif}`,
    `.bookmarklet-modal-container{background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.3);width:90%;max-width:900px;height:80%;max-height:600px;display:flex;flex-direction:column;overflow:hidden;animation:popIn .25s ease-out;position:relative}`,
    `.bookmarklet-modal-container.small{width:350px;height:450px;max-width:none;max-height:none;position:fixed;bottom:20px;right:20px;top:auto;left:auto;animation:none}`,
    `@keyframes popIn{from{transform:scale(.9);opacity:0}to{transform:scale(1);opacity:1}}`,
    `.bookmarklet-header{background:#4285f4;color:#fff;padding:10px 16px;font-weight:600;display:flex;justify-content:space-between;align-items:center;cursor:move;user-select:none}`,
    `.bookmarklet-close-button,.bookmarklet-toggle-size{background:none;border:none;font-size:22px;cursor:pointer;color:#fff;font-weight:bold;transition:transform .2s;margin-left:8px}`,
    `.bookmarklet-close-button:hover,.bookmarklet-toggle-size:hover{transform:scale(1.2)}`,
    `.bookmarklet-iframe-wrapper{flex-grow:1}`,
    `.bookmarklet-iframe-wrapper iframe{width:100%;height:100%;border:none}`,
    `.bookmarklet-resize{width:14px;height:14px;background:transparent;border-right:3px solid #ccc;border-bottom:3px solid #ccc;position:absolute;right:4px;bottom:4px;cursor:se-resize}`,
    `.bookmarklet-input-wrapper{padding:10px;border-top:1px solid #ddd;display:flex;gap:5px}`,
    `.bookmarklet-input{flex-grow:1;border:1px solid #ccc;border-radius:4px;padding:8px;font-size:14px}`,
    `.bookmarklet-send-button{background:#4285f4;color:#fff;border:none;border-radius:4px;padding:8px 12px;cursor:pointer;transition:background .2s}`,
    `.bookmarklet-send-button:hover{background:#357ae8}`
  ].join("");
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;
  overlay.className = "bookmarklet-modal-overlay";

  const container = document.createElement("div");
  container.className = "bookmarklet-modal-container small";

  const header = document.createElement("div");
  header.className = "bookmarklet-header";
  const title = document.createElement("span");
  title.textContent = "🔍 Google Search";
  header.appendChild(title);

  const buttons = document.createElement("div");
  const toggleBtn = document.createElement("button");
  toggleBtn.className = "bookmarklet-toggle-size";
  toggleBtn.innerHTML = "⤱";
  toggleBtn.title = "Alternar tamanho";
  toggleBtn.setAttribute("aria-label", "Alternar tamanho");
  toggleBtn.onclick = () => {
    container.style.cssText = "";
    container.classList.toggle("small");
  };
  buttons.appendChild(toggleBtn);

  const closeBtn = document.createElement("button");
  closeBtn.className = "bookmarklet-close-button";
  closeBtn.innerHTML = "×";
  closeBtn.title = "Fechar";
  closeBtn.setAttribute("aria-label", "Fechar");
  closeBtn.onclick = () => { overlay.style.display = "none"; };
  buttons.appendChild(closeBtn);
  header.appendChild(buttons);

  const wrapper = document.createElement("div");
  wrapper.className = "bookmarklet-iframe-wrapper";
  const iframe = document.createElement("iframe");
  iframe.src = "https://www.google.com/search?igu=1";
  wrapper.appendChild(iframe);

  const inputWrap = document.createElement("div");
  inputWrap.className = "bookmarklet-input-wrapper";
  const input = document.createElement("input");
  input.className = "bookmarklet-input";
  input.placeholder = "Digite aqui e pressione Enter para pesquisar...";
  const sendBtn = document.createElement("button");
  sendBtn.className = "bookmarklet-send-button";
  sendBtn.textContent = "Enviar";

  const search = () => {
    const value = input.value.trim();
    if (value) {
      iframe.src = "https://www.google.com/search?igu=1&q=" + encodeURIComponent(value);
      input.value = "";
    }
  };
  sendBtn.onclick = search;
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") search();
  });
  inputWrap.appendChild(input);
  inputWrap.appendChild(sendBtn);

  const resizeHandle = document.createElement("div");
  resizeHandle.className = "bookmarklet-resize";

  container.appendChild(header);
  container.appendChild(wrapper);
  container.appendChild(inputWrap);
  container.appendChild(resizeHandle);
  overlay.appendChild(container);
  document.body.appendChild(overlay);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.style.display = "none";
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") overlay.style.display = "none";
  });

  let dragging = false, offsetX = 0, offsetY = 0;
  header.addEventListener("mousedown", (e) => {
    if (container.classList.contains("small")) return;
    dragging = true;
    offsetX = e.clientX - container.getBoundingClientRect().left;
    offsetY = e.clientY - container.getBoundingClientRect().top;
    document.body.style.userSelect = "none";
  });
  document.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    container.style.position = "absolute";
    container.style.left = e.clientX - offsetX + "px";
    container.style.top = e.clientY - offsetY + "px";
  });
  document.addEventListener("mouseup", () => {
    dragging = false;
    document.body.style.userSelect = "";
  });

  let resizing = false, startX = 0, startY = 0, startW = 0, startH = 0;
  resizeHandle.addEventListener("mousedown", (e) => {
    if (container.classList.contains("small")) return;
    resizing = true;
    startX = e.clientX;
    startY = e.clientY;
    startW = container.offsetWidth;
    startH = container.offsetHeight;
    e.preventDefault();
  });
  document.addEventListener("mousemove", (e) => {
    if (!resizing) return;
    container.style.width = startW + (e.clientX - startX) + "px";
    container.style.height = startH + (e.clientY - startY) + "px";
  });
  document.addEventListener("mouseup", () => { resizing = false; });
})();
