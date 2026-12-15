import type { Child } from "hono/jsx";
import astroDark from "@/assets/logos/astro-dark.svg?raw";
import drizzleMono from "@/assets/logos/drizzle-mono.svg?raw";
import drizzle from "@/assets/logos/drizzle.svg?raw";
import nextjsMono from "@/assets/logos/nextjs-mono.svg?raw";
import rails from "@/assets/logos/rails.svg?raw";
import tanstack from "@/assets/logos/tanstack.svg?raw";
import unityMono from "@/assets/logos/unity-mono.svg?raw";
import { Icon } from "@/components/shared/icon";
import { InlineSvg } from "@/components/shared/inline-svg";

const size = "h-8 w-auto";
const lightOnly = `${size} dark:hidden`;
const darkOnly = `hidden ${size} dark:block`;

/*
 * 触れた技術。増減はここを直す。ロゴは公式の配色のまま使い、片方のテーマで沈むものだけ差し替える。
 * Iconify に無いもの、配色が合わないものは assets/logos のファイルを使う。
 */
const groups: { label: string; skills: { name: string; logo: Child }[] }[] = [
	{
		label: "Frontend",
		skills: [
			{ name: "TypeScript", logo: <Icon name="logos:typescript-icon" class={size} /> },
			{ name: "React", logo: <Icon name="logos:react" class={size} /> },
			{ name: "Vue", logo: <Icon name="logos:vue" class={size} /> },
			// logos:nextjs-icon は暗い地専用。元から黒一色なので、文字色で出す単色版を使う
			{ name: "Next.js", logo: <InlineSvg svg={nextjsMono} class={size} /> },
			// マークが暗色で暗い地に沈む。グラデーションがあり単色にできないので、公式の暗い背景用に替える
			{
				name: "Astro",
				logo: (
					<>
						<Icon name="logos:astro-icon" class={lightOnly} />
						<InlineSvg svg={astroDark} class={darkOnly} />
					</>
				),
			},
			{ name: "TanStack Query", logo: <InlineSvg svg={tanstack} class={size} /> },
			{ name: "Tailwind CSS", logo: <Icon name="logos:tailwindcss-icon" class={size} /> },
		],
	},
	{
		label: "Backend",
		skills: [
			{ name: "Hono", logo: <Icon name="logos:hono" class={size} /> },
			// logos:rails は文字入りで幅が浮く
			{ name: "Rails", logo: <InlineSvg svg={rails} class={size} /> },
			// ライムグリーンは明るい地で読めない（1.25:1）ので、明るい地だけ単色版にする
			{
				name: "Drizzle",
				logo: (
					<>
						<InlineSvg svg={drizzleMono} class={lightOnly} />
						<InlineSvg svg={drizzle} class={darkOnly} />
					</>
				),
			},
			{ name: "zod", logo: <Icon name="logos:zod" class={size} /> },
		],
	},
	{
		label: "Tools",
		skills: [
			{ name: "Cloudflare", logo: <Icon name="logos:cloudflare-icon" class={size} /> },
			{ name: "Docker", logo: <Icon name="logos:docker-icon" class={size} /> },
			{ name: "Figma", logo: <Icon name="logos:figma" class={size} /> },
			{ name: "Unity", logo: <InlineSvg svg={unityMono} class={size} /> },
		],
	},
];

export function Skills() {
	return (
		<section class="mt-12">
			<h2 class="font-semibold tracking-wider text-fg"># Skills</h2>

			<div class="mt-6 space-y-7">
				{groups.map(({ label, skills }) => (
					<div>
						<h3 class="text-xs font-semibold tracking-wider text-fg-muted uppercase">{label}</h3>

						{/* ロゴは縦横比がばらばらなので、幅と高さを固定した枠の中央に置いて列を揃える */}
						<ul class="mt-3 flex flex-wrap gap-x-2 gap-y-5">
							{skills.map(({ name, logo }) => (
								<li class="flex w-20 flex-col items-center gap-2">
									<span class="flex h-8 items-center">{logo}</span>
									<span class="text-center text-xs leading-tight text-balance text-fg-muted">
										{name}
									</span>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</section>
	);
}
