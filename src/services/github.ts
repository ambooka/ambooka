// GitHub service using native fetch instead of Octokit

export interface GitHubRepo {
    id: number
    name: string
    full_name: string
    html_url: string
    description?: string
    language?: string | null
    stargazers_count: number
    owner?: { login: string }
    homepage?: string | null
    updated_at?: string
    pushed_at?: string
    [key: string]: unknown
}

export class GitHubService {
    private token?: string
    private base = 'https://api.github.com'

    constructor(token?: string) {
        this.token = token
    }

    private headers() {
        const h: Record<string, string> = { 'Accept': 'application/vnd.github+json' }
        if (this.token) h['Authorization'] = `token ${this.token}`
        return h
    }

    async getRepositories(username: string, opts: { maxRepos?: number; sortBy?: string; includePrivate?: boolean } = {}): Promise<GitHubRepo[]> {
        const max = opts.maxRepos == null ? Infinity : Math.max(0, opts.maxRepos);
        const sort = opts.sortBy || 'updated';
        const result: GitHubRepo[] = [];
        const seen = new Set<number>();
        for(let page=1; result.length<max; page++){
            const perPage = Math.min(100, max === Infinity ? 100 : Math.max(1,max-result.length));
            const path = opts.includePrivate ? '/user/repos' : `/users/${encodeURIComponent(username)}/repos`;
            const visibility = opts.includePrivate ? 'visibility=all' : 'type=public';
            const url = `${this.base}${path}?per_page=${perPage}&page=${page}&sort=${encodeURIComponent(sort)}&${visibility}`;
            const res = await fetch(url,{headers:this.headers()});
            if(!res.ok) throw new Error(`GitHub API error ${res.status}`);
            const rows = await res.json() as GitHubRepo[];
            let added = 0;
            for(const repo of rows){
                if(!seen.has(repo.id)){seen.add(repo.id);result.push(repo);added++;}
            }
            if(rows.length<perPage || added===0 || (res.headers.get('Link') && !res.headers.get('Link')?.includes('rel="next"'))) break;
        }
        return result.slice(0,max === Infinity ? result.length : max);
    }

    /**
     * Fetch raw README.md content for a repository.
     * - Returns raw markdown text when successful.
     * - Requires authentication to read private repo READMEs.
     */
    async getReadme(owner: string, repo: string): Promise<string> {
        const url = `${this.base}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`
        // Request raw markdown text
        const headers = { ...this.headers(), Accept: 'application/vnd.github.html' }
        const res = await fetch(url, { headers })
        if (!res.ok) {
            const text = await res.text()
            throw new Error(`Failed to fetch README (${res.status}): ${text}`)
        }
        const markdown = await res.text()
        return markdown
    }
}