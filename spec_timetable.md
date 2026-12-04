# 履修科目管理アプリ 開発者向け仕様書

## 1. 概要

後期に履修している科目について，曜日・時限・担当教員・教室などを管理する．
本仕様書は，このシステムのプログラムを改良・保守する開発者向けにまとめたものである．

項目 | 内容
-|-
サーバのプログラム | app5.js（先頭に "use strict"; を付けている）
使用している技術 | Node.js，Express，EJS（テンプレートエンジン）
ポート番号 | 8080
データの記録先 | app5.js 内の変数 timetable（配列）

データはデータベースではなく変数に記録しているため，サーバを停止すると追加・編集・削除した内容は消え，初期状態に戻る．

### ファイル構成

ファイル | 役割
-|-
app5.js | サーバのプログラム（データと処理）
views/timetable.ejs | 一覧表示のテンプレート
views/timetable_detail.ejs | 詳細表示のテンプレート
views/timetable_edit.ejs | 編集画面のテンプレート
public/timetable_new.html | 新規登録のフォーム

## 2. データ構造

データは，オブジェクトの配列として変数 timetable に記録する．1つのオブジェクトが1件の科目を表す．

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 識別番号 | 1
name | 文字列 | 科目名 | キャリアデザイン1
teacher | 文字列 | 担当教員 | 柳瀬昌孝
day | 文字列 | 曜日（月〜金） | 月
period | 数値 | 開始時限 | 1
period_end | 数値 | 終了時限 | 2
credit | 数値 | 単位数 | 1
room | 文字列 | 教室 | 12号館3階教室兼実習室1（新習志野）

フォームから送られた値はすべて文字列である．追加・更新の処理では数値への変換をしていないため，追加・更新したデータの数値の項目は文字列として記録される．表示には影響しないが，数値として計算する機能を追加する場合は Number() などで変換する必要がある．

## 3. HTTPメソッドとリソース名一覧

機能 | 表示・フォーム | 実際の処理 | 処理後に表示する内容
-|-|-|-
一覧 | GET /timetable | - | -
新規登録 | GET /timetable/create | POST /timetable | 一覧（res.render で表示）
詳細表示 | GET /timetable/:number | - | -
編集・更新 | GET /timetable/edit/:number | POST /timetable/update/:number | 一覧（/timetable にリダイレクト）
削除 | 詳細表示の削除リンク | GET /timetable/delete/:number | 一覧（/timetable にリダイレクト）

リソース名とページ遷移は，ほかの2つのシステムと統一している．

:number と id の違いは次のとおりである．

- :number は，配列 timetable の添字（0から始まる）である．一覧表示で上から何番目かを表す
- id は，データに付けた識別番号（1から始まる）である
- テンプレートに渡す id という名前の変数は，:number の値（配列の添字）である．データの id は data.id で参照する
- 削除すると，それより後ろのデータの :number は1つずつ小さくなる

## 4. ページ遷移

```mermaid
stateDiagram-v2
state "GET /timetable<br>一覧" as list
state "GET /timetable/:number<br>詳細表示" as detail
state "GET /timetable/edit/:number<br>編集" as edit
state "POST /timetable/update/:number<br>更新処理" as update
state "GET /timetable/create<br>新規登録" as create
state "/public/timetable_new.html<br>新規登録フォーム" as newform
state "POST /timetable<br>新規登録処理" as insert
state "GET /timetable/delete/:number<br>削除処理" as delete

[*] --> list
list --> detail:科目名をクリック
detail --> list:一覧に戻る
detail --> edit:編集する
edit --> update:更新
update --> list:リダイレクト
edit --> detail:詳細に戻る
list --> create:追加
create --> newform:リダイレクト
newform --> insert:登録
insert --> list:一覧を表示
detail --> delete:削除する（確認ダイアログでOK）
delete --> list:リダイレクト
```

### ページ間の移動方法

移動元 | 操作 | 移動先
-|-|-
一覧 | 科目名のリンクをクリック | 詳細表示
一覧 | 「追加」リンクをクリック | 新規登録フォーム
詳細表示 | 「編集する」リンクをクリック | 編集画面
詳細表示 | 「削除する」リンクをクリックし，確認ダイアログで「OK」を押す | 削除処理の後，一覧
詳細表示 | 「一覧に戻る」リンクをクリック | 一覧
編集画面 | 「更新」ボタンを押す | 更新処理の後，一覧
編集画面 | 「詳細に戻る」リンクをクリック | 詳細表示
編集画面 | 「一覧に戻る」リンクをクリック | 一覧
新規登録フォーム | 「登録」ボタンを押す | 登録処理の後，一覧
新規登録フォーム | 「一覧に戻る」リンクをクリック | 一覧

