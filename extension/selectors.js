// ============================================================================
// ShareLM Selector Configuration — Single Source of Truth
// ============================================================================
// CONSTRAINTS: This object must remain parseable by Python's json5 library.
// Do NOT use template literals, function calls, variable references, or
// anything other than plain string/number/boolean/null literals.
// ============================================================================

var SHARELM_SELECTORS = {
  platforms: {
    gradio: {
      name: "Gradio (HuggingFace)",
      url_pattern: null,
      detection: "body > gradio-app",
      user_msg: "[data-testid=\"user\"]",
      bot_msg: "[data-testid=\"bot\"]"
    },
    chatui: {
      name: "ChatUI (HuggingFace)",
      url_pattern: null,
      detection: "[class=\"contents h-full\"]",
      user_msg: "[class=\"max-w-full whitespace-break-spaces break-words rounded-2xl px-5 py-3.5 text-gray-500 dark:text-gray-400\"]",
      user_msg_fallback: "[class=\"disabled w-full appearance-none whitespace-break-spaces text-wrap break-words bg-inherit px-5 py-3.5 text-gray-500 dark:text-gray-400\"]",
      bot_msg: "[class=\"prose max-w-none dark:prose-invert max-sm:prose-sm prose-headings:font-semibold prose-h1:text-lg prose-h2:text-base prose-h3:text-base prose-pre:bg-gray-800 dark:prose-pre:bg-gray-900\"]"
    },
    chatgpt: {
      name: "ChatGPT",
      url_pattern: "chatgpt.com",
      url_pattern_alt: "chat.openai.com",
      detection: "div#root > div.relative.flex.flex-col",
      detection_fallback: "body > div#root",
      user_msg: "[data-user-message-bubble=\"true\"]",
      bot_msg: "[data-markdown-text-style=\"assistant-message\"]",
      link_selector: "span.max-w-full.grow.truncate.overflow-hidden.text-center"
    },
    claude: {
      name: "Claude",
      url_pattern: "claude.ai",
      detection: "div#root > div.cds-root",
      detection_fallback: "div#root",
      user_msg: "[data-testid=\"user-message\"]",
      bot_msg: "[data-testid=\"assistant-message\"] > div.flex-col",
      link_selector: "span.text-nowrap.text-text-300.break-all.truncate.font-normal.group-hover\\/tag\\:text-text-200"
    },
    grok: {
      name: "Grok",
      url_pattern: "grok.com",
      detection: "body > div[class*=\"group/sidebar-wrapper\"][class*=\"h-svh\"]",
      user_msg: "[data-testid=\"user-message\"] .response-content-markdown",
      bot_msg: "[data-testid=\"assistant-message\"]",
      sub_bot_selectors: [
        ".response-content-markdown",
        "[id^=\"artifact_card_\"]"
      ],
      sub_bot_filters: [
        "[class=\"flex flex-row px-4 py-2 h-10 items-center rounded-t-xl bg-surface-l2 border border-border-l1\"]",
        "[class=\"sticky w-full right-2 z-10 @[1280px]/mainview:z-40 @[1280px]/mainview:top-10 top-24 @[0px]/preview:top-5 print:hidden\"]",
        "[class=\"katex-html\"]",
        "[class=\"katex-mathml\"] > math > semantic > mrow",
        "mrow"
      ]
    },
    gemini: {
      name: "Gemini",
      url_pattern: "gemini.google.com",
      detection: null,
      user_msg: "div.query-text",
      user_msg_exclude: ".cdk-visually-hidden",
      bot_msg: "div.markdown-main-panel"
    },
    mistral: {
      name: "Mistral",
      url_pattern: "chat.mistral.ai",
      detection: "main",
      detection_fallback: "main",
      user_msg: "[data-message-author-role=\"user\"] .select-text",
      bot_msg: "[data-message-author-role=\"assistant\"] [data-message-part-type=\"answer\"]"
    },
    poe: {
      name: "Poe",
      url_pattern: "poe.com",
      detection: null,
      user_msg: "[class*=\"Prose_presets_theme-on-accent__\"]",
      bot_msg: "[class*=\"Prose_presets_theme-hi-contrast__\"]"
    },
    perplexity: {
      name: "Perplexity",
      url_pattern: "perplexity.ai",
      detection: null,
      user_msg: "[class*=\"group/user-bubble\"] [data-renderer=\"lm\"]",
      bot_msg: "div.prose"
    },
    cohere: {
      name: "Cohere",
      url_pattern: "dashboard.cohere.com",
      test_path: "/playground/chat",
      detection: "section:has([data-component=\"ChatFuncitonality\"])",
      user_msg: "[data-component=\"MessageBody\"]",
      bot_msg: "[data-source-file=\"Markdown.tsx\"]"
    }
  },
  rating: {
    parent: "div.absolute.-bottom-4.right-0",
    positive: "[title=\"Remove +1\"]",
    negative: "[title=\"Remove -1\"]"
  },
  canvas: {
    content: "#codemirror > div > div.cm-scroller > div",
    container: "#codemirror"
  }
};
