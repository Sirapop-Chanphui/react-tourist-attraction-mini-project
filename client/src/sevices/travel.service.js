import axios from "axios";

export const getTrips = async (keyword) => {
  try {
    const response = await axios.get(
      `http://localhost:4001/trips?keywords=${keyword}`
    );
    return response.data.data;
  } catch (error) {
    console.error("Failed to fetch trips", error);
    throw error;
  }
};
