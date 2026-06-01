export const detectMood = (text) => {

  const lower = text.toLowerCase();

  if (
    lower.includes("love") ||
    lower.includes("heart") ||
    lower.includes("beloved")
  ) {
    return "❤️ Romantic";
  }

  if (
    lower.includes("happiness") ||
    lower.includes("laughter") ||
    lower.includes("smile")
  ) {
    return "😊 Happy";
  }

  if (
    lower.includes("sad") ||
    lower.includes("pain") ||
    lower.includes("cry") ||
    lower.includes("melancholy")
  ) {
    return "🌧️ Emotional";
  }

  if (
    lower.includes("dream") ||
    lower.includes("star") ||
    lower.includes("moon")
  ) {
    return "🌌 Dreamy";
  }

  if (
    lower.includes("success") ||
    lower.includes("win") ||
    lower.includes("rise") ||
    lower.includes("motivation") ||
    lower.includes("hard work")
  ) {
    return "⚡ Motivational";
  }

  return "✨ Mysterious";
};