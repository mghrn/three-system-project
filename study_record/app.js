"use strict";

const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const port = 8081;

// 学習記録のデータ
let records = [
  {
    id: 1,
    date: "2026-12-01",
    subject: "数学",
    material: "微分積分の教科書",
    time: 90,
    content: "微分の基本問題",
    memo: "公式を復習した"
  },
  {
    id: 2,
    date: "2026-12-02",
    subject: "英語",
    material: "英単語帳",
    time: 60,
    content: "英単語の暗記",
    memo: "50単語覚えた"
  },
  {
    id: 3,
    date: "2026-12-03",
    subject: "プログラミング",
    material: "授業資料",
    time: 120,
    content: "JavaScriptの復習",
    memo: "配列と関数を勉強した"
  }
];

// IDで学習記録を検索
function findRecord(id) {
  return records.find((record) => record.id === Number(id));
}

// フォームの入力データを取得
function getRecordData(body) {
  return {
    date: body.date,
    subject: body.subject,
    material: body.material,
    time: Number(body.time),
    content: body.content,
    memo: body.memo
  };
}

// トップページ
app.get("/", (req, res) => {
  res.redirect("/study");
});

// 学習記録一覧
app.get("/study", (req, res) => {
  const totalTime = records.reduce((sum, record) => {
    return sum + record.time;
  }, 0);

  res.render("study", {
    records: records,
    totalTime: totalTime
  });
});

// 新規登録画面
app.get("/study/create", (req, res) => {
  res.render("study_create");
});

// 新規登録処理
app.post("/study", (req, res) => {
  const newId = records.length > 0
    ? Math.max(...records.map((record) => record.id)) + 1
    : 1;

  const newRecord = {
    id: newId,
    ...getRecordData(req.body)
  };

  records.push(newRecord);

  res.redirect("/study");
});

// 詳細画面
app.get("/study/:id", (req, res) => {
  const record = findRecord(req.params.id);

  if (!record) {
    return res.status(404).send("記録が見つかりません");
  }

  res.render("study_detail", { record: record });
});

// 編集画面
app.get("/study/:id/edit", (req, res) => {
  const record = findRecord(req.params.id);

  if (!record) {
    return res.status(404).send("記録が見つかりません");
  }

  res.render("study_edit", { record: record });
});

// 更新処理
app.post("/study/:id/update", (req, res) => {
  const record = findRecord(req.params.id);

  if (!record) {
    return res.status(404).send("記録が見つかりません");
  }

  Object.assign(record, getRecordData(req.body));

  res.redirect(`/study/${record.id}`);
});

// 削除処理
app.post("/study/:id/delete", (req, res) => {
  records = records.filter(
    (record) => record.id !== Number(req.params.id)
  );

  res.redirect("/study");
});

// サーバー起動
app.listen(port, () => {
  console.log(`学習記録管理システム: http://localhost:${port}/study`);
});