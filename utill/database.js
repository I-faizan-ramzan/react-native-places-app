// const database = await SQLite.openDatabaseAsync("databaseName");

import * as SQLite from "expo-sqlite";
import { Place } from "../models/place";

let db;

export async function init() {
  db = await SQLite.openDatabaseAsync("places.db");
  //   await db.execAsync(`
  //   ALTER TABLE places ADD COLUMN address TEXT NOT NULL DEFAULT '';
  // `);

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS places (
      id INTEGER PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      imageUri TEXT NOT NULL,
      lat REAL NOT NULL,
      lng REAL NOT NULL,
      address TEXT NOT NULL
    );
  `);
  //   console.log(db);
}

export async function insertPlace(place) {
  const result = await db.runAsync(
    `INSERT INTO places (title, imageUri, lat, lng, address)
     VALUES (?, ?, ?, ?, ?)`,
    place.title,
    place.imageUri,
    place.location.lat,
    place.location.lng,
    place.address, // ensure this exists
  );

  console.log("Inserted rowId:", result.lastInsertRowId);
  return result.lastInsertRowId;
}

export async function fetchPlaces() {
  const result = await db.getAllAsync("SELECT * FROM places");

  const places = result.map(
    (dp) =>
      new Place(
        dp.title,
        dp.imageUri,
        {
          address: dp.address,
          lat: dp.lat,
          lng: dp.lng,
        },
        dp.id,
      ),
  );

  // console.log("Fetched places:", places);
  return places;
}

// export async function fetchPlaceDetails(id) {
//   const result = await db.getAllAsync("SELECT * FROM places WHERE id = ?", [
//     id,
//   ]);
//   console.log(result);
//   return result;
// }
export async function fetchPlaceDetails(id) {
  const result = await db.getAllAsync("SELECT * FROM places WHERE id = ?", [
    id,
  ]);

  if (!result || result.length === 0) return null;

  const row = result[0];

  // Map DB row into Place object
  const placeObj = new Place(
    row.title, // title
    row.imageUri, // imageUri
    {
      // location object
      lat: row.lat,
      lng: row.lng,
      address: row.address,
    },
    row.id, // id
  );

  console.log("Fetched Place object:", placeObj);
  return placeObj;
}
export async function deletePlace(id) {
  await db.runAsync("DELETE FROM places WHERE id = ?", id);
}
