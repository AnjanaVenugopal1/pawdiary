
import axios from "axios";

// We'll use TheDogAPI (works without auth for general info)
const API_URL = "https://api.thedogapi.com/v1/breeds/search";

export const fetchBreedInfo = async (breedName) => {
  try {
    const res = await axios.get(API_URL, { params: { q: breedName } });
    if (res.data && res.data.length > 0) {
      return res.data[0]; 
    }
    return null;
  } catch (err) {
    console.error("Error fetching breed info:", err);
    return null;
  }
};
