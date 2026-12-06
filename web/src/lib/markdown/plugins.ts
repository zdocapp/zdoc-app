import type { Element, ElementContent, Root as HastRoot } from "hast";
import type { Link } from "mdast";
import { defaultSchema } from "rehype-sanitize";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

export function isRelativePath(url: string): boolean {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  return !(
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  );
}

export function isGitHubBlobUrl(url: string): boolean {
  return /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[^/]+\/.+$/.test(url);
}

export function convertGitHubBlobUrl(url: string): string {
  const match = url.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/);
  if (!match) return url;
  const [, owner, repo, branch, filePath] = match;
  return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;
}

export function resolveAssetUrl(src: string, assetHost: string): string {
  if (!src) return "";
  if (!assetHost) return src;
  const normalizedHost = assetHost.endsWith("/") ? assetHost : `${assetHost}/`;

  if (!src.startsWith("http") && !src.startsWith("//") && !src.startsWith("data:") && !src.startsWith("/")) {
    return normalizedHost + src.replace(/^\.\//, "");
  }
  if (src.startsWith("//")) {
    return `https:${src}`;
  }
  if (src.startsWith("/")) {
    return normalizedHost + src.replace(/^\//, "");
  }
  if (isGitHubBlobUrl(src)) {
    return convertGitHubBlobUrl(src);
  }
  return src;
}

/**
 * Fix relative Markdown links to point to GitHub blob URLs.
 */
export const remarkLinkHostFixer: Plugin<[{ host: string }]> = ({ host }) => {
  const cleanHost = host.replace(/\/$/, "");
  return (tree) => {
    visit(tree, "link", (node: Link) => {
      if (isRelativePath(node.url)) {
        node.url = `${cleanHost}/${node.url.replace(/^\.\//, "")}`;
      }
    });
  };
};

/**
 * Safe sanitize schema extending GitHub defaults to preserve layout attributes
 * commonly used in READMEs (align, width, height, details/summary, picture/source, inline style).
 */
export const readmeSanitizeSchema = {
  ...defaultSchema,
  tagNames: [
    ...(defaultSchema.tagNames || []),
    "picture",
    "source",
    "video",
    "details",
    "summary",
    "figure",
    "figcaption",
    "kbd",
    "mark",
  ],
  attributes: {
    ...defaultSchema.attributes,
    "*": [...(defaultSchema.attributes?.["*"] || []), "align", "style"],
    img: [...(defaultSchema.attributes?.img || []), "width", "height", "align", "loading", "decoding"],
    a: [...(defaultSchema.attributes?.a || []), "target", "rel"],
    source: ["src", "srcSet", "media", "type"],
    video: ["src", "poster", "controls", "width", "height", "muted", "playsInline", "autoplay", "loop"],
    details: ["open"],
  },
};

const BADGE_IMAGE_RE =
  /(?:img\.shields\.io|badgen\.net|badge\.fury\.io|codecov\.io|coveralls\.io|komarev\.com|visitor-badge|hits\.seeyoufarm|\/badge\.svg(?:[?#]|$)|\/badges?\/)/i;

function isInternalZdocUrl(href: string): boolean {
  if (!href) return false;
  if (href.startsWith("#")) return true;
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  try {
    const parsed = new URL(href);
    return parsed.hostname === "zdoc.app" || parsed.hostname === "www.zdoc.app";
  } catch {
    return false;
  }
}

/**
 * Fix relative URLs on HTML <a>, <img>, <video>, <source> and mark external links target="_blank".
 */
export const rehypeRelativeLinksAndAssets: Plugin<[{ blobHost: string; assetHost: string }], HastRoot> = ({ blobHost, assetHost }) => {
  const cleanBlobHost = blobHost.replace(/\/$/, "");

  return (tree: HastRoot) => {
    let eagerContentImages = 0;

    visit(tree, "element", (node: Element) => {
      if (node.tagName === "a") {
        const href = node.properties?.href;
        if (typeof href === "string") {
          if (isRelativePath(href)) {
            node.properties.href = `${cleanBlobHost}/${href.replace(/^\.\//, "")}`;
          }
          const finalHref = String(node.properties.href || "");
          if (finalHref && !isInternalZdocUrl(finalHref)) {
            node.properties.target = "_blank";
            node.properties.rel = ["noopener"];
          }
        }
        return;
      }

      if (node.tagName === "source") {
        const srcSet = node.properties?.srcSet;
        if (typeof srcSet === "string") {
          node.properties.srcSet = resolveAssetUrl(srcSet, assetHost);
        }
        const src = node.properties?.src;
        if (typeof src === "string") {
          node.properties.src = resolveAssetUrl(src, assetHost);
        }
        return;
      }

      if (node.tagName === "img" || node.tagName === "video") {
        const src = node.properties?.src;
        if (typeof src === "string") {
          node.properties.src = resolveAssetUrl(src, assetHost);
        }
        if (node.tagName === "img") {
          const finalSrc = String(node.properties?.src || "");
          const isBadge = BADGE_IMAGE_RE.test(finalSrc);
          if (!node.properties.decoding) {
            node.properties.decoding = "async";
          }
          if (!node.properties.loading) {
            if (!isBadge && eagerContentImages < 2) {
              eagerContentImages++;
            } else {
              node.properties.loading = "lazy";
            }
          }
        }
      }
    });
  };
};

const ALERT_LABELS: Record<string, string> = {
  NOTE: "Note",
  TIP: "Tip",
  IMPORTANT: "Important",
  WARNING: "Warning",
  CAUTION: "Caution",
};

/**
 * Transform GitHub-style blockquote alerts (> [!NOTE], > [!WARNING], etc.)
 * into styled callout boxes.
 */
export const rehypeGithubAlerts: Plugin<[], HastRoot> = () => {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "blockquote") return;
      const firstParagraph = node.children.find(
        (c): c is Element => c.type === "element" && c.tagName === "p"
      );
      if (!firstParagraph || !firstParagraph.children.length) return;

      const firstChild = firstParagraph.children[0];
      if (firstChild.type !== "text") return;

      const match = firstChild.value.match(/^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(?:\r?\n)?/);
      if (!match) return;

      const alertType = match[1];
      const restText = firstChild.value.slice(match[0].length);

      if (restText) {
        firstChild.value = restText;
      } else {
        firstParagraph.children.shift();
        if (firstParagraph.children[0]?.type === "element" && firstParagraph.children[0].tagName === "br") {
          firstParagraph.children.shift();
        }
      }

      const titleNode: Element = {
        type: "element",
        tagName: "p",
        properties: { className: ["markdown-alert-title"] },
        children: [{ type: "text", value: ALERT_LABELS[alertType] || alertType }],
      };

      const remainingChildren: ElementContent[] = node.children.filter((child) => {
        if (child === firstParagraph && firstParagraph.children.length === 0) return false;
        return true;
      });

      node.tagName = "div";
      node.properties = {
        className: ["markdown-alert", `markdown-alert-${alertType.toLowerCase()}`],
      };
      node.children = [titleNode, ...remainingChildren];
    });
  };
};

const defaultCopyIcon: Element = {
  type: "element",
  tagName: "svg",
  properties: {
    xmlns: "http://www.w3.org/2000/svg",
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    className: ["default-icon"],
  },
  children: [
    {
      type: "element",
      tagName: "g",
      properties: {
        fill: "none",
        stroke: "currentColor",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": 2,
      },
      children: [
        { type: "element", tagName: "rect", properties: { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }, children: [] },
        { type: "element", tagName: "path", properties: { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, children: [] },
      ],
    },
  ],
};

const copiedIcon: Element = {
  type: "element",
  tagName: "svg",
  properties: {
    xmlns: "http://www.w3.org/2000/svg",
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "stroke-width": 2,
    className: ["copied-icon"],
  },
  children: [
    {
      type: "element",
      tagName: "g",
      properties: {
        fill: "none",
        stroke: "currentColor",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": 2,
      },
      children: [
        { type: "element", tagName: "path", properties: { d: "m12 15l2 2l4-4" }, children: [] },
        { type: "element", tagName: "rect", properties: { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }, children: [] },
        { type: "element", tagName: "path", properties: { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, children: [] },
      ],
    },
  ],
};

/**
 * Inject copy-to-clipboard buttons into fenced code blocks.
 */
export const rehypeCopyButton: Plugin<[], HastRoot> = () => {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName === "pre" && node.children.some((child) => child.type === "element" && child.tagName === "code")) {
        node.children.push({
          type: "element",
          tagName: "button",
          properties: {
            className: ["copy-button"],
            type: "button",
            "data-copy-target": "code",
            "aria-label": "Copy code",
            title: "Copy to clipboard",
          },
          children: [defaultCopyIcon, copiedIcon],
        });
      }
    });
  };
};
