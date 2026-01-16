import TravelGallery from "./TravelGallery";
import TravelTags from "./TravelTags";
import { Link, Check } from "lucide-react";
import { useClipboard } from "../../hooks/useClipboard";

function TravelCard({ trip, onTagClick, search }) {
  const { copied, copy } = useClipboard();

  return (
    <div className="flex flex-row gap-6">
      <img
        src={trip.photos[0]}
        alt="รูปภาพสถานที่ท่องเที่ยว"
        className="w-72 aspect-4/3 self-center object-cover rounded-xl"
      />

      <div className="flex flex-col gap-1">
        {/*title*/}
        <a
          href={trip.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit"
        >
          <h2 className="text-xl font-bold hover:underline hover:text-blue-400">
            {trip.title}
          </h2>
        </a>

        {/*description*/}
        <p className="text-gray-600 text-sm line-clamp-1">{trip.description}</p>

        {/*more description*/}
        <a
          href={trip.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 text-sm underline hover:text-blue-800 w-fit"
        >
          อ่านต่อ
        </a>

        {/*Tages*/}
        <TravelTags tags={trip.tags} search={search} onTagClick={onTagClick} />

        {/*Photo and copy to clipboard*/}
        <div className="flex flex-row justify-between items-center">
          <TravelGallery photos={trip.photos} />
          <div className="">
            <button
              onClick={() => copy(trip.url)}
              className={`transition-colors ${
                copied
                  ? "text-green-600"
                  : "text-blue-400 hover:text-blue-600 hover:scale-105 hover:cursor-pointer"
              }`}
            >
              {copied ? <Check size={20} /> : <Link size={40} />}
            </button>
            {copied && (
              <span className="text-sm text-green-600">คัดลอกแล้ว</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TravelCard;
