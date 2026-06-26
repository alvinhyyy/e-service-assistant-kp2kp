import {
  POPULAR_SEARCH_KEYWORDS,
  SEARCH_SYNONYMS,
} from "@/modules/search/constants";
import { buildSearchIndex } from "@/modules/search/search-index";
import type {
  SearchFilterType,
  SearchResultItem,
  SearchResultType,
} from "@/types";

const MATCH_FIELD_LABELS = {
  title: "Judul",
  keyword: "Kata kunci",
  description: "Deskripsi",
  category: "Kategori",
} as const;

type MatchedField = keyof typeof MATCH_FIELD_LABELS;

type SearchScoreResult = {
  score: number;
  matchedFields: string[];
};

export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function tokenizeSearchQuery(query: string): string[] {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return [];
  }

  const baseTokens = normalizedQuery.split(" ").filter(Boolean);
  const expandedTokens = baseTokens.flatMap((token) => {
    const synonyms = SEARCH_SYNONYMS[token] ?? [];
    const synonymTokens = synonyms.flatMap((synonym) =>
      normalizeSearchText(synonym).split(" ").filter(Boolean),
    );

    return [token, ...synonymTokens, ...synonyms.map(normalizeSearchText)];
  });

  return Array.from(
    new Set([normalizedQuery, ...baseTokens, ...expandedTokens]),
  );
}

function addMatchedField(fields: Set<string>, field: MatchedField) {
  fields.add(MATCH_FIELD_LABELS[field]);
}

export function calculateSearchScore(
  item: SearchResultItem,
  query: string,
): SearchScoreResult {
  const normalizedQuery = normalizeSearchText(query);
  const tokens = tokenizeSearchQuery(query);
  const normalizedTitle = normalizeSearchText(item.title);
  const normalizedDescription = normalizeSearchText(item.description);
  const normalizedCategory = normalizeSearchText(item.categoryLabel ?? "");
  const normalizedKeywords = item.keywords.map(normalizeSearchText);
  const matchedFields = new Set<string>();
  let score = 0;

  if (!normalizedQuery) {
    return { score: 0, matchedFields: [] };
  }

  if (normalizedTitle === normalizedQuery) {
    score += 100;
    addMatchedField(matchedFields, "title");
  } else if (normalizedTitle.includes(normalizedQuery)) {
    score += 60;
    addMatchedField(matchedFields, "title");
  }

  for (const keyword of normalizedKeywords) {
    if (keyword === normalizedQuery) {
      score += 50;
      addMatchedField(matchedFields, "keyword");
    } else if (keyword.includes(normalizedQuery)) {
      score += 30;
      addMatchedField(matchedFields, "keyword");
    }
  }

  if (normalizedDescription.includes(normalizedQuery)) {
    score += 20;
    addMatchedField(matchedFields, "description");
  }

  if (normalizedCategory.includes(normalizedQuery)) {
    score += 10;
    addMatchedField(matchedFields, "category");
  }

  for (const token of tokens) {
    if (!token || token === normalizedQuery) {
      continue;
    }

    if (normalizedTitle.includes(token)) {
      score += 12;
      addMatchedField(matchedFields, "title");
    }

    if (normalizedKeywords.some((keyword) => keyword.includes(token))) {
      score += 8;
      addMatchedField(matchedFields, "keyword");
    }

    if (normalizedDescription.includes(token)) {
      score += 5;
      addMatchedField(matchedFields, "description");
    }

    if (normalizedCategory.includes(token)) {
      score += 3;
      addMatchedField(matchedFields, "category");
    }
  }

  return {
    score,
    matchedFields: Array.from(matchedFields),
  };
}

export function searchAllContent(query: string): SearchResultItem[] {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return [];
  }

  return buildSearchIndex()
    .map((item) => {
      const { score, matchedFields } = calculateSearchScore(item, query);

      return {
        ...item,
        score,
        matchedFields,
      };
    })
    .filter((item) => item.score > 0)
    .sort((firstItem, secondItem) => {
      const scoreDifference = secondItem.score - firstItem.score;

      if (scoreDifference !== 0) {
        return scoreDifference;
      }

      return firstItem.title.localeCompare(secondItem.title);
    });
}

export function filterSearchResults(
  results: SearchResultItem[],
  type: SearchFilterType,
): SearchResultItem[] {
  if (type === "ALL") {
    return [...results];
  }

  return results.filter((result) => result.type === type);
}

export function groupSearchResultsByType(
  results: SearchResultItem[],
): Record<SearchResultType, SearchResultItem[]> {
  return {
    SERVICE: results.filter((result) => result.type === "SERVICE"),
    FAQ: results.filter((result) => result.type === "FAQ"),
    CHAT_TEMPLATE: results.filter((result) => result.type === "CHAT_TEMPLATE"),
  };
}

function getSimpleDistance(firstValue: string, secondValue: string): number {
  const first = normalizeSearchText(firstValue);
  const second = normalizeSearchText(secondValue);
  const maxLength = Math.max(first.length, second.length);
  let distance = Math.abs(first.length - second.length);

  for (
    let index = 0;
    index < Math.min(first.length, second.length);
    index += 1
  ) {
    if (first[index] !== second[index]) {
      distance += 1;
    }
  }

  return maxLength === 0 ? 0 : distance;
}

export function getSearchSuggestions(query: string): string[] {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return [...POPULAR_SEARCH_KEYWORDS];
  }

  const normalizedPopularKeywords = POPULAR_SEARCH_KEYWORDS.map((keyword) => ({
    keyword,
    normalizedKeyword: normalizeSearchText(keyword),
  }));

  const directMatches = normalizedPopularKeywords
    .filter(
      ({ normalizedKeyword }) =>
        normalizedKeyword.includes(normalizedQuery) ||
        normalizedQuery.includes(normalizedKeyword.split(" ")[0]),
    )
    .map(({ keyword }) => keyword);

  if (directMatches.length > 0) {
    return directMatches.slice(0, 3);
  }

  return normalizedPopularKeywords
    .filter(({ normalizedKeyword }) => {
      const keywordTokens = normalizedKeyword.split(" ").filter(Boolean);

      return (
        getSimpleDistance(normalizedQuery, normalizedKeyword) <= 3 ||
        keywordTokens.some(
          (token) => getSimpleDistance(normalizedQuery, token) <= 2,
        )
      );
    })
    .map(({ keyword }) => keyword)
    .slice(0, 3);
}
