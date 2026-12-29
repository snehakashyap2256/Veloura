import axios from "axios";

const API_URL = "https://tourism.api.opendatahub.com/v1/Accommodation";

export const getAccommodations = async (page = 1, pageSize = 200) => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        language: "en",
        pagesize: pageSize,
        pagenumber: page,
      },
    });

    return response.data;
  } catch (error) {
    console.error(error);

    return {
      Items: [],
    };
  }
};
export const getFeaturedStays = async () => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        language: "en",
        pagesize: 6,
        pagenumber: 1,
      },
    });

    return response.data.Items;
  } catch (error) {
    console.error(error);
    return [];
  }
};
export const getAccommodationById = async (id) => {
  try {
    const response = await axios.get(
      `https://tourism.api.opendatahub.com/v1/Accommodation/${id}`,
      {
        params: {
          language: "en",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};