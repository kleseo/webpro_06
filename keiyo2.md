# 京葉線データベースアプリ（keiyo2）のページ遷移図

### ページ遷移図
```mermaid
stateDiagram-v2
state "/keiyo2<br>一覧" as list
state "/keiyo2/:number<br>詳細表示" as detail
state "/keiyo2/edit/:number<br>編集" as edit
state "post /keiyo2/update/:number<br>更新処理" as update
state "/keiyo2/create<br>新規登録" as create
state "/public/keiyo2_new.html<br>新規登録フォーム" as newform
state "post /keiyo2<br>新規登録処理" as insert
state "/keiyo2/delete/:number<br>削除処理" as delete

[*] --> list
list --> detail:駅名を選択
detail --> list:駅一覧に戻る
detail --> edit:編集
edit --> update:登録(1)
update --> list:リダイレクト
edit --> detail:詳細に戻る
list --> create:追加
create --> newform:リダイレクト
newform --> insert:登録(2)
insert --> list:一覧を表示
detail --> delete:削除
delete --> list:リダイレクト
```

### (1)のパラメータ（POST）

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
code | text | 駅コード | 現在の駅コード
name | text | 駅名 | 現在の駅名
change | text | 乗り換え線 | 現在の乗り換え線
passengers | number | 乗降客数 | 現在の乗降客数
distance | number | 東京駅からの距離(km) | 現在の距離

### (2)のパラメータ（POST）

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
code | text | 駅コード | 入力値
name | text | 駅名 | 入力値
change | text | 乗り換え線 | 入力値（空でも可）
passengers | number | 乗降客数 | 入力値
distance | number | 東京駅からの距離(km) | 入力値

### 削除の位置について
削除は詳細表示ページから実行する．
一覧から直接削除すると，どのデータを消すのかを確認しないまま押してしまう恐れがあるため，
内容を確認できる詳細表示ページに削除リンクを置き，さらに確認ダイアログを表示する．
