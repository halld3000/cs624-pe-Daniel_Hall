
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default class Currency extends React.Component {

  render() {
    const { currency } = this.props;

    return (
      <View style={styles.currencyContainer}>

        <Text style={styles.currencyName}>
          {currency.currencyName}
        </Text>

        <Text style={styles.currencyInfo}>
          {currency.currencyInfo}
        </Text>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  currencyContainer: {
    padding: 10,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },

  currencyName: {
    fontSize: 20,
    color: 'black',
  },

  currencyInfo: {
    fontSize: 14,
    color: 'rgba(0, 0, 0, .5)',
  },
});
