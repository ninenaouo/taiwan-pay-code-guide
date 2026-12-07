(() => {
  const get = id => document.getElementById(id);
  const search = get("search");
  const grid = get("brands");
  const detail = get("detail");
  const dialog = get("zoom");
  const modes = get("modes");
  const { providers, reference, institutions } = window.payDirectory;
  const normalize = text => text.normalize("NFKC").toLowerCase().replace(/[\s+_-]/g, "");
  let mode = "compare";
  let active = "";
  let results = [];

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function sourceLink(label, href) {
    const link = element("a", label);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function updateBrands() {
    const query = normalize(search.value);
    results = providers.filter(brand => normalize([brand.name, brand.app, brand.alias].join(" ")).includes(query));
    get("count").textContent = results.length + " 個入口";
    get("no-results").hidden = results.length > 0;
    get("clear").hidden = !search.value;
    grid.replaceChildren(...results.map(brand => {
      const link = element("a", "", "brand");
      link.href = "#" + brand.id;
      if (brand.id === active) link.setAttribute("aria-current", "true");
      const icon = element(brand.logo ? "img" : "span", brand.logo ? "" : brand.name, "brand-icon");
      if (brand.logo) {
        icon.src = brand.logo;
        icon.alt = "";
      } else icon.setAttribute("aria-hidden", "true");
      const title = element("span", brand.name);
      link.append(icon, title);
      return link;
    }));
  }

  function screen(brand, key) {
    const data = brand[key];
    const label = key === "ride" ? "乘車碼" : "一般付款碼";
    const purpose = key === "ride" ? "搭車時供閘門或驗票機掃描" : (brand.bank || brand === reference || brand.id === "esun" ? "僅供辨識，本站不接受此碼購票" : "結帳時出示給店家掃描");
    const article = element("article", "", "screen-card");
    const header = element("div", "", "screen-header");
    header.append(element("h3", label), element("p", purpose));
    if (data.shared) header.append(element("p", "臺灣行動支付 App 共用畫面", "shared-note"));
    const body = element("div", "", "image-wrap");
    if (data.image) {
      const button = element("button", "", "shot");
      button.type = "button";
      button.setAttribute("aria-label", "放大" + (data.shared ? "共用" : brand.name) + label + "官方畫面");
      const image = element("img");
      const subject = data.shared ? "臺灣行動支付 App 共用" : brand.name;
      image.src = data.image;
      image.alt = subject + label + "官方教學畫面";
      button.append(image, element("span", "放大畫面"));
      button.addEventListener("click", () => {
        get("zoom-title").textContent = subject + "｜" + label;
        get("zoom-image").src = image.src;
        get("zoom-image").alt = image.alt;
        dialog.showModal();
      });
      body.append(button);
    } else {
      const missing = element("div", "", "missing");
      missing.append(element("strong", brand.bank ? "銀行專屬畫面待補" : "畫面待補"), element("span", "可先查閱官方操作資料"));
      body.append(missing);
    }
    const source = element("div", "", "source");
    if (data.note) source.append(element("div", data.note));
    source.append(sourceLink(data.label, data.url));
    if (data.bankSource) source.append(element("span", " · "), sourceLink(data.bankSource.label, data.bankSource.url));
    article.append(header);
    if (data.tutorial) {
      const tutorial = element("a", "看乘車碼開啟教學", "ride-guide-link");
      tutorial.href = data.tutorial;
      article.append(tutorial);
    }
    article.append(body, source);
    return article;
  }

  function render() {
    const id = location.hash.slice(1).replace(/^twqr\//, "");
    const item = [...providers, ...institutions].find(entry => entry.id === id);
    active = item?.bank ? reference.id : item?.id || "";
    updateBrands();
    detail.hidden = !item;
    if (!item) return;
    get("detail-title").textContent = item.name;
    get("app-name").textContent = item.app;
    const bankList = get("bank-list");
    const showBanks = item.bank || item === reference;
    let notice = get("ticket-warning");
    if (!notice) {
      notice = element("p", "僅接受乘車碼搭車。購買團體票、腳踏車票等票券，不接受付款碼。");
      notice.id = "ticket-warning";
      notice.style.cssText = "color:#b51020;background:#fff1f2;border-left:5px solid #cf1830;padding:12px 16px;font-size:clamp(1.25rem,3vw,1.55rem);font-weight:900;line-height:1.5;margin:14px 0";
      bankList.before(notice);
    }
    notice.hidden = !(showBanks || item.id === "esun");
    bankList.hidden = !showBanks;
    if (showBanks) {
      const links = institutions.map(bank => {
        const link = element("a", bank.name);
        link.href = "#twqr/" + bank.id;
        if (bank === item) link.setAttribute("aria-current", "page");
        return link;
      });
      bankList.replaceChildren(element("h3", "選擇銀行"), ...links);
    }
    const screens = get("screens");
    screens.classList.toggle("single", mode !== "compare");
    screens.replaceChildren(...(mode === "compare" ? ["ride", "pay"] : [mode]).map(key => screen(item, key)));
  }

  search.addEventListener("input", updateBrands);
  search.addEventListener("keydown", event => {
    if (event.key !== "Enter" || !results.length) return;
    event.preventDefault();
    grid.firstElementChild.click();
  });
  get("clear").addEventListener("click", () => {
    search.value = "";
    updateBrands();
    search.focus();
  });
  modes.addEventListener("click", event => {
    const button = event.target.closest("[data-mode]");
    if (!button) return;
    mode = button.dataset.mode;
    for (const item of modes.querySelectorAll("button")) item.setAttribute("aria-pressed", String(item === button));
    render();
    button.focus();
  });
  function showDetail() {
    render();
    if (!active) return;
    get("detail-title").focus({preventScroll:true});
    detail.scrollIntoView({block:"start"});
  }
  window.addEventListener("hashchange", showDetail);
  grid.addEventListener("click", event => {
    if (event.target.closest("a")?.hash === location.hash) showDetail();
  });
  get("close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  showDetail();
})();
