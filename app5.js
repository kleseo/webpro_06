"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});


app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken2', display );
});

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = {id: id, code: code, name: name };
  station.push( newdata );
  res.render('db1', { data: station});
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

// 一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});


// 時間割・履修科目のデータ
let timetable = [
  { id:1, name:"キャリアデザイン1", teacher:"柳瀬昌孝", day:"月", period:1, period_end:2, credit:1, room:"12号館3階教室兼実習室1（新習志野）" },
  { id:2, name:"言語と文化2 ドイツ語", teacher:"岡田安樹浩", day:"月", period:3, period_end:4, credit:2, room:"7202講義室（新習志野）" },
  { id:3, name:"英語理解2 aクラス", teacher:"坂井竜太郎", day:"月", period:6, period_end:7, credit:1, room:"5204講義室（新習志野）" },
  { id:4, name:"データ通信", teacher:"水本旭洋", day:"火", period:1, period_end:2, credit:2, room:"3212演習室（新習志野）" },
  { id:5, name:"データサイエンス", teacher:"三木大輔", day:"火", period:6, period_end:7, credit:2, room:"3212演習室（新習志野）" },
  { id:6, name:"アジャイルワーク1", teacher:"三木大輔", day:"水", period:5, period_end:8, credit:2, room:"722演習室（津田沼）" },
  { id:7, name:"微分積分", teacher:"東條晃次", day:"木", period:2, period_end:3, credit:2, room:"8108講義室（新習志野）" },
  { id:8, name:"英語表現2 aクラス", teacher:"森創摩", day:"木", period:5, period_end:6, credit:1, room:"5303講義室（新習志野）" },
  { id:9, name:"環境科学概論", teacher:"星永宏", day:"木", period:7, period_end:8, credit:2, room:"5208講義室（新習志野）" },
  { id:10, name:"Webプログラミング", teacher:"須田宇宙", day:"金", period:3, period_end:4, credit:2, room:"7104演習室（新習志野）" },
  { id:11, name:"アイディアソン 補習_1年生", teacher:"須田宇宙", day:"金", period:6, period_end:7, credit:2, room:"3212演習室（新習志野）" },
];

// 一覧
app.get("/timetable", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('timetable', { data: timetable });
});

// Create
app.get("/timetable/create", (req, res) => {
  res.redirect('/public/timetable_new.html');
});

// Read
app.get("/timetable/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = timetable[ number ];
  res.render('timetable_detail', {id: number, data: detail} );
});

// Delete
app.get("/timetable/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  timetable.splice( req.params.number, 1 );
  res.redirect('/timetable' );
});

// Create
app.post("/timetable", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = timetable.length + 1;
  const name = req.body.name;
  const teacher = req.body.teacher;
  const day = req.body.day;
  const period = req.body.period;
  const period_end = req.body.period_end;
  const credit = req.body.credit;
  const room = req.body.room;
  timetable.push( { id: id, name: name, teacher: teacher, day: day, period: period, period_end: period_end, credit: credit, room: room } );
  console.log( timetable );
  res.render('timetable', {data: timetable} );
});

// Edit
app.get("/timetable/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = timetable[ number ];
  res.render('timetable_edit', {id: number, data: detail} );
});

// Update
app.post("/timetable/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  timetable[req.params.number].name = req.body.name;
  timetable[req.params.number].teacher = req.body.teacher;
  timetable[req.params.number].day = req.body.day;
  timetable[req.params.number].period = req.body.period;
  timetable[req.params.number].period_end = req.body.period_end;
  timetable[req.params.number].credit = req.body.credit;
  timetable[req.params.number].room = req.body.room;
  console.log( timetable );
  res.redirect('/timetable' );
});


// ONE OK ROCKの曲のデータ（本来ならDBに保存する）
let oneokrock = [
  { id:1, title:"完全感覚Dreamer", album:"Niche Syndrome", year:2010, memo:"" },
  { id:2, title:"Wherever you are", album:"Niche Syndrome", year:2010, memo:"" },
  { id:3, title:"アンサイズニア", album:"残響リファレンス", year:2011, memo:"" },
  { id:4, title:"The Beginning", album:"人生×僕=", year:2013, memo:"" },
  { id:5, title:"Mighty Long Fall", album:"35xxxv", year:2015, memo:"" },
  { id:6, title:"We are", album:"Ambitions", year:2017, memo:"" },
  { id:7, title:"Wasted Nights", album:"Eye of the Storm", year:2019, memo:"" },
  { id:8, title:"Renegades", album:"Luxury Disease", year:2022, memo:"" },
];

