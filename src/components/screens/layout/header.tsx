import logo from "@/assets/logo.svg?raw";
import { Icon } from "@/components/shared/icon";
import { InlineSvg } from "@/components/shared/inline-svg";
import { PROFILE } from "@/config";
import { SearchButton } from "./search/search-button";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
	{ href: "/posts", label: "Posts" },
	{ href: "/talks", label: "Talks" },
];

export function Header({ path }: { path: string }) {
	// 現在地のナビを濃く出す。/posts/xxx でも Posts を現在地として扱う。
	const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`);

	return (
		<header class="border-b border-border bg-surface">
			<div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
				{/* 狭い画面ではナビと並びきらないので、ロゴを一回り小さくする */}
				<a href="/" aria-label="ashunar0" class="text-fg transition-colors hover:text-fg-soft">
					<InlineSvg svg={logo} class="h-5 w-auto sm:h-6" />
				</a>
				<div class="flex items-center gap-4 sm:gap-6">
					<nav class="flex gap-4 text-sm sm:gap-6">
						{navItems.map(({ href, label }) => (
							<a
								href={href}
								class={`font-semibold transition-colors hover:text-fg ${isCurrent(href) ? "text-fg" : "text-fg-muted"}`}
							>
								{label}
							</a>
						))}
					</nav>
					<SearchButton />
					<ThemeToggle />
					{/* 狭い画面ではナビが入りきらないので GitHub を譲る。フッターにもある */}
					<a
						href={PROFILE.github}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
						class="hidden text-fg-muted transition-colors hover:text-fg sm:block"
					>
						<Icon name="simple-icons:github" class="size-5" />
					</a>
				</div>
			</div>
		</header>
	);
}
