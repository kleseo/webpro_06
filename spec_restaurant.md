# 行ったお店の記録アプリ 開発者向け仕様書

## 1. 概要

行ったお店について，ジャンル・場所・食べたもの・評価・メモを記録する．
本仕様書は，このシステムのプログラムを改良・保守する開発者向けにまとめたものである．

項目 | 内容
-|-
サーバのプログラム | app5.js，先頭に "use strict"; を付けている
使用している技術 | Node.js，Express，テンプレートエンジンの EJS
ポート番号 | 8080
データの記録先 | app5.js 内の配列 restaurant

データはデータベースではなく変数に記録しているため，サーバを停止すると追加・編集・削除した内容は消え，初期状態に戻る．

### ファイル構成

ファイル | 役割
-|-
app5.js | データと処理を書いたサーバのプログラム
views/restaurant.ejs | 一覧表示のテンプレート
views/restaurant_detail.ejs | 詳細表示のテンプレート
views/restaurant_edit.ejs | 編集画面のテンプレート
public/restaurant_new.html | 新規登録のフォーム

## 2. データ構造

データは，オブジェクトの配列として変数 restaurant に記録する．1つのオブジェクトが1件のお店の記録を表す．

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 識別番号 | 1
name | 文字列 | 店名 | 壱角屋
genre | 文字列 | ジャンル | ラーメン
place | 文字列 | 場所 | 津田沼
food | 文字列 | 食べたもの | 醤油ラーメン
rating | 数値 | 1〜5の評価 | 4
memo | 文字列 | メモ | 次は味噌を頼む

フォームから送られた値はすべて文字列である．追加・更新の処理では数値への変換をしていないため，追加・更新したデータの数値の項目は文字列として記録される．表示には影響しないが，数値として計算する機能を追加する場合は Number() などで変換する必要がある．

## 3. HTTPメソッドとリソース名一覧

機能 | 表示・フォーム | 実際の処理 | 処理後に表示する内容
-|-|-|-
一覧 | GET /restaurant | - | -
新規登録 | GET /restaurant/create | POST /restaurant | res.render で一覧を表示
詳細表示 | GET /restaurant/:number | - | -
編集・更新 | GET /restaurant/edit/:number | POST /restaurant/update/:number | /restaurant にリダイレクトして一覧を表示
削除 | 詳細表示の削除リンク | GET /restaurant/delete/:number | /restaurant にリダイレクトして一覧を表示

リソース名とページ遷移は，ほかの2つのシステムと統一している．

:number と id の違いは次のとおりである．

- :number は，0から始まる配列 restaurant の添字である．一覧表示で上から何番目かを表す
- id は，データに付けた1から始まる識別番号である
- テンプレートに渡す id という名前の変数は，:number の値，つまり配列の添字である．データの id は data.id で参照する
- 削除すると，それより後ろのデータの :number は1つずつ小さくなる

## 4. ページ遷移

```mermaid
stateDiagram-v2
state "GET /restaurant<br>一覧" as list
state "GET /restaurant/:number<br>詳細表示" as detail
state "GET /restaurant/edit/:number<br>編集" as edit
state "POST /restaurant/update/:number<br>更新処理" as update
state "GET /restaurant/create<br>新規登録" as create
state "/public/restaurant_new.html<br>新規登録フォーム" as newform
state "POST /restaurant<br>新規登録処理" as insert
state "GET /restaurant/delete/:number<br>削除処理" as delete

[*] --> list
list --> detail:店名をクリック
detail --> list:一覧に戻る
detail --> edit:編集
edit --> update:登録
update --> list:リダイレクト
edit --> detail:詳細に戻る
list --> create:追加
create --> newform:リダイレクト
newform --> insert:登録
insert --> list:一覧を表示
detail --> delete:削除，確認ダイアログでOK
delete --> list:リダイレクト
```

### ページ間の移動方法

移動元 | 操作 | 移動先
-|-|-
一覧 | 店名のリンクをクリック | 詳細表示
一覧 | 「追加」リンクをクリック | 新規登録フォーム
詳細表示 | 「編集」リンクをクリック | 編集画面
詳細表示 | 「削除」リンクをクリックし，確認ダイアログで「OK」を押す | 削除処理の後，一覧
詳細表示 | 「一覧に戻る」リンクをクリック | 一覧
編集画面 | 「登録」ボタンを押す | 更新処理の後，一覧
編集画面 | 「詳細に戻る」リンクをクリック | 詳細表示
編集画面 | 「一覧に戻る」リンクをクリック | 一覧
新規登録フォーム | 「登録」ボタンを押す | 登録処理の後，一覧
新規登録フォーム | 「一覧に戻る」リンクをクリック | 一覧

