// ブラウザで動くスクリプトの入口。どのページでも読み、対象の要素が無ければ何もしない。
import { mountSearch } from "@/components/screens/layout/search/search.client";
import { mountThemeToggle } from "@/components/screens/layout/theme-toggle.client";
import { mountCopyCode } from "@/components/shared/markdown-body/copy-code.client";
import { mountCopyMarkdown } from "@/components/screens/post-detail/copy-markdown.client";
import { mountTableOfContents } from "@/components/screens/post-detail/table-of-contents.client";
import { mountSlideViewer } from "@/components/screens/talk-detail/slide-viewer.client";
import { mountTweets } from "@/components/shared/markdown-body/tweets.client";

mountThemeToggle();
mountSearch();
mountCopyMarkdown();
mountCopyCode();
mountTableOfContents();
mountTweets();
mountSlideViewer();
