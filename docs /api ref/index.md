# Dressing for the Season API reference

Use the API to catalog garments, track where they are stored, and organize them by season.

## Base URL and authentication

The API runs locally at `http://localhost:3000` with JSON Server 0.17.4. It requires no API key. Download `seasonal-db.json` from the [project site](https://dressing-for-the-season-api.choicepaint4.chatgpt.site/) and run these commands from its directory:

```sh
cp seasonal-db.json wardrobe-demo.json
npx --yes json-server@0.17.4 --watch wardrobe-demo.json --host localhost --port 3000
```

Leave the server running and send requests in a second terminal. Write requests update `wardrobe-demo.json`.

## Resources

| Resource | Collection | Use |
| --- | --- | --- |
| [Garments](garments.md) | `/garments` | Catalog clothing and assign it to a category, storage location, and seasons. |
| [Categories](categories.md) | `/categories` | Group garments by clothing type. |
| [Storage locations](storage-locations.md) | `/storageLocations` | Record where garments are kept. |
| [Seasons](seasons.md) | `/seasons` | Look up seasons for garment tags. |

See [REST operations](rest-operations.md) for shared methods, query parameters, and status codes.
