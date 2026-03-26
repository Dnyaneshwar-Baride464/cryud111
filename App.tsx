import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import AddEdit_user from './src/Screens/AddEdit'
import HomeScreen from './src/Screens/HomeScreen'
import Filter from './src/Screens/Filter'
import SelectRole from './src/Screens/SelectRole'
import NoDataFound from './src/Screens/NoDataFound'

const stack = createStackNavigator()
const App = () => {
  return (
    <NavigationContainer>
      <stack.Navigator>

        <stack.Screen name='Users_View_all' component={HomeScreen}
          options={{
            headerStyle: {
              backgroundColor: '#2b9adf'
            },
            headerTintColor: '#101315'

          }}
        />
        <stack.Screen name='Add/Edit User' component={AddEdit_user}
          options={{
            headerStyle: {
              backgroundColor:'#2b9adf'
            },
            headerTitle: 'Add/Edit User', headerTitleAlign: 'center'
          }}
        />

        <stack.Screen name='Filter' component={Filter}
          options={{
            headerStyle: {
              backgroundColor: '#2b9adf'
            },
          }} />
        <stack.Screen name='Role' component={SelectRole}
          options={{
            headerStyle: {
              backgroundColor: '#2b9adf'
            },
          }} />
        <stack.Screen name='Nothing' component={NoDataFound}

        />

      </stack.Navigator>
    </NavigationContainer>
  )
}

export default App;


