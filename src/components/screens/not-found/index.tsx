import { Icon } from "@/components/shared/icon";

export function NotFound() {
	return (
		<div class="flex flex-col items-center gap-10 text-center">
			{/* 下の見出しが同じことを伝えるので alt は空。出てくる動きは not-found.css */}
			<img
				src="/404notfound.svg"
				alt=""
				width="750"
				height="500"
				class="not-found-image w-full max-w-2xl"
			/>

			<h1 class="text-lg font-bold tracking-tight text-balance">
				このページはすでに削除されているか、URL が間違っている可能性があります。
			</h1>

			<a
				href="/"
				class="group/back inline-flex items-center gap-1.5 text-sm font-semibold text-fg-muted transition-colors hover:text-fg"
			>
				<Icon
					name="lucide:arrow-left"
					class="size-4 transition-transform group-hover/back:-translate-x-0.5"
				/>
				トップへ戻る
			</a>
		</div>
	);
}
