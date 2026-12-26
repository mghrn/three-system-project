"use strict";

const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const port = 8082;

// ダンス練習記録のデータ
let records = [
  {
    id: 1,
    number: "W:Z",
    date: "2026-12-22",
    time: 240,
    progress: 90,
    memo: "全体の流れを確認した"
  },
  {
    id: 2,
    number: "22代目代ナン",
    date: "2026-12-26",
    time: 120,
    progress: 100,
    memo: "振り詰めをした"
  },
  {
    id: 3,
    number: "Lock",
    date: "2026-12-23",
    time: 120,
    progress: 100,
    memo: "構成を主に詰めた"
  }
];

// IDで記録を検索
function findRecord(id) {
  return records.find((record) => record.id === Number(id));
}

// フォームの入力データを取得
function getRecordData(body) {
  return {
    number: body.number,
    date: body.date,
    time: Number(body.time),
    progress: Number(body.progress),
    memo: body.memo
  };
}

// トップページ
app.get("/", (req, res) => {
  res.redirect("/dance");
});

// 練習記録一覧
app.get("/dance", (req, res) => {
  const totalTime = records.reduce((sum, record) => {
    return sum + record.time;
  }, 0);

  res.render("dance", {
    records: records,
    totalTime: totalTime
  });
});

// 新規登録画面
app.get("/dance/create", (req, res) => {
  res.render("dance_create");
});

// 新規登録処理
app.post("/dance", (req, res) => {
  const newId = records.length > 0
    ? Math.max(...records.map((record) => record.id)) + 1
    : 1;

  const newRecord = {
    id: newId,
    ...getRecordData(req.body)
  };

  records.push(newRecord);

  res.redirect("/dance");
});

// 詳細画面
app.get("/dance/:id", (req, res) => {
  const record = findRecord(req.params.id);

  if (!record) {
    return res.status(404).send("記録が見つかりません");
  }

  res.render("dance_detail", { record: record });
});

// 編集画面
app.get("/dance/:id/edit", (req, res) => {
  const record = findRecord(req.params.id);

  if (!record) {
    return res.status(404).send("記録が見つかりません");
  }

  res.render("dance_edit", { record: record });
});

// 更新処理
app.post("/dance/:id/update", (req, res) => {
  const record = findRecord(req.params.id);

  if (!record) {
    return res.status(404).send("記録が見つかりません");
  }

  Object.assign(record, getRecordData(req.body));

  res.redirect(`/dance/${record.id}`);
});

// 削除処理
app.post("/dance/:id/delete", (req, res) => {
  records = records.filter(
    (record) => record.id !== Number(req.params.id)
  );

  res.redirect("/dance");
});

// サーバー起動
app.listen(port, () => {
  console.log(`ダンス練習記録管理システム: http://localhost:${port}/dance`);
});