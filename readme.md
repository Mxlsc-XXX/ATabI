<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=faaff5&height=200&section=header&text=AtabI%20-%20Bookmarklet%20&fontSize=40&textColor=FFFFFF" />
</p>

### AtabI é um bookmarklet simples que permite abrir um modal na sua página com uma interface integrada que contém uma busca do Google, tudo sem sair da página atual. Ele utiliza um iframe para exibir a interface do Google, tornando a navegação mais fácil sem interromper seu fluxo.

---

## Funcionalidade

Modal Popup: Ao clicar no bookmarklet, um modal aparece sobre a página atual.

Busca Google Integrada: Dentro do modal, um iframe é carregado com a página de busca do Google.

Fechar Modal: O modal pode ser fechado clicando no botão de fechar ou clicando fora da área do modal.

Como Usar

Crie um novo bookmark no seu navegador.

Na URL, cole o seguinte código JavaScript:

```javascript
javascript:!function(){if(document.getElementById("bookmarkletModalOverlay")){document.getElementById("bookmarkletModalOverlay").style.display="flex";return}var e=document.createElement("style");e.textContent=".bookmarklet-modal-overlay{display:flex;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0);justify-content:center;align-items:center;z-index:2147483647;font-family:sans-serif}.bookmarklet-modal-container{background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.3);width:90%;max-width:900px;height:80%;max-height:600px;display:flex;flex-direction:column;overflow:hidden;animation:popIn .25s ease-out;position:relative}.bookmarklet-modal-container.small{width:350px;height:450px;max-width:none;max-height:none;position:fixed;bottom:20px;right:20px;top:auto;left:auto;animation:none}@keyframes popIn{from{transform:scale(.9);opacity:0}to{transform:scale(1);opacity:1}}.bookmarklet-header{background:#4285f4;color:#fff;padding:10px 16px;font-weight:600;display:flex;justify-content:space-between;align-items:center;cursor:move;user-select:none}.bookmarklet-close-button,.bookmarklet-toggle-size{background:none;border:none;font-size:22px;cursor:pointer;color:#fff;font-weight:bold;transition:transform .2s;margin-left:8px}.bookmarklet-close-button:hover,.bookmarklet-toggle-size:hover{transform:scale(1.2)}.bookmarklet-iframe-wrapper{flex-grow:1}.bookmarklet-iframe-wrapper iframe{width:100%;height:100%;border:none}.bookmarklet-resize{width:14px;height:14px;background:transparent;border-right:3px solid #ccc;border-bottom:3px solid #ccc;position:absolute;right:4px;bottom:4px;cursor:se-resize}.bookmarklet-input-wrapper{padding:10px;border-top:1px solid #ddd;display:flex;gap:5px}.bookmarklet-input{flex-grow:1;border:1px solid #ccc;border-radius:4px;padding:8px;font-size:14px}.bookmarklet-send-button{background:#4285f4;color:#fff;border:none;border-radius:4px;padding:8px 12px;cursor:pointer;transition:background .2s}.bookmarklet-send-button:hover{background:#357ae8}",document.head.appendChild(e);var t=document.createElement("div");t.id="bookmarkletModalOverlay",t.className="bookmarklet-modal-overlay";var o=document.createElement("div");o.className="bookmarklet-modal-container small";var n=document.createElement("div");n.className="bookmarklet-header";var a=document.createElement("span");a.innerHTML="🔍 Google Search",n.appendChild(a);var r=document.createElement("div"),i=document.createElement("button");i.className="bookmarklet-toggle-size",i.innerHTML="⤱",i.title="Alternar tamanho",i.onclick=function(){o.classList.toggle("small"),h=!1},r.appendChild(i);var l=document.createElement("button");l.className="bookmarklet-close-button",l.innerHTML="×",l.title="Fechar",l.onclick=function(){t.style.display="none"},r.appendChild(l),n.appendChild(r);var s=document.createElement("div");s.className="bookmarklet-iframe-wrapper";var d=document.createElement("iframe");d.src="https://www.google.com/search?igu=1",s.appendChild(d);var p=document.createElement("div");p.className="bookmarklet-input-wrapper";var c=document.createElement("input");c.className="bookmarklet-input",c.placeholder="Digite aqui e pressione Enter para pesquisar...",p.appendChild(c);var m=document.createElement("button");function u(e){""!==e.trim()&&(d.src="https://www.google.com/search?igu=1&q="+encodeURIComponent(e))}m.className="bookmarklet-send-button",m.innerHTML="Enviar",p.appendChild(m),m.onclick=function(){u(c.value),c.value=""},c.addEventListener("keydown",function(e){"Enter"===e.key&&(u(c.value),c.value="")});var k=document.createElement("div");k.className="bookmarklet-resize",o.appendChild(n),o.appendChild(s),o.appendChild(p),o.appendChild(k),t.appendChild(o),document.body.appendChild(t),t.addEventListener("click",function(e){e.target===t&&(t.style.display="none")}),document.addEventListener("keydown",function(e){"Escape"===e.key&&(t.style.display="none")});var f,b,h=!1;n.addEventListener("mousedown",function(e){o.classList.contains("small")||(h=!0,f=e.clientX-o.getBoundingClientRect().left,b=e.clientY-o.getBoundingClientRect().top,document.body.style.userSelect="none")}),document.addEventListener("mousemove",function(e){h&&(o.style.position="absolute",o.style.left=e.clientX-f+"px",o.style.top=e.clientY-b+"px")}),document.addEventListener("mouseup",function(){h=!1,document.body.style.userSelect=""});var g,x,v,y,$=!1;k.addEventListener("mousedown",function(e){o.classList.contains("small")||($=!0,g=e.clientX,x=e.clientY,v=o.offsetWidth,y=o.offsetHeight,e.preventDefault())}),document.addEventListener("mousemove",function(e){$&&(o.style.width=v+(e.clientX-g)+"px",o.style.height=y+(e.clientY-x)+"px")}),document.addEventListener("mouseup",function(){$=!1})}();
```

Dê um nome ao bookmark, como "AtabI".

Quando estiver em qualquer página da web, basta clicar no bookmark "AtabI" para abrir o modal com a busca do Google.

## Recursos

Fechar o modal: Clicando no botão de fechar no canto superior direito ou fora do modal.

Integração com o Google: A interface dentro do iframe carrega a busca do Google, permitindo que você faça buscas diretamente no modal.

## Personalização

Você pode personalizar a URL dentro do iframe, caso queira carregar outros conteúdos, modificando a linha:

iframe.src = 'https://www.google.com/search?igu=1';

## Como Funciona o Código

O bookmarklet funciona da seguinte maneira:

CSS Dinâmico: Um estilo é criado e adicionado ao documento para estilizar o modal.

Estrutura do Modal: O código cria dinamicamente um modal com um botão de fechar e um iframe que exibe a busca do Google.

Interação com o Modal: O modal pode ser fechado clicando no botão de fechar ou clicando fora do conteúdo do modal.

Exibição em Tela Cheia: O modal ocupa a maior parte da tela, proporcionando uma experiência imersiva.

## Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=faaff5&height=150&section=footer" />
</p>
