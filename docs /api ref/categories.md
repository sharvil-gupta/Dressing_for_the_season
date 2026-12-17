# Categories

[API reference](index.md) · [REST operations](rest-operations.md)

A category groups garments by clothing type. Garments link to categories through `categoryId`.

## Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Record identifier used in item URLs. |
| `name` | `string` | Display name. |
| `description` | `string` | Types of garments in the category. |

## List records

`GET /categories` returns `200 OK` and an array. See [query parameters](rest-operations.md#query-parameters) for filtering and sorting.

```sh
curl -i 'http://localhost:3000/categories'
```

## Get a record

`GET /categories/{id}` returns `200 OK` and the matching record. Pass a string ID in the path. A missing ID returns `404 Not Found`.

```sh
curl -i 'http://localhost:3000/categories/1'
```

Example response body

```json
{
  "id": "1",
  "name": "Tops",
  "description": "Shirts, blouses, and sweaters"
}
```

## Create a record

`POST /categories` returns `201 Created` and the new record. Use this practice ID for the remaining examples.

```sh
curl -i -X POST 'http://localhost:3000/categories' \
  -H 'Content-Type: application/json' \
  --data '{"id": "demo-reference-categories", "name": "Rain gear", "description": "Clothing for wet weather"}'
```

## Replace a record

`PUT /categories/{id}` returns `200 OK` and the full replacement. Include all fields you want to keep.

```sh
curl -i -X PUT 'http://localhost:3000/categories/demo-reference-categories' \
  -H 'Content-Type: application/json' \
  --data '{"id": "demo-reference-categories", "name": "Rainwear", "description": "Water-resistant outer layers"}'
```

## Update selected fields

`PATCH /categories/{id}` returns `200 OK` and the updated record. Send the fields you want to change.

```sh
curl -i -X PATCH 'http://localhost:3000/categories/demo-reference-categories' \
  -H 'Content-Type: application/json' \
  --data '{"description": "Water-resistant jackets and trousers"}'
```

## Delete a record

`DELETE /categories/{id}` returns `200 OK` and `{}`. The example removes the practice record. A subsequent GET for its ID returns `404 Not Found`.

```sh
curl -i -X DELETE 'http://localhost:3000/categories/demo-reference-categories'
```

Before deleting a lookup record from your own data, check whether any [garments](garments.md) reference its ID.
