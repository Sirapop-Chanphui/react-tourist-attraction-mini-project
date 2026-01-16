import { useState, useEffect } from "react";
import { getTrips } from "../../sevices/travel.service";
import TravelCard from "./TravelCard";

export default function TravelList({ search, onTagClick }) {
  const [trips, setTrips] = useState([]);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchTrips = async () => {
      setIsLoading(true);
      setIsError(false);

      try {
        const data = await getTrips(search);
        setTrips(data);
      } catch {
        setTrips([]);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrips();
  }, [search]);

  return (
    <div className="flex flex-col gap-12">
      {isLoading && <p>กำลังโหลดข้อมูล...</p>}

      {!isLoading && isError && (
        <p className="text-red-500">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>
      )}

      {!isLoading && !isError && trips.length === 0 && (
        <p className="text-gray-500">ไม่มีข้อมูลแสดง</p>
      )}

      {!isLoading &&
        !isError &&
        trips.map((trip) => (
          <TravelCard
            key={trip.eid}
            trip={trip}
            search={search}
            onTagClick={onTagClick}
          />
        ))}
    </div>
  );
}
