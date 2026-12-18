import { createSnapPager } from "@/components/shared/snap-pager";

/** スライドを、ボタンと左右の矢印キーで送れるようにする。全画面にもできる。 */
export function mountSlideViewer(): void {
	const viewer = document.querySelector<HTMLElement>("[data-slide-viewer]");
	if (!viewer) return;

	const track = viewer.querySelector<HTMLElement>("[data-slide-track]")!;
	const prev = viewer.querySelector<HTMLButtonElement>("[data-slide-prev]")!;
	const next = viewer.querySelector<HTMLButtonElement>("[data-slide-next]")!;
	const number = viewer.querySelector<HTMLElement>("[data-slide-number]")!;
	const images = [...track.querySelectorAll("img")];

	const pager = createSnapPager(track, images.length, (index) => {
		number.textContent = String(index + 1);
		// disabled にすると押した直後にフォーカスが外れるので、aria-disabled で伝える
		prev.setAttribute("aria-disabled", String(index === 0));
		next.setAttribute("aria-disabled", String(index === images.length - 1));

		// 送ったときに待たせないよう、前後の画像を先に読んでおく
		for (const image of images.slice(Math.max(index - 1, 0), index + 3)) image.loading = "eager";
	});

	prev.addEventListener("click", () => pager.move(-1));
	next.addEventListener("click", () => pager.move(1));

	document.addEventListener("keydown", (event) => {
		if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
		if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
		// 検索の入力中は、文字のカーソルを動かすキーとして使う
		if (document.querySelector("dialog[open]")) return;

		event.preventDefault();
		pager.move(event.key === "ArrowLeft" ? -1 : 1);
	});

	mountFullscreen(viewer);
}

function mountFullscreen(viewer: HTMLElement): void {
	const button = viewer.querySelector<HTMLButtonElement>("[data-slide-fullscreen]")!;
	// 要素の全画面表示に対応していないブラウザでは、ボタンを出さない
	if (!document.fullscreenEnabled) return;
	button.hidden = false;

	button.addEventListener("click", () => {
		if (document.fullscreenElement) void document.exitFullscreen();
		else void viewer.requestFullscreen();
	});

	// Esc でも終わるので、押したときではなく切り替わったときに直す
	viewer.addEventListener("fullscreenchange", () => {
		const label = document.fullscreenElement ? "全画面表示を終了" : "全画面表示";
		button.setAttribute("aria-label", label);
	});
}
