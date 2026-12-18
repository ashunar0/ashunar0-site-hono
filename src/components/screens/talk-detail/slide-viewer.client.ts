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

/**
 * 全画面にする。iPhone のブラウザのように要素の全画面表示に対応していないときは、
 * ビューアをページの上に重ねて、画面いっぱいに広げる。見た目はどちらも data-expanded で決まる。
 */
function mountFullscreen(viewer: HTMLElement): void {
	const button = viewer.querySelector<HTMLButtonElement>("[data-slide-fullscreen]")!;
	let scrollY = 0;

	const setExpanded = (expanded: boolean) => {
		viewer.toggleAttribute("data-expanded", expanded);
		button.setAttribute("aria-label", expanded ? "全画面表示を終了" : "全画面表示");
		if (!expanded) window.scrollTo({ top: scrollY, behavior: "instant" });
	};

	const open = async () => {
		// 広げている間はページの高さが縮み、位置がずれる。閉じたときに戻せるよう、広げる前に覚えておく
		scrollY = window.scrollY;
		if (!document.fullscreenEnabled) return setExpanded(true);
		try {
			await viewer.requestFullscreen();
		} catch {
			return setExpanded(true);
		}
		await lockLandscape();
	};

	button.addEventListener("click", () => {
		if (document.fullscreenElement) void document.exitFullscreen();
		else if (viewer.hasAttribute("data-expanded")) setExpanded(false);
		else void open();
	});

	// Esc や OS の操作でも終わるので、押したときではなく切り替わったときに直す
	viewer.addEventListener("fullscreenchange", () => {
		setExpanded(document.fullscreenElement === viewer);
	});

	// 重ねて広げているときは、ブラウザが Esc で閉じてくれない
	document.addEventListener("keydown", (event) => {
		if (event.key !== "Escape" || document.fullscreenElement) return;
		if (viewer.hasAttribute("data-expanded")) setExpanded(false);
	});
}

/** スマホを横向きにする。PC など、向きを固定できない環境では何もしない。 */
async function lockLandscape(): Promise<void> {
	const orientation = screen.orientation as ScreenOrientation & {
		lock?: (orientation: "landscape") => Promise<void>;
	};
	try {
		await orientation.lock?.("landscape");
	} catch {
		// 対応していないだけなので、向きはそのままにする
	}
}
