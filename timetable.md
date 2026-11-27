# 履修科目管理アプリ（timetable）のページ遷移図

### ページ遷移図
```mermaid
stateDiagram-v2
state "/timetable<br>一覧" as list
state "/timetable/:number<br>詳細表示" as detail
state "/timetable/edit/:number<br>編集" as edit
state "post /timetable/update/:number<br>更新処理" as update
state "/timetable/create<br>新規登録" as create
state "/public/timetable_new.html<br>新規登録フォーム" as newform
state "post /timetable<br>新規登録処理" as insert
state "/timetable/delete/:number<br>削除処理" as delete

[*] --> list
list --> detail:科目名を選択
detail --> list:一覧に戻る
detail --> edit:編集する
edit --> update:更新(1)
update --> list:リダイレクト
edit --> detail:詳細に戻る
list --> create:追加
create --> newform:リダイレクト
newform --> insert:登録(2)
insert --> list:一覧を表示
detail --> delete:削除する（確認ダイアログでOK）
delete --> list:リダイレクト
```

### (1)(2)のパラメータ（POST）

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
name | text | 科目名 | (1)現在の値 / (2)入力値
teacher | text | 担当教員 | (1)現在の値 / (2)入力値
day | select | 曜日 | 月/火/水/木/金
period | number | 開始時限 | 1〜10
period_end | number | 終了時限 | 1〜10
credit | number | 単位数 | 0以上
room | text | 教室 | (1)現在の値 / (2)入力値
