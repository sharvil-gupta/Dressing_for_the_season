# Seasons

[API reference](index.md) · [REST operations](rest-operations.md)

A season is a wardrobe tag. Each garment can reference multiple seasons through `seasonIds`.

## Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Record identifier used in item URLs. |
| `name` | `string` | Display name. |

## List records

`GET /seasons` returns `200 OK` and an array. See [query parameters](rest-operations.md#query-parameters) for filtering and sorting.

```sh
curl -i 'http://localhost:3000/seasons'
```

## Get a record

`GET /seasons/{id}` returns `200 OK` and the matching record. Pass a string ID in the path. A missing ID returns `404 Not Found`.

```sh
curl -i 'http://localhost:3000/seasons/1'
```

Example response body

```json
{
  "id": "1",
  "name": "Spring"
}
```

## Create a record

`POST /seasons` returns `201 Created` and the new record. Use this practice ID for the remaining examples.

```sh
curl -i -X POST 'http://localhost:3000/seasons' \
  -H 'Content-Type: application/json' \
  --data '{"id": "demo-reference-seasons", "name": "Early spring"}'
```

## Replace a record

`PUT /seasons/{id}` returns `200 OK` and the full replacement. Include all fields you want to keep.

```sh
curl -i -X PUT 'http://localhost:3000/seasons/demo-reference-seasons' \
  -H 'Content-Type: application/json' \
  --data '{"id": "demo-reference-seasons", "name": "Late spring"}'
```

## Update selected fields

`PATCH /seasons/{id}` returns `200 OK` and the updated record. Send the fields you want to change.

```sh
curl -i -X PATCH 'http://localhost:3000/seasons/demo-reference-seasons' \
  -H 'Content-Type: application/json' \
  --data '{"name": "Spring transition"}'
```

## Delete a record

`DELETE /seasons/{id}` returns `200 OK` and `{}`. The example removes the practice record. A subsequent GET for its ID returns `404 Not Found`.

```sh
curl -i -X DELETE 'http://localhost:3000/seasons/demo-reference-seasons'
```

Before deleting a lookup record from your own data, check whether any [garments](garments.md) reference its ID.