### 削除を詳細表示から行う理由

一覧から直接削除すると，どのデータを消すのかを確認しないまま押してしまう恐れがある．
そのため，内容を確認できる詳細表示ページに削除リンクを置き，さらに確認ダイアログを表示する．

## 5. リソース名ごとの機能の詳細

### 一覧：GET /restaurant

- 配列 restaurant を restaurant.ejs に渡し，表として表示する
- 表示する項目は，ID，店名，ジャンル，場所，★の数で表した評価 である
- 店名は，詳細表示 /restaurant/:number へのリンクにする
- 表の下に，新規登録 /restaurant/create へのリンクを置く

### 新規登録：GET /restaurant/create

- 新規登録フォーム /public/restaurant_new.html にリダイレクトする
- app5.js では，/restaurant/:number より前に書く必要がある．後に書くと，create が :number として扱われてしまう

### 新規登録処理：POST /restaurant

- パラメータはリクエストボディから req.body で受け取る．パラメータは「6. パラメータ」を参照すること
- id は配列 restaurant の長さ + 1 として自動で付ける．フォームでは入力しない
- 配列の最後にデータを追加し，一覧を res.render で表示する

### 詳細表示：GET /restaurant/:number

- 配列 restaurant の :number 番目のデータを restaurant_detail.ejs に渡し，全項目を表示する
- 「編集」「削除」「一覧に戻る」のリンクを置く
- 削除リンクには，「このお店の記録を削除しますか？」という確認ダイアログを表示する処理を付ける

### 編集：GET /restaurant/edit/:number

- 配列 restaurant の :number 番目のデータを restaurant_edit.ejs に渡し，フォームに今の値を入れて表示する
- フォームは POST で /restaurant/update/:number に送る

### 更新処理：POST /restaurant/update/:number

- パラメータはリクエストボディから req.body で受け取る．パラメータは「6. パラメータ」を参照すること
- 配列 restaurant の :number 番目のデータの各項目を書き換える．id は変更しない
- /restaurant にリダイレクトする

### 削除処理：GET /restaurant/delete/:number

- 配列 restaurant の :number 番目のデータを splice で削除する
- /restaurant にリダイレクトする

## 6. パラメータ

新規登録の POST /restaurant と，更新の POST /restaurant/update/:number で送るパラメータは同じである．
更新のときは，フォームに今の値が入った状態で表示される．

パラメータ名 | 入力欄の種類 | 内容 | 条件
-|-|-|-
name | text | 店名 | 必須
genre | text | ジャンル | 空でも可
place | text | 場所 | 空でも可
food | text | 食べたもの | 空でも可
rating | number | 評価 | 必須，1〜5
memo | text | メモ | 空でも可

## 7. 授業で説明していない技術

技術 | 概要 | 採用理由
-|-|-
確認ダイアログ confirm() | ブラウザに「OK」「キャンセル」を選ぶ小さな画面を表示する JavaScript の機能．リンクに onclick="return confirm('...')" と書くと，「キャンセル」を押したときにリンク先へ移動しない | 削除は元に戻せないため，誤って削除するのを防ぐ
文字列の repeat() | 文字列を指定した回数だけ繰り返す JavaScript の機能．'★'.repeat(4) は ★★★★ になる | 評価を数字ではなく★の数で表示し，一覧で見比べやすくする

## 8. 分かっている問題点

- ID の重複：id を配列の長さ + 1 で付けているため，削除した後に追加すると id が重複する
- 二重登録：新規登録の後は res.render で一覧を表示するため，その画面で再読み込みしてフォームを再送信すると，同じデータがもう1件登録される
- 存在しない番号：存在しない :number，例えば /restaurant/99 を開くと，ステータスコード500のエラー画面になる．番号のチェックをしていない
- 番号のずれ：2つのタブで開き，片方で削除すると，もう片方の :number がずれ，別のデータを編集・削除してしまう恐れがある
- データの保存：データは変数に記録しているため，サーバを停止すると追加・編集・削除した内容は消える
