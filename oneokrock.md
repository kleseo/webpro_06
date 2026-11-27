# ONE OK ROCKの曲管理アプリ（oneokrock）のページ遷移図

### ページ遷移図
```mermaid
stateDiagram-v2
state "/oneokrock<br>一覧" as list
state "/oneokrock/:number<br>詳細表示" as detail
state "/oneokrock/edit/:number<br>編集" as edit
state "post /oneokrock/update/:number<br>更新処理" as update
state "/oneokrock/create<br>新規登録" as create
state "/public/oneokrock_new.html<br>新規登録フォーム" as newform
state "post /oneokrock<br>新規登録処理" as insert
state "/oneokrock/delete/:number<br>削除処理" as delete

[*] --> list
list --> detail:曲名を選択
detail --> list:曲一覧に戻る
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
title | text | 曲名 | (1)現在の値 / (2)入力値
album | text | アルバム | (1)現在の値 / (2)入力値（空でも可）
year | number | 発売年 | 2005〜2100
memo | text | メモ | (1)現在の値 / (2)入力値（空でも可）
