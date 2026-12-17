# 廣川真男先生の最終講義

最終講義の開催情報を掲載する GitHub Pages サイトです。

Homepage of the final lecture of Prof. Masao Hirokawa.

- 公開先は <https://final-lecture-mh.github.io/> です。
- リポジトリは `git@github.com:final-lecture-mh/final-lecture-mh.github.io.git` です。

## 内容の更新とプレビュー

開催日時、会場、演題、参加方法が確認できたら、`index.html` の「開催概要」を更新します。配色やレイアウトは `style.css` にあります。

ポスター発表は `program.html` の「ポスター発表一覧」で編集します。ページ内のコメントにある例を使い、発表ごとにタイトル・所属・著者を記入してください。最初の発表を掲載する際に「発表一覧は準備中です。」の段落を削除します。

このフォルダで次を実行し、ブラウザーで <http://localhost:8000/> を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## GitHub Pages への公開

GitHub でリポジトリの **Settings → Pages** を開き、**Source** を **Deploy from a branch** に設定します。ブランチに **main**、フォルダに **/(root)** を指定して保存します。

更新を `main` に push すると、公開の進行状況をリポジトリの **Actions** で確認できます。[GitHub Pages の公開元の設定](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
