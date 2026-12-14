# Dressing for the Season API reference

## Overview

The Dressing for the Season API stores wardrobe items and tracks where they are
kept, what category they belong to, and when they are worn. This reference
describes the local mock API configured with JSON Server 0.17.4.

| Convention | Value |
| --- | --- |
| Base URL | `http://localhost:3000` |
| Authentication | None for the local mock API |
| Request format | Send JSON with `Content-Type: application/json` for POST, PUT, and PATCH |
| Response format | JSON |
| Sample IDs | Strings, unique within each collection |

See the [tutorials](tutorials.md#before-you-start) for local setup. Run write
examples against the working copy of the
[sample database](https://github.com/sharvil-gupta/Dressing_for_the_season/blob/main/API_Website/seasonal_database.json).

## Resources

| Resource | Collection path | What it stores |
| --- | --- | --- |
| [Garments](#garments) | `/garments` | Wardrobe items and their attributes |
| [Categories](#categories) | `/categories` | Garment types, such as Tops and Outerwear |
| [Storage locations](#storage-locations) | `/storageLocations` | Places where garments are kept |
| [Seasons](#seasons) | `/seasons` | Spring, Summer, Fall, and Winter |

A garment links to one category through `categoryId`, one storage location
through `storageLocationId`, and one or more seasons through `seasonIds`.
Use the linked IDs in the corresponding resource paths to retrieve their
records. Keep the capital `L` in `/storageLocations`.

## Garments

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Identifies the garment within the collection |
| `name` | string | Garment name, such as `Cotton sweater` |
| `categoryId` | string | ID of a category record |
| `storageLocationId` | string | ID of a storage location record |
| `seasonIds` | array of strings | IDs of the seasons associated with the garment |
| `color` | string | Garment color, such as `Green` |

| Method and path | Operation | Success |
| --- | --- | --- |
| `GET /garments` | List garment records | `200 OK` |
| `GET /garments/{id}` | Retrieve a garment | `200 OK` |
| `POST /garments` | Create a garment | `201 Created` |
| `PUT /garments/{id}` | Replace a garment record | `200 OK` |
| `PATCH /garments/{id}` | Update selected fields | `200 OK` |
| `DELETE /garments/{id}` | Remove a garment | `200 OK` |

In item paths, replace `{id}` with the garment ID, such as `1` or
`demo-garment`.

### List garments

`GET /garments` returns an array of garments. See
[Query parameters](#query-parameters) to filter, sort, or page the list.

```bash
curl -i 'http://localhost:3000/garments'
```

### Get a garment

```bash
curl -i 'http://localhost:3000/garments/1'
```

Example response body for `200 OK`, using the original sample data.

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

### Add a garment

Use an unused ID for this example. Run the write examples in order so the
practice record exists for the PUT, PATCH, and DELETE requests.

```bash
curl -i -X POST 'http://localhost:3000/garments' \
  -H 'Content-Type: application/json' \
  -d '{"id":"demo-garment","name":"Wool sweater","categoryId":"1","storageLocationId":"1","seasonIds":["4"],"color":"Gray"}'
```

The `201 Created` response returns the new garment, including its ID.

### Replace a garment

Send all garment fields you want to retain. The ID in the URL identifies the
record. Fields omitted from the replacement body can be removed.

```bash
curl -i -X PUT 'http://localhost:3000/garments/demo-garment' \
  -H 'Content-Type: application/json' \
  -d '{"name":"Wool sweater","categoryId":"1","storageLocationId":"1","seasonIds":["3","4"],"color":"Gray"}'
```

The `200 OK` response returns the replacement record.

### Update a garment

Send only the fields you want to update. This request changes the storage
location to the seasonal clothing bin.

```bash
curl -i -X PATCH 'http://localhost:3000/garments/demo-garment' \
  -H 'Content-Type: application/json' \
  -d '{"storageLocationId":"2"}'
```

The `200 OK` response returns the updated garment with
`"storageLocationId": "2"`. When changing `seasonIds`, send the complete
array you want to store.

### Delete a garment

```bash
curl -i -X DELETE 'http://localhost:3000/garments/demo-garment'
```

The mock server responds with `200 OK` and an empty JSON object. A subsequent
`GET /garments/demo-garment` returns `404 Not Found`.

## Categories

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Category ID referenced by `garments.categoryId` |
| `name` | string | Category name |
| `description` | string | Types of garments in the category |

Use `GET /categories` to list categories and `GET /categories/{id}` to get
one. For example, `GET /categories/1` returns Tops.

## Storage locations

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Location ID referenced by `garments.storageLocationId` |
| `name` | string | Location name |
| `description` | string | More specific detail, such as a drawer or bin |

Use `GET /storageLocations` to list locations and
`GET /storageLocations/{id}` to get one. For example,
`GET /storageLocations/2` returns Basement storage, with the description
`Seasonal clothing bin`.

## Seasons

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Season ID referenced in `garments.seasonIds` |
| `name` | string | Season name |

Use `GET /seasons` to list seasons and `GET /seasons/{id}` to get one.
The sample IDs are `"1"` for Spring, `"2"` for Summer, `"3"` for Fall,
and `"4"` for Winter.

## Query parameters

Apply these JSON Server 0.17.4 parameters to collection GET requests.

| Parameter | Example | Effect |
| --- | --- | --- |
| Field name | `categoryId=1` | Returns garments whose category ID is `"1"` |
| `_sort` | `_sort=name` | Sorts by the specified field |
| `_order` | `_order=asc` | Sets sort direction to `asc` or `desc` |
| `_page` | `_page=1` | Selects a page, starting at 1 |
| `_limit` | `_limit=2` | Sets the page size when used with `_page` |

For example, request the first page of garments in category `"1"`, sorted
by name.

```bash
curl -i 'http://localhost:3000/garments?categoryId=1&_sort=name&_order=asc&_page=1&_limit=2'
```

To find garments tagged for Winter, retrieve the collection and check each
`seasonIds` array for `"4"`. With `jq` installed, you can do this locally.

```bash
curl -fsS 'http://localhost:3000/garments' |
  jq '.[] | select(.seasonIds | index("4"))'
```

## Errors

| What you see | What to check |
| --- | --- |
| `404 Not Found` | Check the collection path, capitalization, and record ID. A deleted record also returns this status. |
| `400 Bad Request` from a JSON write | Check the JSON syntax and the `Content-Type` header. |
| `curl: (7) Failed to connect` | Check that JSON Server is running and that the URL uses its configured port. |
| `200 OK` with `[]` | The collection or filter has no matching records. Check the filter value. |

The field tables describe the sample data. When writing a garment, use
existing category, location, and season IDs. The mock server does not
enforce those relationships as foreign keys.
