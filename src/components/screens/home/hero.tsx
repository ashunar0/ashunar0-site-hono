import { Icon } from "@/components/shared/icon";
import { PROFILE } from "@/config";

/**
 * 写真の上は明るさがテーマと関係なく決まるので、この中だけテーマ連動の色を使わない。
 * 狭い画面では負のマージンで main の余白を打ち消し、写真を画面幅いっぱいに広げる。
 */
export function Hero() {
	return (
		<section class="relative overflow-hidden rounded-xl border border-border max-sm:-mx-6 max-sm:-mt-14 max-sm:rounded-none max-sm:border-0">
			{/* 開いてすぐ見える、いちばん大きな画像。lazy にすると配置が決まるまで読み込みが始まらない */}
			<img
				src="/hero.webp"
				alt=""
				width="1600"
				height="900"
				decoding="async"
				class="h-80 w-full object-cover sm:h-96"
			/>

			{/* 全面に黒を敷くと写真が濁るので、文字の乗る下と左だけを暗くする */}
			<div class="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent" />
			<div class="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-transparent" />

			<div class="absolute inset-0 flex flex-col justify-end gap-6 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-10">
				<div class="max-w-md">
					<h1 class="text-2xl font-bold tracking-tight text-balance text-white sm:text-3xl">
						Hi, I'm asahi.
					</h1>
					<p class="mt-3 text-sm leading-relaxed text-white/75">{PROFILE.bio}</p>
				</div>

				<div class="flex shrink-0 items-center gap-5">
					<a
						href={PROFILE.github}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
						class="text-white/70 transition-colors hover:text-white"
					>
						<Icon name="simple-icons:github" class="size-5" />
					</a>
					<a
						href={PROFILE.x}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="X"
						class="text-white/70 transition-colors hover:text-white"
					>
						<Icon name="simple-icons:x" class="size-4" />
					</a>
					<a
						href="/posts/"
						class="group/posts inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
					>
						Posts
						<Icon
							name="lucide:arrow-right"
							class="size-4 transition-transform group-hover/posts:translate-x-0.5"
						/>
					</a>
				</div>
			</div>
		</section>
	);
}
