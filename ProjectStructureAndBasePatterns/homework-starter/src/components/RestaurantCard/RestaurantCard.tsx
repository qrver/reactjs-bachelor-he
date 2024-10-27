import React from 'react';
import StarIcon from '../../assets/star.svg?react';

interface Restaurant {
  id: number;
  name: string;
  description: string;
  rating: number;
  url: string;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
  onRate: (id: number, rating: number) => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onRate }) => {
  const handleStarClick = (rating: number) => {
    onRate(restaurant.id, rating);
  };

  return (
    <div className="restaurant-card">
      <img src={restaurant.url} alt={restaurant.name} className="restaurant-image" />
      <h3>{restaurant.name}</h3>
      <p>{restaurant.description}</p>
      <div className="rating">
        {[...Array(5)].map((_, i) => (
          <StarIcon
            key={i}
            className={i < restaurant.rating ? "star-filled" : "star-empty"}
            onClick={() => handleStarClick(i + 1)}
          />
        ))}
      </div>
    </div>
  );
};