### 削除を詳細表示から行う理由

一覧から直接削除すると，どのデータを消すのかを確認しないまま押してしまう恐れがある．
そのため，内容を確認できる詳細表示ページに削除リンクを置き，さらに確認ダイアログを表示する．

## 5. リソース名ごとの機能の詳細

### GET /timetable（一覧）

- 配列 timetable を timetable.ejs に渡し，表として表示する
- 表示する項目は，曜日，時限（開始〜終了），科目名 である
- 科目名は，詳細表示（/timetable/:number）へのリンクにする
- 表の下に，新規登録（/timetable/create）へのリンクを置く

### GET /timetable/create（新規登録）

- 新規登録フォーム /public/timetable_new.html にリダイレクトする
- app5.js では，/timetable/:number より前に書く必要がある．後に書くと，create が :number として扱われてしまう

### POST /timetable（新規登録処理）

- パラメータはリクエストボディ（req.body）で受け取る．パラメータは「6. パラメータ」を参照すること
- id は自動で付ける（配列 timetable の長さ + 1）．フォームでは入力しない
- 配列の最後にデータを追加し，一覧を res.render で表示する

### GET /timetable/:number（詳細表示）

- 配列 timetable の :number 番目のデータを timetable_detail.ejs に渡し，全項目を表示する
- 「編集する」「削除する」「一覧に戻る」のリンクを置く
- 削除リンクには，確認ダイアログ（「この科目を削除しますか？」）を表示する処理を付ける

### GET /timetable/edit/:number（編集）

- 配列 timetable の :number 番目のデータを timetable_edit.ejs に渡し，フォームに今の値を入れて表示する
- 曜日は選択式（select）で，今の曜日を選んだ状態で表示する．
- フォームは POST で /timetable/update/:number に送る

### POST /timetable/update/:number（更新処理）

- パラメータはリクエストボディ（req.body）で受け取る．パラメータは「6. パラメータ」を参照すること
- 配列 timetable の :number 番目のデータの各項目を書き換える．id は変更しない
- /timetable にリダイレクトする

### GET /timetable/delete/:number（削除処理）

- 配列 timetable の :number 番目のデータを splice で削除する
- /timetable にリダイレクトする

## 6. パラメータ

新規登録（POST /timetable）と更新（POST /timetable/update/:number）で送るパラメータは同じである．
更新のときは，フォームに今の値が入った状態で表示される．

パラメータ名 | 入力欄の種類 | 内容 | 条件
-|-|-|-
name | text | 科目名 | 必須
teacher | text | 担当教員 | 空でも可
day | select | 曜日 | 月/火/水/木/金から選択
period | number | 開始時限 | 必須，1〜10
period_end | number | 終了時限 | 必須，1〜10
credit | number | 単位数 | 必須，0以上
room | text | 教室 | 空でも可

## 7. 授業で説明していない技術

技術 | 概要 | 採用理由
-|-|-
確認ダイアログ（confirm()） | ブラウザに「OK」「キャンセル」を選ぶ小さな画面を表示する JavaScript の機能．リンクに onclick="return confirm('...')" と書くと，「キャンセル」を押したときにリンク先へ移動しない | 削除は元に戻せないため，誤って削除するのを防ぐ
select タグ | 決まった選択肢から1つを選ぶ入力欄 | 曜日は「月〜金」に決まっているため，入力ミスを防ぐ

## 8. 分かっている問題点

- ID の重複：id を配列の長さ + 1 で付けているため，削除した後に追加すると id が重複する
- 二重登録：新規登録の後は res.render で一覧を表示するため，その画面で再読み込みしてフォームを再送信すると，同じデータがもう1件登録される
- 存在しない番号：存在しない :number（例：/timetable/99）を開くと，エラー画面（500）になる．番号のチェックをしていない
- 番号のずれ：2つのタブで開き，片方で削除すると，もう片方の :number がずれ，別のデータを編集・削除してしまう恐れがある
- データの保存：データは変数に記録しているため，サーバを停止すると追加・編集・削除した内容は消える
