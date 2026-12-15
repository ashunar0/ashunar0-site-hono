import type { JSX } from "hono/jsx";

// 見た目は hisui の card.css が data-* 属性に当てる。ここは属性を出すだけ。
// このサイトは外枠しか使わないので、root だけを持つ（header などは使うときに足す）
type CardRootProps = JSX.IntrinsicElements["div"] & {
	emphasis?: "outline" | "subtle";
};

function Root({ emphasis, ...props }: CardRootProps) {
	return <div data-emphasis={emphasis} {...props} data-scope="card" data-part="root" />;
}

export const Card = { Root };
