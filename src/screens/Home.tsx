import React from 'react';
import { View } from 'react-native';

import { styles } from './HomeStyle';
import { BatButton } from '../components/BatButton/BatButtons';
import { BatLogo } from '../components/BatLogo/Batlogo';

export default function Home({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <BatLogo />
<BatButton onPress={() => navigation.navigate("Form")}/>
    </View>
  );
}