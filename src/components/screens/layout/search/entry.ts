/** 検索の対象 1 件。/search.json はこの配列を返す。 */
export type SearchEntry = {
	kind: "post" | "talk";
	url: string;
	title: string;
	description: string;
	/** 画面には出さないが、検索には当てる語（タグやイベント名）。 */
	keywords: string[];
	/** 本文の文章。当たったときは前後を抜粋して出す。 */
	body: string;
};
