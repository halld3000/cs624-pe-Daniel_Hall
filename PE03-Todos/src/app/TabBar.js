
import React, { Component } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default class TabBar extends Component {
  render() {
    const { type, setType } = this.props;

    return (
      <View style={styles.container}>

        <TouchableOpacity
          onPress={() => setType('All')}
          style={[
            styles.item,
            type === 'All' ? styles.selected : null
          ]}>
          <Text style={styles.text}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setType('Active')}
          style={[
            styles.item,
            type === 'Active' ? styles.selected : null
          ]}>
          <Text style={styles.text}>Active</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setType('Complete')}
          style={[
            styles.item,
            type === 'Complete' ? styles.selected : null
          ]}>
          <Text style={styles.text}>Complete</Text>
        </TouchableOpacity>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    height: 50,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#dddddd',
    backgroundColor: '#f4f4f4',
  },

  item: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#dddddd',
  },

  selected: {
    backgroundColor: 'white',
  },

  text: {
    fontSize: 14,
    color: '#555555',
    fontWeight: 'bold',
  },
});
