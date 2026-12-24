// Собирает текст идеи в браузере. На сервер ничего не отправляется.
const form = document.getElementById('idea'), done = document.getElementById('done');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = new FormData(form), get = (k) => String(d.get(k) || '').trim();
  let text = `Идея для A/S/N Developers\n${get('type')}: ${get('name')}\n${get('text')}`;
  if (get('nick')) text += `\nНик: ${get('nick')}`;
  document.getElementById('out').textContent = text;
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch {}
  document.getElementById('state').textContent = ok
    ? 'Текст скопирован. Вставьте его в сообщение нам в Instagram.'
    : 'Скопируйте этот текст и отправьте нам в Instagram.';
  done.hidden = false;
  done.scrollIntoView({ block: 'nearest' });
});
