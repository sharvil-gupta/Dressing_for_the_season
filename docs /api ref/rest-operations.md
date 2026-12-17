# REST operations

[API reference](index.md)

Each resource supports the following operations. Replace `{collection}` with the collection name and `{id}` with the record's string ID. Paths are case-sensitive. Use `storageLocations` for storage locations.

| Method | Path | Request body | Success response |
| --- | --- | --- | --- |
| GET | `/{collection}` | None | `200 OK`, array of records |
| GET | `/{collection}/{id}` | None | `200 OK`, one record |
| POST | `/{collection}` | New record | `201 Created`, created record |
| PUT | `/{collection}/{id}` | Full replacement record | `200 OK`, replaced record |
| PATCH | `/{collection}/{id}` | Fields to update | `200 OK`, updated record |
| DELETE | `/{collection}/{id}` | None | `200 OK`, empty JSON object (`{}`) |

Send `Content-Type: application/json` with POST, PUT, and PATCH. Use a unique string ID for the explicit-ID POST examples. With PUT, include every field you want to retain and use the ID from the path. With PATCH, omitted fields are preserved and any array you supply replaces the existing array.

## Query parameters

These parameters apply to collection GET requests on JSON Server 0.17.4.

| Parameter | Purpose | Example |
| --- | --- | --- |
| A scalar field name | Match a field value | `/garments?categoryId=1` |
| `_sort` | Sort by field | `/garments?_sort=name` |
| `_order` | Set sort direction to `asc` or `desc` | `/garments?_sort=name&_order=desc` |
| `_page`, `_limit` | Select a page and its size | `/garments?_page=1&_limit=2` |

```sh
curl -i 'http://localhost:3000/garments?categoryId=1&_sort=name&_order=asc'
```

For membership in the `seasonIds` array, use the [season filtering example](garments.md#filter-by-season).

## Missing records and relationships

An item request for a missing ID returns `404 Not Found`. A collection filter with zero matches returns `200 OK` and `[]`.

Use GET on the relevant lookup collection to verify IDs before storing them on a garment. JSON Server accepts record data without checking whether those references exist. Before deleting a lookup record, review garments that reference it and update their IDs as needed.

See the [JSON Server 0.17.4 documentation](https://github.com/typicode/json-server/tree/v0.17.4) for additional query options.
