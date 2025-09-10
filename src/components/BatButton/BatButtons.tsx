import React from 'react';
import { View, Text, TouchableOpacity,GestureResponderEvent } from 'react-native';

import { styles } from './BatButtonStyles';

type BatButtonProps = {
  onPress: (event: GestureResponderEvent) => void;
};

export function BatButton({ onPress }: BatButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} >
<Text style={styles.button}>Activate Bat Signal</Text>
    </TouchableOpacity>
  );
}