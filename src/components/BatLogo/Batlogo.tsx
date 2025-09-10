import React from 'react';
import { View, Image } from 'react-native';

import { styles } from './BatLogoStyles';

export function BatLogo() {
  return (
    <View >
        <Image source={require('../../../assets/BatLogo.png')} style={styles.image} ></Image>
    </View>
  );
}