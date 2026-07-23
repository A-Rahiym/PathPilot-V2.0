import { API_KEYS } from '../constants';
import Config from 'react-native-config';

const key = Config.GOOGLE_MAPS_API_KEY; 

export interface PlaceSuggestion {
  place_id: string;
  description: string;
}

export interface PlaceDetails {
  latitude: number;
  longitude: number;
  formatted_address: string;
}

const BASE_URL = 'https://maps.googleapis.com/maps/api';

export async function fetchAutocomplete(
  input: string,
  location?: { latitude: number; longitude: number },
): Promise<PlaceSuggestion[]> {
  if (!input.trim()) return [];
  let url = `${BASE_URL}/place/autocomplete/json?input=${encodeURIComponent(input)}&key=${key}`;
  if (location) {
    url += `&location=${location.latitude},${location.longitude}&radius=50000`;
  }
  const res = await fetch(url);
  const data = await res.json();
  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    console.warn('Places autocomplete error:', data.status);
    return [];
  }
  return (data.predictions || []).map((p: any) => ({
    place_id: p.place_id,
    description: p.description,
  }));
}

export async function fetchPlaceDetails(placeId: string): Promise<PlaceDetails | null> {
  const url = `${BASE_URL}/place/details/json?place_id=${placeId}&fields=geometry,formatted_address&key=${key}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.status !== 'OK' || !data.result?.geometry?.location) {
    console.warn('Place details error:', data.status);
    return null;
  }
  const { lat, lng } = data.result.geometry.location;
  return {
    latitude: lat,
    longitude: lng,
    formatted_address: data.result.formatted_address,
  };
}