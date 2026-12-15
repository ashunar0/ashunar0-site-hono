import type { JSX } from "hono/jsx";

// 見た目は hisui の badge.css が data-* 属性に当てる。ここは属性を出すだけ
type BadgeProps = JSX.IntrinsicElements["span"] & {
	tone?: "neutral" | "accent" | "success" | "danger" | "warning" | "info";
	emphasis?: "solid" | "subtle" | "outline" | "surface" | "plain";
	size?: "xs" | "sm" | "md" | "lg";
};

export function Badge({ tone, emphasis, size, ...props }: BadgeProps) {
	return (
		<span
			data-tone={tone}
			data-emphasis={emphasis}
			data-size={size}
			{...props}
			data-scope="badge"
			data-part="root"
		/>
	);
}
