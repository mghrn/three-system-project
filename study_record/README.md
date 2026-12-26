# 学習記録管理システムのページ遷移

## ページ遷移図

```mermaid
flowchart TD
    A["学習記録一覧<br>GET /study"]
    B["新規登録画面<br>GET /study/create"]
    C["新規登録処理<br>POST /study"]
    D["学習記録詳細画面<br>GET /study/:id"]
    E["編集画面<br>GET /study/:id/edit"]
    F["更新処理<br>POST /study/:id/update"]
    G["削除処理<br>POST /study/:id/delete"]

    A -->|学習記録を追加| B
    B -->|登録する| C
    C -->|登録後| A
    B -->|一覧に戻る| A

    A -->|詳細を見る| D
    D -->|一覧に戻る| A

    D -->|編集する| E
    E -->|更新する| F
    F -->|更新後| D

    E -->|詳細に戻る| D
    E -->|一覧に戻る| A

    D -->|削除する| G
    G -->|削除後| A
```