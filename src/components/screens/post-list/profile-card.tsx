import { Icon } from "@/components/shared/icon";
import { Card } from "@/components/ui/card/card";
import { PROFILE } from "@/config";

export function ProfileCard() {
	return (
		<Card.Root class="p-5">
			<div class="flex items-center gap-3">
				{/* すぐ横に名前があり、読み上げると二重になるので alt は空。表示の 2 倍の大きさで持つ */}
				<img
					src="/avatar.webp"
					alt=""
					width="112"
					height="112"
					loading="lazy"
					decoding="async"
					class="size-14 shrink-0 rounded-full border border-border object-cover"
				/>
				<div class="min-w-0">
					<p class="truncate font-semibold">asahi</p>
					<p class="truncate text-sm text-fg-muted">@ashunar0</p>
				</div>
			</div>

			<p class="mt-4 text-sm text-fg-soft">{PROFILE.bio}</p>

			<div class="mt-4 flex items-center gap-3">
				<a
					href={PROFILE.github}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="GitHub"
					class="text-fg-muted transition-colors hover:text-fg"
				>
					<Icon name="simple-icons:github" class="size-5" />
				</a>
				<a
					href={PROFILE.x}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="X"
					class="text-fg-muted transition-colors hover:text-fg"
				>
					<Icon name="simple-icons:x" class="size-4" />
				</a>
			</div>
		</Card.Root>
	);
}
