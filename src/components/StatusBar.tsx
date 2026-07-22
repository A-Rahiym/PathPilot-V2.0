import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { Bluetooth,  MapPin } from 'lucide-react-native';
import { colors, typography, spacing, borderRadius } from '../theme';
import config from 'react-native-config';

interface Props {
  bluetoothStatus?: 'connected' | 'connecting' | 'disconnected';
}

export default function StatusBar({ bluetoothStatus = 'disconnected' }: Props) {

  const [address, setAddress] = useState('');
  const key = config.GOOGLE_MAPS_API_KEY || 'AIzaSyA-placeholder';
  console.log('Google Maps API Key:', key);
  useEffect(() => {
    Geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        console.log('Current position:', latitude, longitude);
        try {
          const res = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${key}`
          );
          const data = await res.json();
          const addr = data.results?.[0]?.formatted_address;
          if (addr) setAddress(addr);
          console.log('Fetched address:', addr);
        } catch {
          setAddress(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
          console.log('Failed to fetch address');
        }
      },
      () => {},
      { enableHighAccuracy: true, timeout: 10000 },
    );
    console.log('StatusBar mounted, fetching location...');
  }, []);

  const btColor =
    bluetoothStatus === 'connected'
      ? colors.success
      : bluetoothStatus === 'connecting'
        ? colors.warning
        : colors.error;

  const btLabel =
    bluetoothStatus === 'connected'
      ? 'Connected'
      : bluetoothStatus === 'connecting'
        ? 'Connecting...'
        : 'Disconnected';

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Bluetooth size={14} color={btColor} />
        <Text style={[styles.label, { color: btColor }]}>{btLabel}</Text>
      </View>

      <View style={styles.section}>
        <MapPin size={14} color={colors.textPrimary} />
        <Text style={styles.address} numberOfLines={1}>
          {address || 'Finding location...'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    paddingHorizontal: 12,
    backgroundColor: colors.surfaceMid,
    borderRadius: borderRadius.small,
    gap: spacing.sm,
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  label: {
    ...typography.bodySmall,
  },
  address: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    flex: 1,
  },
});
