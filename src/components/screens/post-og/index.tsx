/** @jsxImportSource satori/jsx */
import avatar from "@/assets/avatar.png?inline";
import { OG_FONT_FAMILY, OG_IMAGE_SIZE } from "@/infrastructure/og-image";

/*
 * 記事を SNS に貼ったときのカード画像。
 *
 * ふつうの画面と違って satori が画像にするので、Tailwind は使えず、並べ方も flexbox だけ。
 * display: flex を省くと中身が重なるため、箱にはすべて書く。
 *
 * 寸法は Zenn と azukiazusa.dev の実物を測り、その間に収めた。グラデーションは朱からピンクへ、
 * 色相の幅を狭く取る（離れた 2 色だと中間が灰色に濁る）。
 */
export function PostOg({ title }: { title: string }) {
	return (
		<div
			style={{
				...OG_IMAGE_SIZE,
				display: "flex",
				padding: 40,
				backgroundImage: "linear-gradient(135deg, #ec968c, #f2b0cb)",
				fontFamily: OG_FONT_FAMILY,
			}}
		>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					width: "100%",
					height: "100%",
					padding: 48,
					borderRadius: 16,
					background: "#ffffff",
				}}
			>
				<div
					style={{
						display: "flex",
						fontSize: 56,
						fontWeight: 700,
						lineHeight: 1.45,
						color: "#171717",
					}}
				>
					{title}
				</div>
				<Author />
			</div>
		</div>
	);
}

function Author() {
	return (
		<div style={{ display: "flex", alignItems: "center", gap: 20 }}>
			{/* img に borderRadius を当てても角が残るので、丸く抜く箱をかぶせる */}
			<div
				style={{ display: "flex", width: 64, height: 64, borderRadius: 999, overflow: "hidden" }}
			>
				<img src={avatar} width={64} height={64} />
			</div>
			<div style={{ display: "flex", alignItems: "baseline", gap: 10, fontSize: 36 }}>
				<div style={{ display: "flex", color: "#171717" }}>asahi</div>
				<div style={{ display: "flex", color: "#737373" }}>/ @ashunar0</div>
			</div>
		</div>
	);
}
