const BASE_URL = "https://jsonbek.uz/api/posts?style=";
const category_url = "comedy";

const getData = async function () {
  try {
    const response = await fetch(BASE_URL + category_url);
    if (!response.ok) {
      throw new Error(`Hatolik bor: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.log(error.message);
    return [];
  }
};

export default getData;
