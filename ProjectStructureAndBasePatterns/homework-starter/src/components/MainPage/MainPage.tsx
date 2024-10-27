import { useState, useEffect } from 'react';
import { Search } from '../Search';
import { RestaurantCard } from '../RestaurantCard';
import { updateRating } from '../../api/restaurants';

interface Restaurant {
  id: number;
  name: string;
  description: string;
  rating: number;
  url: string;
}

export const MainPage: React.FC = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch('http://localhost:3000/restaurants');
        const data = await response.json();
        setRestaurants(data);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
        setRestaurants([]);
      }
    };

    fetchRestaurants();
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleRate = async (id: number, newRating: number) => {
    setRestaurants(prevRestaurants =>
      prevRestaurants.map(restaurant =>
        restaurant.id === id ? { ...restaurant, rating: newRating } : restaurant
      )
    );

    try {
      await updateRating(id, newRating);
    } catch (error) {
      console.error('Error updating rating:', error);
    }
  };

  const filteredRestaurants = Array.isArray(restaurants)
    ? restaurants.filter(restaurant =>
        restaurant.name.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div className="container">
      <Search value={search} onChange={handleSearchChange} />
      <div className="restaurant-list">
        {filteredRestaurants.map(restaurant => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
            onRate={handleRate}
          />
        ))}
      </div>
    </div>
  );
};
