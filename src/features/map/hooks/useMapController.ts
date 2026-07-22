import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../../store';
import { setCenter, setZoom, addMarker, addPolyline, clearMarkers, clearPolylines } from '../mapSlice';

export function useMapController() {
  const dispatch = useDispatch<AppDispatch>();
  const { center, zoom, markers, polylines, userLocation } = useSelector((s: RootState) => s.map);

  const animateTo = useCallback((latitude: number, longitude: number) => {
    dispatch(setCenter({ latitude, longitude }));
  }, [dispatch]);

  const addMapMarker = useCallback((latitude: number, longitude: number, title?: string) => {
    dispatch(addMarker({ id: `${Date.now()}`, latitude, longitude, title }));
  }, [dispatch]);

  const drawPolyline = useCallback((coordinates: { latitude: number; longitude: number }[]) => {
    dispatch(addPolyline(coordinates));
  }, [dispatch]);

  const recenter = useCallback(() => {
    if (userLocation) {
      dispatch(setCenter(userLocation));
    }
  }, [dispatch, userLocation]);

  return {
    center,
    zoom,
    markers,
    polylines,
    userLocation,
    animateTo,
    addMarker: addMapMarker,
    drawPolyline,
    recenter,
    clearMarkers: () => dispatch(clearMarkers()),
    clearPolylines: () => dispatch(clearPolylines()),
    setZoom: (z: number) => dispatch(setZoom(z)),
  };
}
