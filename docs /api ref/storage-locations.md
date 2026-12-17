# Storage locations

[API reference](index.md) · [REST operations](rest-operations.md)

A storage location identifies where garments are kept. Garments link to locations through `storageLocationId`.

## Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Record identifier used in item URLs. |
| `name` | `string` | Display name. |
| `description` | `string` | Details such as the drawer, shelf, or rack. |

## List records

`GET /storageLocations` returns `200 OK` and an array. See [query parameters](rest-operations.md#query-parameters) for filtering and sorting.

```sh
curl -i 'http://localhost:3000/storageLocations'
```

## Get a record

`GET /storageLocations/{id}` returns `200 OK` and the matching record. Pass a string ID in the path. A missing ID returns `404 Not Found`.

```sh
curl -i 'http://localhost:3000/storageLocations/1'
```

Example response body

```json
{
  "id": "1",
  "name": "Bedroom dresser",
  "description": "Top drawer"
}
```

## Create a record

`POST /storageLocations` returns `201 Created` and the new record. Use this practice ID for the remaining examples.

```sh
curl -i -X POST 'http://localhost:3000/storageLocations' \
  -H 'Content-Type: application/json' \
  --data '{"id": "demo-reference-storage-locations", "name": "Entryway cabinet", "description": "Lower shelf"}'
```

## Replace a record

`PUT /storageLocations/{id}` returns `200 OK` and the full replacement. Include all fields you want to keep.

```sh
curl -i -X PUT 'http://localhost:3000/storageLocations/demo-reference-storage-locations' \
  -H 'Content-Type: application/json' \
  --data '{"id": "demo-reference-storage-locations", "name": "Hall cabinet", "description": "Middle shelf"}'
```

## Update selected fields

`PATCH /storageLocations/{id}` returns `200 OK` and the updated record. Send the fields you want to change.

```sh
curl -i -X PATCH 'http://localhost:3000/storageLocations/demo-reference-storage-locations' \
  -H 'Content-Type: application/json' \
  --data '{"description": "Basket on the middle shelf"}'
```

## Delete a record

`DELETE /storageLocations/{id}` returns `200 OK` and `{}`. The example removes the practice record. A subsequent GET for its ID returns `404 Not Found`.

```sh
curl -i -X DELETE 'http://localhost:3000/storageLocations/demo-reference-storage-locations'
```

Before deleting a lookup record from your own data, check whether any [garments](garments.md) reference its ID.
