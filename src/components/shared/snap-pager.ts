export type SnapPager = {
	/** いまのページから delta だけ動かす。端を越える分は無視する。 */
	move: (delta: number) => void;
};

/**
 * 横にスクロールして 1 ページずつ止まる箱（scroll-snap）を、ボタンやキーからも送れるようにする。
 * スワイプはブラウザのスクロールに任せ、ここでは位置から現在のページを読み取るだけにする。
 * ページの幅は箱の幅と同じにしておく。onChange は、はじめに 1 回と、ページが変わるたびに呼ぶ。
 */
export function createSnapPager(
	track: HTMLElement,
	pageCount: number,
	onChange: (index: number) => void,
): SnapPager {
	let current = 0;
	let width = track.clientWidth;

	const show = (index: number) => {
		track.scrollTo({ left: index * width, behavior: "instant" });
		if (index === current) return;
		current = index;
		onChange(index);
	};

	track.addEventListener(
		"scroll",
		() => {
			// 幅が変わった直後の位置は前の幅のものなので、ページを読み違える。下の ResizeObserver に任せる
			if (track.clientWidth !== width) return;
			const index = Math.min(Math.max(Math.round(track.scrollLeft / width), 0), pageCount - 1);
			if (index === current) return;
			current = index;
			onChange(index);
		},
		{ passive: true },
	);

	// 画面の回転や全画面への切り替えで幅が変わっても、同じページに留まる
	new ResizeObserver(() => {
		if (track.clientWidth === width) return;
		width = track.clientWidth;
		show(current);
	}).observe(track);

	onChange(current);

	return {
		move: (delta) => show(Math.min(Math.max(current + delta, 0), pageCount - 1)),
	};
}
