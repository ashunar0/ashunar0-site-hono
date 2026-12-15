import { Icon } from "@/components/shared/icon";

export function Footer() {
	return (
		<footer class="border-t border-border bg-surface">
			<div class="mx-auto flex max-w-5xl flex-col-reverse items-center justify-between gap-4 px-6 py-8 sm:flex-row">
				{/* ビルド時に確定する。年が変わったら次のデプロイで追いつく */}
				<p class="text-sm text-fg-muted">© {new Date().getFullYear()} ashunar0</p>

				<div class="flex items-center gap-5">
					<a href="/posts" class="text-sm text-fg-muted transition-colors hover:text-fg">
						Posts
					</a>
					<a
						href="https://github.com/ashunar0"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
						class="text-fg-muted transition-colors hover:text-fg"
					>
						<Icon name="simple-icons:github" class="size-5" />
					</a>
					<a
						href="https://x.com/ashunar0"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="X"
						class="text-fg-muted transition-colors hover:text-fg"
					>
						{/* GitHub と違って枠いっぱいに描かれているので、一回り小さくして揃える */}
						<Icon name="simple-icons:x" class="size-4" />
					</a>
				</div>
			</div>
		</footer>
	);
}
