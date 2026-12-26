# ライブ参戦記録管理システムのページ遷移

## ページ遷移図

```mermaid
flowchart TD
    A["ライブ一覧<br>GET /lives"]
    B["新規登録画面<br>GET /lives/create"]
    C["新規登録処理<br>POST /lives"]
    D["ライブ詳細画面<br>GET /lives/:id"]
    E["編集画面<br>GET /lives/:id/edit"]
    F["更新処理<br>POST /lives/:id/update"]
    G["削除処理<br>POST /lives/:id/delete"]
    H["お気に入り切り替え処理<br>POST /lives/:id/favorite"]

    A -->|ライブを追加する| B
    B -->|登録| C
    C -->|登録後| A
    B -->|キャンセル| A

    A -->|チケットを選択| D
    D -->|一覧に戻る| A

    D -->|編集する| E
    E -->|更新| F
    F -->|更新後| D
    E -->|キャンセル| D

    D -->|削除する| G
    G -->|削除後| A

    A -->|お気に入り切り替え| H
    H -->|切り替え後| A
