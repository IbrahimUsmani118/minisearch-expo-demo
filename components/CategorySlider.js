import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Slider from '@react-native-community/slider';

export default function CategorySlider({ 
  label, 
  value, 
  onValueChange, 
  minimumValue = 0, 
  maximumValue = 100, 
  step = 1,
  categoryLabels = [],
  unit = '',
  color = '#007AFF'
}) {
  const getCategoryLabel = (val) => {
    if (categoryLabels.length > 0) {
      const index = Math.round((val - minimumValue) / (maximumValue - minimumValue) * (categoryLabels.length - 1));
      return categoryLabels[Math.max(0, Math.min(index, categoryLabels.length - 1))];
    }
    return `${val}${unit}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, { color }]}>{getCategoryLabel(value)}</Text>
      </View>
      
      <Slider
        style={styles.slider}
        minimumValue={minimumValue}
        maximumValue={maximumValue}
        value={value}
        onValueChange={onValueChange}
        step={step}
        minimumTrackTintColor={color}
        maximumTrackTintColor="#E5E5EA"
        thumbStyle={[styles.thumb, { backgroundColor: color }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});
