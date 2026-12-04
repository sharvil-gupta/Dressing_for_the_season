# Dressing for the Season

Website: https://dressing-for-the-season-api.choicepaint4.chatgpt.site/

Dressing for the Season helps you catalog your clothes and accessories, find where seasonal items are stored, and plan what to wear for trips, special occasions, and changes in weather. A wardrobe inventory also helps you spot what you already own, what you need, and what you could sell or donate.

This repository contains sample wardrobe data in [`Seasonal db.json`](Seasonal%20db.json). You can use JSON Server to run a local mock REST API and try the examples below.

## Run the mock API locally

Install [Node.js and npm](https://nodejs.org/en/download). Then clone the repository and start JSON Server from the project directory:

```bash
git clone https://github.com/techwriter9984897/Dressing-for-the-Seasons.git
cd Dressing-for-the-Seasons
cp "Seasonal db.json" db.local.json
npx --yes json-server@0.17.4 --watch db.local.json --port 3000
```

The `cp` command creates a working copy on macOS or Linux. In Windows PowerShell, use `Copy-Item "Seasonal db.json" db.local.json` instead. API writes go to `db.local.json`. To reset the sample data, stop the server, copy the original file over `db.local.json`, and restart the server.

Keep the server running and use a second terminal or Postman to send requests to `http://localhost:3000`.

## API resources

| Collection endpoint | What it stores |
| --- | --- |
| `/garments` | Wardrobe items with a name, color, category, storage location, and one or more seasons |
| `/categories` | Item types such as Tops and Bottoms |
| `/storageLocations` | Places where items are kept, such as a dresser or a seasonal storage bin |
| `/seasons` | Spring, Summer, Fall, and Winter |

Each garment links to a category through `categoryId`, a storage location through `storageLocationId`, and seasons through the `seasonIds` array. The sample data uses string IDs.

| Task | Method and path |
| --- | --- |
| List garments | `GET /garments` |
| Get a garment by ID | `GET /garments/1` |
| Add a garment | `POST /garments` |
| Replace a garment record | `PUT /garments/1` |
| Update selected fields | `PATCH /garments/1` |
| Remove a garment | `DELETE /garments/1` |

Replace `1` with the ID of the record you want to use. For `PUT`, include all garment fields you want to keep. For `PATCH`, send just the fields you want to change. Send JSON request bodies with `Content-Type: application/json`.

## Find and update a stored garment

1. Look up garment `1`, the green cotton sweater. Its `storageLocationId` is `1` in the sample data.

   ```bash
   curl -fsS http://localhost:3000/garments/1
   ```

2. Look up storage location `2` to confirm where you want to move the sweater. The sample data identifies it as a seasonal clothing bin in basement storage.

   ```bash
   curl -fsS http://localhost:3000/storageLocations/2
   ```

3. Change the sweater’s storage location in the inventory.

   ```bash
   curl -fsS -X PATCH http://localhost:3000/garments/1 \
     -H 'Content-Type: application/json' \
     -d '{"storageLocationId":"2"}'
   ```

4. Run the GET request from step 1 again and confirm that `storageLocationId` is now `"2"`.
