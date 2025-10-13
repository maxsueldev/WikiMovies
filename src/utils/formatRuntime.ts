const formatRuntime = (runtime?: number): string => {
  if (!runtime || runtime <= 0) return "Duração indisponível";

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  return `${hours}h ${minutes}min`;
};

export default formatRuntime;
