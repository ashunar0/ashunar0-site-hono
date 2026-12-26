import { Icon } from "@/components/shared/icon";
import { SITE_URL } from "@/config";
import { postPath } from "@/features/posts/lib/path";
import type { Post } from "@/features/posts/type";

type Props = {
	post: Post;
	/** inline は目次の下に並べる組。float は狭い画面で本文の上に浮かせる組で、地から離すために影を持つ。 */
	variant?: "inline" | "float";
	class?: string;
};

/*
 * 公式ウィジェットは外部のスクリプトと iframe を読み込み、色もテーマに合わせられないので、ただのリンクにする。
 *
 * X は /intent/post ではなく /intent/tweet を使う。前者は iOS で X アプリに渡ったとき、
 * 投稿画面と解釈されず内蔵ブラウザに落ちることがある。
 */
function shareUrlsOf(post: Post) {
	const url = new URL(postPath(post), SITE_URL);
	return {
		x: `https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url.href)}`,
		// はてブは https のとき /entry/s/<host><path> がブックマーク追加のページになる
		hatena: `https://b.hatena.ne.jp/entry/s/${url.host}${url.pathname}`,
	};
}

export function ShareLinks({ post, variant = "inline", class: className = "" }: Props) {
	const urls = shareUrlsOf(post);
	// 文字色に surface を使うのは、brand の明るさがテーマで入れ替わっても読めるようにするため
	const item = `inline-flex size-11 items-center justify-center rounded-full bg-brand text-surface transition-opacity hover:opacity-90 ${variant === "float" ? "shadow-lg" : ""}`;

	return (
		<div class={`flex items-center gap-3 ${className}`}>
			<a href={urls.x} target="_blank" rel="noopener noreferrer" aria-label="X で共有" class={item}>
				<Icon name="simple-icons:x" class="size-4" />
			</a>
			<a
				href={urls.hatena}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="はてなブックマークに追加"
				class={item}
			>
				<span class="text-lg font-bold" aria-hidden="true">
					B!
				</span>
			</a>
		</div>
	);
}
