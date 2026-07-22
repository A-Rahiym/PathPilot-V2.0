import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Crosshair } from 'lucide-react-native';
import Geolocation from '@react-native-community/geolocation';
import { useAppDispatch } from '../../../store/hooks';
import { setCenter, setUserLocation } from '../mapSlice';
import { colors } from '../../../theme';
import { MAP_DEFAULTS } from '../config/defaults';

interface Props {
  style?: object;
}

export default function MyLocationButton({ style }: Props) {
  const dispatch = useAppDispatch();

  const handlePress = () => {
    Geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const loc = { latitude, longitude };
        dispatch(setCenter(loc));
        dispatch(setUserLocation(loc));
      },
      () => {},
      { enableHighAccuracy: true, timeout: 10000 },
    );
    console.log('MyLocationButton pressed');
  };

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={handlePress}
      accessibilityLabel="My location"
      activeOpacity={0.7}
    >
      <Crosshair size={24} color={colors.textPrimary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: MAP_DEFAULTS.locationButtonSize,
    height: MAP_DEFAULTS.locationButtonSize,
    borderRadius: MAP_DEFAULTS.locationButtonSize / 2,
    backgroundColor: colors.surfaceMid,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
