import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import {
  readmeSanitizeSchema,
  rehypeCopyButton,
  rehypeGithubAlerts,
  rehypeRelativeLinksAndAssets,
  remarkLinkHostFixer,
} from "./plugins";

export interface RenderMarkdownOptions {
  content: string;
  owner: string;
  repo: string;
  branch: string;
}

export async function renderMarkdown({ content, owner, repo, branch }: RenderMarkdownOptions): Promise<string> {
  const blobHost = `https://github.com/${owner}/${repo}/blob/${branch}`;
  const assetHost = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/`;

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkLinkHostFixer, { host: blobHost })
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize, readmeSanitizeSchema)
    .use(rehypeGithubAlerts)
    .use(rehypeRelativeLinksAndAssets, { blobHost, assetHost })
    .use(rehypeHighlight, { detect: false, ignoreMissing: true })
    .use(rehypeCopyButton)
    .use(rehypeStringify)
    .process(content);

  return String(file);
}
