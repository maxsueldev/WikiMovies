function limitText(text: string, limit: number) {
  if (text.length <= limit) return text;

  const subText = text.slice(0, limit);
  const lastSpace = subText.lastIndexOf(" ");

  return text.slice(0, lastSpace > 0 ? lastSpace : limit).trim() + "...";
}

export default limitText;
