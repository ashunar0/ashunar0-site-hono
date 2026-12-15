import type { Slide } from "@/features/talks/slides";

export function SlideList({ slides }: { slides: Slide[] }) {
	return (
		<section class="mt-10">
			<h2 class="sr-only">スライド</h2>

			<ol class="flex flex-col gap-4">
				{slides.map((slide, index) => (
					<li>
						{/* 文字が画像になっていて読み上げられないので alt は空。伝えたいことは本文に書く */}
						<img
							src={slide.src}
							alt=""
							width={slide.width}
							height={slide.height}
							loading="lazy"
							decoding="async"
							class="w-full rounded-lg border border-border bg-surface-sunken"
						/>
						<span class="sr-only">{index + 1} 枚目</span>
					</li>
				))}
			</ol>
		</section>
	);
}
