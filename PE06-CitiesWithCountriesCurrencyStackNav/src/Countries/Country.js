
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';

import uuid from 'react-native-uuid';
import Currency from './Currency';
import { colors } from '../theme';

export default class Country extends React.Component {

  state = {
    currencyName: '',
    currencyInfo: '',
  };

  onChangeText = (key, value) => {
    this.setState({ [key]: value });
  };

  submit = () => {
    const { currencyName, currencyInfo } = this.state;

    if (currencyName === '' || currencyInfo === '') {
      alert('Please complete form');
      return;
    }

    const newCurrency = {
      currencyName,
      currencyInfo,
      id: uuid.v4(),
    };

    const { country } = this.props.route.params;

    this.props.addCurrency(newCurrency, country.id);

    this.setState({
      currencyName: '',
      currencyInfo: '',
    });
  };

  render() {
    const { country } = this.props.route.params;
    const { countries } = this.props;

    const selectedCountry = countries.find(
      item => item.id === country.id
    ) || country;

    const currencies = selectedCountry.currencies || [];

    return (
      <View style={styles.container}>

        <ScrollView style={styles.currencyList}>
          {currencies.map((item, index) => (
            <Currency
              key={item.id || index}
              currency={item}
            />
          ))}
        </ScrollView>

        <View style={styles.form}>

          <TextInput
            placeholder="Currency name"
            placeholderTextColor="white"
            style={styles.input}
            value={this.state.currencyName}
            onChangeText={(val) =>
              this.onChangeText('currencyName', val)
            }
          />

          <TextInput
            placeholder="Currency info"
            placeholderTextColor="white"
            style={styles.input}
            value={this.state.currencyInfo}
            onChangeText={(val) =>
              this.onChangeText('currencyInfo', val)
            }
          />

          <TouchableOpacity onPress={this.submit}>
            <View style={styles.button}>
              <Text style={styles.buttonText}>
                Add Currency
              </Text>
            </View>
          </TouchableOpacity>

        </View>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  currencyList: {
    flex: 1,
  },

  form: {
    backgroundColor: colors.primary,
  },

  input: {
    height: 50,
    color: 'white',
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },

  button: {
    height: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});
