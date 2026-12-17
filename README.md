# 廣川真男先生の最終講義

最終講義の開催情報を掲載する GitHub Pages サイトです。

Homepage of the final lecture of Prof. Masao Hirokawa.

- 公開先は <https://final-lecture-mh.github.io/> です。
- リポジトリは `git@github.com:final-lecture-mh/final-lecture-mh.github.io.git` です。

## 内容の更新とプレビュー

開催日時、会場、演題、参加方法が確認できたら、`index.html` の「開催概要」を更新します。配色やレイアウトは `style.css` にあります。

書体には [Google Fonts の Noto Serif JP](https://fonts.google.com/specimen/Noto+Serif+JP) を使用しています。Web フォントとライセンスは `assets` にあります。

ヘッダーのメニューと最終講義・ポスターセッションの当日プログラムは、`index.html` と `program.html` の両方で更新します。

ポスター発表一覧は [posters.json](posters.json) の `posters` に、掲載順で記入します。発表ごとに `title`（タイトル）、`affiliation`（所属）、`authors`（著者名の配列）を指定します。正式な発表に差し替える際は `sample` を `false` にすると、見本の案内文が消えます。発表一覧を準備中と表示するには `posters` を空の配列 `[]` にします。

このフォルダで次を実行し、ブラウザーで <http://localhost:8000/> を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## GitHub Pages への公開

GitHub でリポジトリの **Settings → Pages** を開き、**Source** を **Deploy from a branch** に設定します。ブランチに **main**、フォルダに **/(root)** を指定して保存します。

更新を `main` に push すると、公開の進行状況をリポジトリの **Actions** で確認できます。[GitHub Pages の公開元の設定](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
