import { Icon } from "@/components/shared/icon";

/** ニュースをやめたことを、X などに残っているリンクから来た人に伝える。 */
export function NewsClosed() {
	return (
		<div class="flex flex-col items-center gap-10 py-16 text-center">
			<div class="flex flex-col gap-4">
				<h1 class="text-lg font-bold tracking-tight text-balance">ニュースは一旦閉鎖しました！</h1>
				<p class="text-sm text-fg-muted text-balance">
					Grok Bot、良かったんだけど、ちょっと費用に見合わなかったので、一時的に停止しました。
				</p>
			</div>

			<a
				href="/posts/"
				class="group/next inline-flex items-center gap-1.5 text-sm font-semibold text-fg-muted transition-colors hover:text-fg"
			>
				記事一覧へ
				<Icon
					name="lucide:arrow-right"
					class="size-4 transition-transform group-hover/next:translate-x-0.5"
				/>
			</a>
		</div>
	);
}
