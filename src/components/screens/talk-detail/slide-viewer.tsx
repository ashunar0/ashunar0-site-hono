import { Icon } from "@/components/shared/icon";
import type { Slide } from "@/features/talks/slides";

const buttonClass =
	"grid size-10 cursor-pointer place-items-center rounded-md text-fg-muted transition-colors hover:bg-hover hover:text-fg aria-disabled:pointer-events-none aria-disabled:opacity-30";

/** スライドを 1 枚ずつ見せる。送る動きは slide-viewer.client.ts、全画面の見た目は slide-viewer.css が持つ。 */
export function SlideViewer({ slides }: { slides: Slide[] }) {
	return (
		<section
			data-slide-viewer
			aria-label="スライド"
			class="slide-viewer overflow-hidden rounded-lg border border-border bg-surface"
		>
			<ol
				data-slide-track
				class="slide-track flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-surface-sunken"
			>
				{slides.map((slide, index) => (
					// relative が無いと、sr-only の文字が箱の外に並び、ページ全体が横に伸びる
					<li class="relative w-full shrink-0 snap-start snap-always">
						{/* 文字が画像になっていて読み上げられないので alt は空。伝えたいことは本文に書く */}
						<img
							src={slide.src}
							alt=""
							width={slide.width}
							height={slide.height}
							loading={index === 0 ? "eager" : "lazy"}
							decoding="async"
							class="w-full"
						/>
						<span class="sr-only">{index + 1} 枚目</span>
					</li>
				))}
			</ol>

			<div class="slide-controls grid grid-cols-[1fr_auto_1fr] items-center border-t border-border p-1">
				<div class="slide-pager col-start-2 flex items-center gap-2">
					<button type="button" data-slide-prev aria-label="前のスライド" class={buttonClass}>
						<Icon name="lucide:chevron-left" class="size-5" />
					</button>
					<p aria-live="polite" class="min-w-16 text-center text-sm text-fg-muted tabular-nums">
						<span data-slide-number>1</span> / {slides.length}
					</p>
					<button type="button" data-slide-next aria-label="次のスライド" class={buttonClass}>
						<Icon name="lucide:chevron-right" class="size-5" />
					</button>
				</div>

				<button
					type="button"
					data-slide-fullscreen
					aria-label="全画面表示"
					class={`${buttonClass} justify-self-end`}
				>
					<Icon name="lucide:maximize" class="slide-enter-fullscreen size-4" />
					<Icon name="lucide:minimize" class="slide-exit-fullscreen size-4" />
				</button>
			</div>
		</section>
	);
}
