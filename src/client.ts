// ブラウザで動くスクリプトの入口。どのページでも読み、対象の要素が無ければ何もしない。
import { mountThemeToggle } from "./shared/layouts/theme-toggle.client";

mountThemeToggle();
