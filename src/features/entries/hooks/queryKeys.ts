export const entryQueryKeys = {
  all: ["entries"] as const,
  byDate: (date: string) => ["entries", "by-date", date] as const,
  byRange: (dateFrom: string, dateTo: string) =>
    ["entries", "by-range", dateFrom, dateTo] as const,
};