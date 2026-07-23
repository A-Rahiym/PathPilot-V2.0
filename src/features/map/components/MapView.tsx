import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../store';
import { MAP_DEFAULTS } from '../config/defaults';

interface Props {
  onRegionChange?: (lat: number, lng: number) => void;
  style?: object;
}

export default function AppMapView({ onRegionChange, style }: Props) {
  const { center, markers, polylines } = useSelector((s: RootState) => s.map);
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    mapRef.current?.animateToRegion({
      ...center,
      latitudeDelta: MAP_DEFAULTS.initialLatitudeDelta,
      longitudeDelta: MAP_DEFAULTS.initialLongitudeDelta,
    }, 500);
  }, [center]);

  return (
    <View style={[styles.container, style]}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          ...center,
          latitudeDelta: MAP_DEFAULTS.initialLatitudeDelta,
          longitudeDelta: MAP_DEFAULTS.initialLongitudeDelta,
        }}
        showsUserLocation
        showsMyLocationButton={false}
        onRegionChangeComplete={(r) => onRegionChange?.(r.latitude, r.longitude)}
      >
        {markers.map((m) => (
          <Marker
            key={m.id}
            coordinate={{ latitude: m.latitude, longitude: m.longitude }}
            title={m.title}
          />
        ))}
        {polylines.map((coords, i) => (
          <Polyline
            key={i}
            coordinates={coords}
            strokeColor="#1566EB"
            strokeWidth={4}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFill,
  },
});
