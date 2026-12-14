# Dressing for the Season API quickstart

## Overview

Dressing for the Season is a wardrobe inventory API. Use it to catalog clothes,
track where they are stored, and find garments you wear in a particular season.
In this quickstart, you’ll start the local mock API and retrieve a green cotton
sweater from the sample data.

## Prerequisites

- [Git](https://git-scm.com/) to clone the project.
- [Node.js and npm](https://nodejs.org/en/download) to run JSON Server.
- A terminal with `curl` or [Postman](https://www.postman.com/downloads/) to
  send requests. In Windows PowerShell, use `curl.exe`.

## API resources

| Collection | What it stores |
| --- | --- |
| `/garments` | Wardrobe items, including their color, category, storage location, and seasons |
| `/categories` | Garment types, such as Tops and Outerwear |
| `/storageLocations` | Places where garments are kept, such as drawers and storage bins |
| `/seasons` | Spring, Summer, Fall, and Winter |

## Retrieve your first garment

### Step 1 — Clone the project and copy the sample data

```bash
git clone https://github.com/sharvil-gupta/Dressing_for_the_season.git
cd Dressing_for_the_season
cp API_Website/seasonal_database.json db.local.json
```

In PowerShell, use
`Copy-Item API_Website/seasonal_database.json db.local.json` in place of the
`cp` command. Using a working copy preserves the original sample file when
you try updates in the tutorials.

### Step 2 — Start the local API

From the repository root, run the following command.

```bash
npx --yes json-server@0.17.4 --watch db.local.json --port 3000
```

Keep this terminal open. The local base URL is `http://localhost:3000`, and
the mock API requires no authentication.

### Step 3 — Send a GET request

In a second terminal, send `GET /garments/1` to retrieve the cotton sweater.

```bash
curl -i 'http://localhost:3000/garments/1'
```

In Postman, select **GET**, enter `http://localhost:3000/garments/1`, and
select **Send**.

### Step 4 — Verify the response

Confirm that the response status is `200 OK` and the JSON body identifies the
cotton sweater.

```json
{
  "id": "1",
  "name": "Cotton sweater",
  "categoryId": "1",
  "storageLocationId": "1",
  "seasonIds": ["3", "4"],
  "color": "Green"
}
```

The IDs link this garment to the Tops category, the bedroom dresser, and
the Fall and Winter seasons. To see where the sweater is stored, send
`GET /storageLocations/1`.

If the request fails to connect, check that JSON Server is still running and
listening on port 3000. If it returns `404 Not Found`, check the path
`/garments/1` and confirm the server is using the copied sample data.

## Next steps

Use the [tutorials](tutorials.md) to look up related records and move the
sweater to seasonal storage. See the [API reference](reference.md) for fields,
supported methods, and query parameters. When you’re done, return to the
server terminal and press **Ctrl+C** to stop it.
