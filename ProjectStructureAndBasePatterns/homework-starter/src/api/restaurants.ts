interface Restaurant {
  id: number;
  name: string;
  description: string;
  rating: number;
  image: string;
}

export const fetchRestaurants = async (): Promise<Restaurant[]> => {
  const response = await fetch('http://localhost:3000/restaurants');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const updateRating = async (id: number, rating: number): Promise<void> => {
  const response = await fetch(`http://localhost:3000/restaurants/${id}/`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ rating }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
};
