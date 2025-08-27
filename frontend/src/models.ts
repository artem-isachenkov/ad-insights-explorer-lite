// API models
export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type Anomalies = {
  short_titles: Post[];
  duplicate_titles: Post[];
  suspicious_users: { userId: number }[];
};

export type Summary = {
  top_users_by_unique_words: [number, number][];
  most_common_words: [string, number][];
};

// View models
export type AnomalyRow = {
  id: number;
  userId: number;
  title: string;
  reason: string;
};
