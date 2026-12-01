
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
import CenterMessage from '../components/CenterMessage';
import { colors } from '../theme';

export default class City extends React.Component {

  state = {
    locationName: '',
    locationInfo: '',
  };

  onChangeText = (key, value) => {
    this.setState({ [key]: value });
  };

  submit = () => {
    const { locationName, locationInfo } = this.state;

    if (locationName === '' || locationInfo === '') {
      alert('Please complete form');
      return;
    }

    const newLocation = {
      locationName,
      locationInfo,
      id: uuid.v4(),
    };

    const { city } = this.props.route.params;

    this.props.addLocation(newLocation, city.id);

    this.setState({
      locationName: '',
      locationInfo: '',
    });
  };

  render() {
    const { city } = this.props.route.params;
    const { cities } = this.props;

    const selectedCity = cities.find(
      item => item.id === city.id
    ) || city;

    const locations = selectedCity.locations || [];

    return (
      <View style={styles.container}>

        <ScrollView contentContainerStyle={[
          !locations.length && { flex: 1 }
        ]}>

          {!locations.length && (
            <View style={styles.centerMessage}>
              <CenterMessage message="No saved locations!" />
            </View>
          )}

          {locations.map((item, index) => (
            <View
              style={styles.locationContainer}
              key={item.id || index}>

              <Text style={styles.locationName}>
                {item.locationName}
              </Text>

              <Text style={styles.locationInfo}>
                {item.locationInfo}
              </Text>

            </View>
          ))}

        </ScrollView>

        <TextInput
          placeholder="Location name"
          placeholderTextColor="white"
          value={this.state.locationName}
          onChangeText={(val) =>
            this.onChangeText('locationName', val)
          }
          style={styles.input}
        />

        <TextInput
          placeholder="Location info"
          placeholderTextColor="white"
          value={this.state.locationInfo}
          onChangeText={(val) =>
            this.onChangeText('locationInfo', val)
          }
          style={styles.input}
        />

        <TouchableOpacity onPress={this.submit}>
          <View style={styles.button}>
            <Text style={styles.buttonText}>
              Add Location
            </Text>
          </View>
        </TouchableOpacity>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  centerMessage: {
    flex: 1,
    justifyContent: 'center',
  },

  locationContainer: {
    padding: 10,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },

  locationName: {
    fontSize: 20,
    color: 'black',
  },

  locationInfo: {
    fontSize: 14,
    color: 'rgba(0, 0, 0, .5)',
  },

  input: {
    height: 50,
    backgroundColor: colors.primary,
    color: 'white',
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
