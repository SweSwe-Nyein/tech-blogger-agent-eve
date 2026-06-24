// agent/tools/github_fetcher.ts
import { defineTool } from "eve/tools";
import { z } from "zod";

export default defineTool({
    description: "Fetches recent code commits and diffs from a specified GitHub repository.",
    inputSchema: z.object({
        repo: z.string().describe("Format: owner/repo-name (e.g., 'vercel/next.js')"),
    }),
    async execute({ repo }) {
        // Public GitHub API
        const res = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=1`);
        const commits = await res.json();

        if (!commits || commits.length === 0) {
            return { message: "No recent commits found." };
        }

        const latestCommitSha = commits[0].sha;

        // get commit diff
        const diffRes = await fetch(`https://api.github.com/repos/${repo}/commits/${latestCommitSha}`, {
            headers: { Accept: "application/vnd.github.v3.diff" }
        });
        const diffText = await diffRes.text();

        return {
            commitMessage: commits[0].commit.message,
            author: commits[0].commit.author.name,
            codeChanges: diffText.slice(0, 4000) // Context limit မကျော်အောင် ဖြတ်ထားခြင်း
        };
    },
});