import servicesData from '../../public/data/services.json';

export interface Provider {
  name: string;
  avatar: string;
  location: string;
  rating: number;
  bio: string;
  experience: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  image: string;
  provider: Provider;
}

export const getCategories = (): string[] => {
  return servicesData.categories;
};

export const getServices = (): Service[] => {
  return servicesData.services;
};
