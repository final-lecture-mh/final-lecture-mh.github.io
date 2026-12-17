document.addEventListener("DOMContentLoaded", async () => {
  const list = document.getElementById("poster-list");
  const status = document.getElementById("poster-status");
  const template = document.getElementById("poster-entry");
  status.hidden = false;
  status.textContent = "発表一覧を読み込んでいます。";

  try {
    const response = await fetch(list.dataset.source);
    if (!response.ok) throw new Error(`Poster data returned HTTP ${response.status}`);

    const { sample, posters } = await response.json();
    if (!Array.isArray(posters)) throw new Error("Poster data must contain an array.");
    if (posters.length === 0) {
      status.textContent = "発表一覧は準備中です。";
      return;
    }

    const entries = document.createDocumentFragment();
    for (const { title, affiliation, authors } of posters) {
      if (typeof title !== "string" || typeof affiliation !== "string" ||
          !Array.isArray(authors) || authors.some((author) => typeof author !== "string")) {
        throw new Error("Each poster needs a title, an affiliation and an array of authors.");
      }

      const entry = template.content.cloneNode(true);
      entry.querySelector("h3").textContent = title;
      entry.querySelector('[data-field="affiliation"]').textContent = affiliation;
      entry.querySelector('[data-field="authors"]').textContent = authors.join("、");
      entries.append(entry);
    }

    if (sample === true) {
      status.textContent = "以下は掲載形式を確認するための架空の発表例です。";
    } else {
      status.hidden = true;
      status.textContent = "";
    }
    list.append(entries);
  } catch {
    status.textContent = "発表一覧を読み込めませんでした。時間をおいて再度ご確認ください。";
  }
});
