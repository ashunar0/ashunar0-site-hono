/*
 * 毎朝、サイトのデプロイ（GitHub Actions）を起動する。
 *
 * 静的サイトなので、ビルドし直さないと、公開日を迎えた記事と人気順が変わらない。
 * GitHub Actions の schedule は遅れたり飛ばされたりするので、時計だけを Cloudflare に置く。
 */

const DEPLOY_WORKFLOW =
	"https://api.github.com/repos/ashunar0/ashunar0-site-hono/actions/workflows/deploy.yml";

type Env = {
	/** ashunar0-site-hono の Actions を起動できるトークン。 */
	GITHUB_TOKEN: string;
};

export default {
	async scheduled(_controller: unknown, env: Env): Promise<void> {
		const response = await fetch(`${DEPLOY_WORKFLOW}/dispatches`, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${env.GITHUB_TOKEN}`,
				Accept: "application/vnd.github+json",
				"X-GitHub-Api-Version": "2022-11-28",
				// 無いと GitHub に断られる
				"User-Agent": "scheduled-deploy",
			},
			body: JSON.stringify({ ref: "main" }),
		});
		// 投げないと、トークンが切れても成功として記録される
		if (!response.ok) {
			throw new Error(`デプロイを起動できなかった: ${response.status} ${await response.text()}`);
		}
	},
};
