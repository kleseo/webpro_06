# Webアプリケーション開発者向け仕様書

一覧表示をベースとした3つのWebアプリケーションの仕様書の目次である．開発者向けの仕様書は，システムごとに分けている．

ソースコードは GitHub の次のリポジトリに置いている．

https://github.com/kleseo/webpro_06

システム | リソース名 | 開発者向け仕様書
-|-|-
履修科目管理アプリ | /timetable | [spec_dev_timetable.md](spec_dev_timetable.md)
ONE OK ROCKの曲管理アプリ | /oneokrock | [spec_dev_oneokrock.md](spec_dev_oneokrock.md)
行ったお店の記録アプリ | /restaurant | [spec_dev_restaurant.md](spec_dev_restaurant.md)

管理者向けと利用者向けの仕様書は，次のファイルにまとめている．

対象 | 内容 | 仕様書
-|-|-
管理者 | 3つのシステムのインストール，起動，終了の方法 | [spec_admin.md](spec_admin.md)
利用者 | 代表として，履修科目管理アプリの使い方 | [spec_user.md](spec_user.md)

## 3つのシステムで共通していること

- サーバのプログラムは app5.js で，先頭に "use strict"; を付けている
- Node.js と Express を使用し，テンプレートエンジンには EJS を使用する
- ポート番号は 8080 である
- データはデータベースではなく，app5.js 内の配列の変数に記録する
- リソース名とページ遷移を統一している．以下の表の 〇〇 にはリソース名が入る

機能 | 表示・フォーム | 実際の処理 | 処理後に表示する内容
-|-|-|-
一覧 | GET /〇〇 | - | -
新規登録 | GET /〇〇/create | POST /〇〇 | res.render で一覧を表示
詳細表示 | GET /〇〇/:number | - | -
編集・更新 | GET /〇〇/edit/:number | POST /〇〇/update/:number | /〇〇 にリダイレクトして一覧を表示
削除 | 詳細表示の削除リンク | GET /〇〇/delete/:number | /〇〇 にリダイレクトして一覧を表示
