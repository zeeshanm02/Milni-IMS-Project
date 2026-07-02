export const colors = {
  ink: "#1C1420",
  gold: "#C9A227",
  ivory: "#F5EDE0",
  rose: "#9B2242",
  emerald: "#2F5233",
  mauve: "#8A6F7A",
};

export const statusColors: Record<string, { bg: string; text: string }> = {
  Available: { bg: "#2F523320", text: "#2F5233" },
  Reserved: { bg: "#C9A22720", text: "#96791C" },
  Rented: { bg: "#9B224220", text: "#9B2242" },
  Cleaning: { bg: "#3B6B8F20", text: "#3B6B8F" },
  Alterations: { bg: "#8A6F7A20", text: "#8A6F7A" },
  Retired: { bg: "#00000015", text: "#66605E" },
};