# 行ったお店の記録アプリ（restaurant）のページ遷移図

### ページ遷移図
```mermaid
stateDiagram-v2
state "/restaurant<br>一覧" as list
state "/restaurant/:number<br>詳細表示" as detail
state "/restaurant/edit/:number<br>編集" as edit
state "post /restaurant/update/:number<br>更新処理" as update
state "/restaurant/create<br>新規登録" as create
state "/public/restaurant_new.html<br>新規登録フォーム" as newform
state "post /restaurant<br>新規登録処理" as insert
state "/restaurant/delete/:number<br>削除処理" as delete

[*] --> list
list --> detail:店名を選択
detail --> list:一覧に戻る
detail --> edit:編集
edit --> update:登録(1)
update --> list:リダイレクト
edit --> detail:詳細に戻る
list --> create:追加
create --> newform:リダイレクト
newform --> insert:登録(2)
insert --> list:一覧を表示
detail --> delete:削除（確認ダイアログでOK）
delete --> list:リダイレクト
```

### (1)(2)のパラメータ（POST）

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
name | text | 店名 | (1)現在の値 / (2)入力値
genre | text | ジャンル | (1)現在の値 / (2)入力値（空でも可）
place | text | 場所 | (1)現在の値 / (2)入力値（空でも可）
food | text | 食べたもの | (1)現在の値 / (2)入力値（空でも可）
rating | number | 評価 | 1〜5
memo | text | メモ | (1)現在の値 / (2)入力値（空でも可）
