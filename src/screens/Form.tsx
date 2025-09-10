import React from 'react';
import { View, Text, StyleSheet, SafeAreaView ,StatusBar,Platform } from 'react-native';
import { BatFormImg } from '../components/BatFormImg/BatFormImg';
import { BatForm } from '../components/BatForm/BatForm';

const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight : 0;


export default function Form() {
  return (
    <SafeAreaView style={styles.container}>
        <BatFormImg/>
        <BatForm/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
  },
});
