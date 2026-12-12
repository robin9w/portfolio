const search = document.querySelector("search");
const input = search.querySelector("input");
const result = search.querySelector("a");
const empty = search.querySelector("span");

input.addEventListener("input", () => {
  const query = input.value.trim().toLowerCase();
  result.hidden = !query || !result.textContent.toLowerCase().includes(query);
  empty.hidden = !query || !result.hidden;
});

input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !result.hidden) result.click();
});

result.addEventListener("click", () => search.hidePopover());
