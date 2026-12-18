# 廣川真男教授の最終講義

最終講義の開催情報を掲載する GitHub Pages サイトです。

Homepage of the final lecture of Prof. Masao Hirokawa.

- 公開先は <https://final-lecture-mh.github.io/> です。
- リポジトリは `git@github.com:final-lecture-mh/final-lecture-mh.github.io.git` です。

## 内容の更新とプレビュー

開催日時、会場、演題、参加方法が確認できたら、`index.html` の「開催概要」を更新します。配色やレイアウトは `style.css` にあります。

書体には [Google Fonts の Noto Serif JP](https://fonts.google.com/specimen/Noto+Serif+JP) を使用しています。Web フォントとライセンスは `assets` にあります。

ヘッダーのメニューと最終講義・ポスターセッションの当日プログラムは、`index.html` と `program.html` の両方で更新します。日時や会場が変わる場合は `final-lecture.ics` と `index.html` のイベント構造化データも確認します。

参加登録の受付開始時刻は `registration.js` で日本時間を指定します。開始時刻を変更する場合は、`index.html` の「お申込み」にある準備中の文面も更新します。

ポスター発表一覧は [posters.json](posters.json) の `posters` に、掲載順で記入します。`posters` が空の配列 `[]` のときは「発表一覧は準備中です」と表示します。正式な発表を追加するときの記入例は次のとおりです。

```json
{
  "sample": false,
  "posters": [
    {
      "title": "発表タイトル",
      "affiliation": "所属機関・研究室名",
      "authors": ["著者名1", "著者名2"]
    }
  ]
}
```

このフォルダで次を実行し、ブラウザーで <http://localhost:8000/> を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

本文や発表一覧の更新後、フォントを軽量化するには `fontTools` と `Brotli` が入った環境で `python3 tools/subset-font.py` を実行します。サブセットに含まれない漢字などには予備の Web フォントを使います。

## GitHub Pages への公開

GitHub でリポジトリの **Settings → Pages** を開き、**Source** を **Deploy from a branch** に設定します。ブランチに **main**、フォルダに **/(root)** を指定して保存します。

更新を `main` に push すると、公開の進行状況をリポジトリの **Actions** で確認できます。[GitHub Pages の公開元の設定](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### 公開後の確認

- [ ] LINE・X・Slack でトップページと詳細プログラムを共有し、カード画像・タイトル・説明を確認する。
- [ ] 外部ネットワークやシークレットウィンドウから申込フォームを開き、外部参加者がサインインなしで回答できることを確認する。
- [ ] 椎木講堂、平面図 PDF、懇親会場、関連情報など、すべての外部リンクを開く。
- [ ] 存在しない URL で案内ページが表示されることと、カレンダーファイルが取得できることを確認する。
