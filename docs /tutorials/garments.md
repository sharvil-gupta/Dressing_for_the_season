# Garments

[API reference](index.md) · [REST operations](rest-operations.md)

A garment records a clothing item, its color, and its wardrobe assignments.

## Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Record identifier used in item URLs. |
| `name` | `string` | Display name. |
| `categoryId` | `string` | ID from [Categories](categories.md). |
| `storageLocationId` | `string` | ID from [Storage locations](storage-locations.md). |
| `seasonIds` | `string[]` | IDs from [Seasons](seasons.md). |
| `color` | `string` | Garment color. |

## List records

`GET /garments` returns `200 OK` and an array. See [query parameters](rest-operations.md#query-parameters) for filtering and sorting.

```sh
curl -i 'http://localhost:3000/garments'
```

## Get a record

`GET /garments/{id}` returns `200 OK` and the matching record. Pass a string ID in the path. A missing ID returns `404 Not Found`.

```sh
curl -i 'http://localhost:3000/garments/1'
```

Example response body

```json
{
  "id": "1",
  "name": "Cotton sweater",
  "categoryId": "1",
  "storageLocationId": "1",
  "seasonIds": [
    "3",
    "4"
  ],
  "color": "Green"
}
```

## Filter by season

Season ID `4` identifies Winter in the seed data. With `jq` installed, use this request to find garments whose `seasonIds` contain that ID.

```sh
curl -fsS 'http://localhost:3000/garments' \
  | jq '.[] | select(.seasonIds | index("4"))'
```

## Create a record

`POST /garments` returns `201 Created` and the new record. Use this practice ID for the remaining examples.

```sh
curl -i -X POST 'http://localhost:3000/garments' \
  -H 'Content-Type: application/json' \
  --data '{"id": "demo-reference-garments", "name": "Wool scarf", "categoryId": "4", "storageLocationId": "4", "seasonIds": ["4"], "color": "Gray"}'
```

## Replace a record

`PUT /garments/{id}` returns `200 OK` and the full replacement. Include all fields you want to keep.

```sh
curl -i -X PUT 'http://localhost:3000/garments/demo-reference-garments' \
  -H 'Content-Type: application/json' \
  --data '{"id": "demo-reference-garments", "name": "Travel scarf", "categoryId": "4", "storageLocationId": "4", "seasonIds": ["3", "4"], "color": "Navy"}'
```

## Update selected fields

`PATCH /garments/{id}` returns `200 OK` and the updated record. Send the fields you want to change.

```sh
curl -i -X PATCH 'http://localhost:3000/garments/demo-reference-garments' \
  -H 'Content-Type: application/json' \
  --data '{"storageLocationId": "1"}'
```

To change the season tags, send the complete desired `seasonIds` array.

## Delete a record

`DELETE /garments/{id}` returns `200 OK` and `{}`. The example removes the practice record. A subsequent GET for its ID returns `404 Not Found`.

```sh
curl -i -X DELETE 'http://localhost:3000/garments/demo-reference-garments'
```
