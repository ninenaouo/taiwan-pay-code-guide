(() => {
  const get = id => document.getElementById(id);

  function render() {
    const id = location.hash.slice(1);
    const brand = window.payDirectory.providers.find(entry => entry.id === id);
    const ride = brand?.ride;
    const available = Boolean(ride?.steps);
    const source = get("source");
    const list = get("steps");
    source.hidden = !available;
    list.replaceChildren();
    get("back").href = available ? "index.html#" + brand.id : "index.html";
    get("title").textContent = available ? brand.name + " 乘車碼開啟教學" : "乘車碼開啟教學";
    document.title = get("title").textContent;
    get("intro").textContent = available ? "依序對照官方 App 畫面。" : "請回到首頁選擇有圖解教學的品牌。";
    if (!available) return;

    ride.steps.forEach((instruction, index) => {
      const step = document.createElement("li");
      step.className = "tutorial-step";
      const heading = document.createElement("h2");
      heading.textContent = "步驟 " + (index + 1);
      const description = document.createElement("p");
      description.textContent = instruction;
      const image = document.createElement("img");
      image.src = ride.stepImages[index];
      image.alt = brand.name + " " + heading.textContent + "的官方 App 畫面";
      step.append(heading, description, image);
      list.append(step);
    });

    source.href = ride.url;
    source.textContent = ride.label;
  }

  window.addEventListener("hashchange", render);
  render();
})();
