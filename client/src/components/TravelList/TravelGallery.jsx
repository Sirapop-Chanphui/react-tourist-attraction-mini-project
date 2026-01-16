function TravelGallery({ photos }) {
  return (
    <div className="flex gap-5">
      {photos.slice(1).map((photo) => ( 
        <img
          key={photo}
          src={photo}
          alt="รูปภาพสถานที่ท่องเที่ยว"
          className="w-24 h-22 rounded object-cover"
        />
      ))}
    </div>
  );
}

export default TravelGallery;
