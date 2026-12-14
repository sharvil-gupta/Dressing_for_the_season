# Dressing for the Season API tutorials

## Overview

Use the local mock API to explore a wardrobe inventory, find where a garment is
stored, and update its storage location. These tutorials follow the cotton
sweater in the project’s sample data.

## Before you start

Install [Node.js and npm](https://nodejs.org/en/download), along with a terminal
that can run `curl`. Clone the repository and start JSON Server from its root.

```bash
git clone https://github.com/sharvil-gupta/Dressing_for_the_season.git
cd Dressing_for_the_season
cp API_Website/seasonal_database.json db.local.json
npx --yes json-server@0.17.4 --watch db.local.json --port 3000
```

In PowerShell, use
`Copy-Item API_Website/seasonal_database.json db.local.json` in place of
`cp`. Use `curl.exe` for GET requests or Postman for any request. For the
PATCH request in Postman, choose **Body > raw > JSON** and paste the JSON
body shown in the tutorial.

Keep the server running and send requests from a second terminal or
Postman. The base URL is `http://localhost:3000`. Writes change
`db.local.json`, the working copy.

## Tutorial 1 — Find a garment and its category

### Objective

Retrieve the cotton sweater and use its category ID to find the category name.

### Step 1 — List garments

Send `GET /garments` to see the wardrobe inventory.

```bash
curl -fsS http://localhost:3000/garments
```

Find the record named `Cotton sweater`. Its ID is the string `"1"`.

### Step 2 — Retrieve the sweater by ID

Send `GET /garments/1`.

```bash
curl -fsS http://localhost:3000/garments/1
```

The response includes these fields.

```json
{
  "id": "1",
  "name": "Cotton sweater",
  "categoryId": "1"
}
```

### Step 3 — Look up the category

Use the value of `categoryId` in `GET /categories/1`.

```bash
curl -fsS http://localhost:3000/categories/1
```

### Expected result

The category response has ID `"1"` and name `Tops`.

## Tutorial 2 — Identify the garment’s seasons and current storage

### Objective

Use the sweater’s related IDs to find when you wear it and where to look for it.

### Step 1 — Read the related IDs

Retrieve the sweater again.

```bash
curl -fsS http://localhost:3000/garments/1
```

With a fresh copy of the sample data, the response includes the following.

```json
{
  "storageLocationId": "1",
  "seasonIds": ["3", "4"]
}
```

### Step 2 — Look up the seasons

Send a request for each ID in `seasonIds`.

```bash
curl -fsS http://localhost:3000/seasons/3
curl -fsS http://localhost:3000/seasons/4
```

### Step 3 — Look up the storage location

Use the value of `storageLocationId` from Step 1. On a fresh copy, send
`GET /storageLocations/1`.

```bash
curl -fsS http://localhost:3000/storageLocations/1
```

### Expected result

The season records identify Fall and Winter. The storage response supplies
the location name and description for the ID stored on the garment.

## Tutorial 3 — Move the sweater to seasonal storage

### Objective

Change the sweater’s storage location with a PATCH request and verify that
the change persists.

### Step 1 — Confirm the destination

Send `GET /storageLocations/2`.

```bash
curl -fsS http://localhost:3000/storageLocations/2
```

Confirm that the location is `Basement storage` and its description is
`Seasonal clothing bin`.

### Step 2 — Update the storage location

Send `PATCH /garments/1` with the header `Content-Type: application/json`
and this request body.

```json
{
  "storageLocationId": "2"
}
```

```bash
curl -fsS -X PATCH http://localhost:3000/garments/1 \
  -H 'Content-Type: application/json' \
  -d '{"storageLocationId":"2"}'
```

Keep the quotation marks around `"2"`. The sample data uses string IDs.
PATCH updates the field supplied in the request.

### Step 3 — Verify the change

Send a separate `GET /garments/1` request.

```bash
curl -fsS http://localhost:3000/garments/1
```

### Expected result

The sweater record still has ID `"1"` and now has
`"storageLocationId": "2"`. Its name, category, and season IDs retain their
previous values.

## Reset the sample data

Stop JSON Server with **Ctrl+C**. Copy
`API_Website/seasonal_database.json` over `db.local.json` and restart the
server using the setup commands. This discards changes to the working copy.

## Next steps

Explore the other wardrobe records with `GET /garments` or consult the
[API resources section of the project README](https://github.com/sharvil-gupta/Dressing_for_the_season#api-resources)
for supported methods and paths.
