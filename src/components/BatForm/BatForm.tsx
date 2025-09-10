import React from 'react';
import { SafeAreaView, TextInput, View, Text, TouchableOpacity } from 'react-native';

import { styles } from './BatFormStyles';

export function BatForm() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Name</Text>
      <TextInput style={styles.input} placeholder="Name" />

      <Text style={styles.text}>Phone</Text>
      <TextInput style={styles.input} placeholder="Phone" keyboardType="phone-pad" />

      <Text style={styles.text}>Email</Text>
      <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" />

      <Text style={styles.text}>Current Location</Text>
      <TextInput style={styles.input} placeholder="Location" />

      <Text style={styles.text}>Message</Text>
      <TextInput style={[styles.input, styles.multilineText]} placeholder="Message" multiline />

      
      <View>
        <TouchableOpacity >
          <Text style={styles.button}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
