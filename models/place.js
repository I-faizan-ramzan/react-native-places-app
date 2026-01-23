export class Place {
  constructor(title, imageUri, location, id) {
    this.title = title;
    this.imageUri = imageUri;
    this.address = location.address;
    this.location = { lat: location.lat, lng: location.lng };
    this.id = id;
  }
}
// export class Place {
//   constructor(title, imageUri, location, address, id) {
//     this.title = title;
//     this.imageUri = imageUri;
//     this.location = location;
//     this.address = address;
//     this.id = id;
//   }
// }
