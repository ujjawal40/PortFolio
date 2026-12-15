/**
 * Build-time lookup of public repository facts from the GitHub REST API.
 * Never fails the build: any network or API error resolves to null and the
 * page simply leaves the facts out.
 */
export interface RepoInfo {
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
  url: string;
}

const cache = new Map<string, Promise<RepoInfo | null>>();

async function fetchRepo(repo: string): Promise<RepoInfo | null> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-site-build',
  };
  const token = import.meta.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      description: data.description ?? null,
      language: data.language ?? null,
      stars: data.stargazers_count ?? 0,
      pushedAt: data.pushed_at,
      url: data.html_url,
    };
  } catch {
    return null;
  }
}

export function getRepoInfo(repo: string): Promise<RepoInfo | null> {
  if (!cache.has(repo)) cache.set(repo, fetchRepo(repo));
  return cache.get(repo)!;
}
