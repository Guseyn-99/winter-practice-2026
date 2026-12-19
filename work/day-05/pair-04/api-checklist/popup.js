const el = (id) => document.getElementById(id);
const output = el("output");
const message = el("message");
const copy = el("copy");

function makeChecklist({ method, route, status, check }) {
  if (!route.startsWith("/") || route.startsWith("//")) {
    throw new Error("Введите путь API с одним начальным /. Например, /api/products/42.");
  }
  if (/[\s#`\\]/.test(route)) {
    throw new Error("Уберите пробелы, фрагмент # и обратные кавычки или слеши из пути.");
  }
  if (!/^[1-5]\d{2}$/.test(status)) {
    throw new Error("Введите HTTP-код от 100 до 599.");
  }
  const lines = [
    "### Проверка API",
    "",
    "- [ ] Отправить `" + method + " " + route + "`.",
    "- [ ] Проверить, что HTTP-статус ответа — `" + status + "`.",
  ];
  if (check) lines.push("- [ ] " + check);
  return lines.join("\n");
}

function say(text, error = false) {
  message.textContent = text;
  message.dataset.error = String(error);
}

el("form").addEventListener("submit", (event) => {
  event.preventDefault();
  output.value = "";
  copy.disabled = true;
  try {
    output.value = makeChecklist({
      method: el("method").value,
      route: el("route").value.trim(),
      status: el("status-code").value.trim(),
      check: el("check").value.trim().replace(/\s+/g, " "),
    });
    copy.disabled = false;
    say("Чек-лист готов.");
  } catch (error) {
    say(error.message, true);
  }
});

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    say("Markdown скопирован.");
  } catch {
    output.focus();
    output.select();
    say("Текст выделен. Нажми Ctrl+C, чтобы скопировать.");
  }
});
