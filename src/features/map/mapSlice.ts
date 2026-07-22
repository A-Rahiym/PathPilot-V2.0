import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface Marker {
  id: string;
  latitude: number;
  longitude: number;
  title?: string;
}

interface MapState {
  center: { latitude: number; longitude: number };
  zoom: number;
  markers: Marker[];
  polylines: { latitude: number; longitude: number }[][];
  userLocation: { latitude: number; longitude: number } | null;
}

const initialState: MapState = {
  center: { latitude: 56, longitude: 34 },
  zoom: 15,
  markers: [],
  polylines: [],
  userLocation: null,
};

const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    setCenter(state, action: PayloadAction<{ latitude: number; longitude: number }>) {
      state.center = action.payload;
    },
    setZoom(state, action: PayloadAction<number>) {
      state.zoom = action.payload;
    },
    setUserLocation(state, action: PayloadAction<{ latitude: number; longitude: number }>) {
      state.userLocation = action.payload;
    },
    addMarker(state, action: PayloadAction<Marker>) {
      state.markers.push(action.payload);
    },
    clearMarkers(state) {
      state.markers = [];
    },
    addPolyline(state, action: PayloadAction<{ latitude: number; longitude: number }[]>) {
      state.polylines.push(action.payload);
    },
    clearPolylines(state) {
      state.polylines = [];
    },
  },
});

export const {
  setCenter,
  setZoom,
  setUserLocation,
  addMarker,
  clearMarkers,
  addPolyline,
  clearPolylines,
} = mapSlice.actions;
export default mapSlice.reducer;
