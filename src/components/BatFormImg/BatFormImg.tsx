import React from 'react';
import { View,Image } from 'react-native';

import { styles } from './BatFormImgStyle';

export function BatFormImg() {
  return (
    <View style={styles.container}>
   <Image source={require('../../../assets/BatLogo.png')} style={styles.image} ></Image>
    </View>
  );
}