// 一覧
app.get("/oneokrock", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('oneokrock', {data: oneokrock} );
});

// Create
app.get("/oneokrock/create", (req, res) => {
  res.redirect('/public/oneokrock_new.html');
});

// Read
app.get("/oneokrock/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = oneokrock[ number ];
  res.render('oneokrock_detail', {id: number, data: detail} );
});

// Delete
app.get("/oneokrock/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  oneokrock.splice( req.params.number, 1 );
  res.redirect('/oneokrock' );
});

// Create
app.post("/oneokrock", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = oneokrock.length + 1;
  const title = req.body.title;
  const album = req.body.album;
  const year = req.body.year;
  const memo = req.body.memo;
  oneokrock.push( { id: id, title: title, album: album, year: year, memo: memo } );
  console.log( oneokrock );
  res.render('oneokrock', {data: oneokrock} );
});

// Edit
app.get("/oneokrock/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = oneokrock[ number ];
  res.render('oneokrock_edit', {id: number, data: detail} );
});

// Update
app.post("/oneokrock/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  oneokrock[req.params.number].title = req.body.title;
  oneokrock[req.params.number].album = req.body.album;
  oneokrock[req.params.number].year = req.body.year;
  oneokrock[req.params.number].memo = req.body.memo;
  console.log( oneokrock );
  res.redirect('/oneokrock' );
});


// 行ったお店（食べたもの）の記録のデータ（本来ならDBに保存する）
let restaurant = [
  { id:1, name:"壱角家", genre:"ラーメン", place:"津田沼", food:"豚骨醤油ラーメン", rating:4, memo:"油そばもうまいらしい" },
  { id:2, name:"しゃぶ葉", genre:"しゃぶしゃぶ", place:"津田沼", food:"豚しゃぶ", rating:3, memo:"次は豚と牛両方のコースを頼む" },
  { id:3, name:"すき家", genre:"牛丼", place:"津田沼", food:"高菜明太牛丼", rating:4, memo:"温玉つけた" },
  { id:4, name:"つるとんたん", genre:"うどん", place:"千代田区丸の内", food:"もつ鍋のおうどん", rating:4, memo:"まじうまい" },
  { id:5, name:"湘南パンケーキ", genre:"カフェ", place:"津田沼", food:"アップルコンポート&キャラメルソースパンケーキ", rating:4, memo:"次はロイヤルミルクティーパンケーキも食う" },
];

// 一覧
app.get("/restaurant", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('restaurant', {data: restaurant} );
});

// Create
app.get("/restaurant/create", (req, res) => {
  res.redirect('/public/restaurant_new.html');
});

// Read
app.get("/restaurant/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = restaurant[ number ];
  res.render('restaurant_detail', {id: number, data: detail} );
});

// Delete
app.get("/restaurant/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  restaurant.splice( req.params.number, 1 );
  res.redirect('/restaurant' );
});

// Create
app.post("/restaurant", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = restaurant.length + 1;
  const name = req.body.name;
  const genre = req.body.genre;
  const place = req.body.place;
  const food = req.body.food;
  const rating = req.body.rating;
  const memo = req.body.memo;
  restaurant.push( { id: id, name: name, genre: genre, place: place, food: food, rating: rating, memo: memo } );
  console.log( restaurant );
  res.render('restaurant', {data: restaurant} );
});

// Edit
app.get("/restaurant/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = restaurant[ number ];
  res.render('restaurant_edit', {id: number, data: detail} );
});

// Update
app.post("/restaurant/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  restaurant[req.params.number].name = req.body.name;
  restaurant[req.params.number].genre = req.body.genre;
  restaurant[req.params.number].place = req.body.place;
  restaurant[req.params.number].food = req.body.food;
  restaurant[req.params.number].rating = req.body.rating;
  restaurant[req.params.number].memo = req.body.memo;
  console.log( restaurant );
  res.redirect('/restaurant' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
