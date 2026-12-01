
import React, { useState } from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import Cities from './src/Cities/Cities';
import AddCity from './src/AddCity/AddCity';
import City from './src/Cities/City';

import Countries from '../PE06-CitiesWithCountriesCurrencyStackNav/src/Countries/Countries';
import Country from '../PE06-CitiesWithCountriesCurrencyStackNav/src/Countries/Country';
import AddCountry from './src/AddCountry/AddCountry';

import { colors } from './src/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function CitiesStackScreen({ cities, addLocation }) {

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: '400',
        },
      }}>

      <Stack.Screen name="Cities">
        {(props) => (
          <Cities
            {...props}
            cities={cities}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="City">
        {(props) => (
          <City
            {...props}
            cities={cities}
            addLocation={addLocation}
          />
        )}
      </Stack.Screen>

    </Stack.Navigator>
  );
}

function CountriesStackScreen({ countries, addCurrency }) {
  return (
    <Stack.Navigator
      initialRouteName="Countries"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: '400',
        },
      }}>

      <Stack.Screen name="Countries">
        {(props) => (
          <Countries
            {...props}
            countries={countries}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Country">
        {(props) => (
          <Country
            {...props}
            countries={countries}
            addCurrency={addCurrency}
          />
        )}
      </Stack.Screen>

    </Stack.Navigator>
  );
}

export default function App() {

  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);

  const addCity = (city) => {
    setCities((prevCities) => [...prevCities, city]);
  };

  const addCountry = (country) => {
    setCountries((prevCountries) => [
      ...prevCountries,
      country
    ]);
  };

  const addLocation = (location, cityId) => {

    setCities((prevCities) =>
      prevCities.map((city) => {

        if (city.id === cityId) {
          return {
            ...city,
            locations: [
              ...(city.locations || []),
              location
            ],
          };
        }

        return city;
      })
    );
  };

  const addCurrency = (currency, countryId) => {

    setCountries((prevCountries) =>
      prevCountries.map((country) => {

        if (country.id === countryId) {
          return {
            ...country,
            currencies: [
              ...(country.currencies || []),
              currency
            ],
          };
        }

        return country;
      })
    );
  };

  return (
    <NavigationContainer>

      <Tab.Navigator>

        <Tab.Screen name="CitiesNav">
          {(props) => (
            <CitiesStackScreen
              {...props}
              cities={cities}
              addLocation={addLocation}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="AddCity">
          {(props) => (
            <AddCity
              {...props}
              addCity={addCity}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="CountriesNav">
          {(props) => (
            <CountriesStackScreen
              {...props}
              countries={countries}
              addCurrency={addCurrency}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="AddCountry">
          {(props) => (
            <AddCountry
              {...props}
              addCountry={addCountry}
            />
          )}
        </Tab.Screen>

      </Tab.Navigator>

    </NavigationContainer>
  );
}
