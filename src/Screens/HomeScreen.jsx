import {
  StyleSheet,
  Text,
  FlatList,
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
  Image,
  ActivityIndicator
} from 'react-native'
import React from 'react'
import { useState, useEffect } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import axios from 'axios'
import { useRoute } from '@react-navigation/native'
import NoDataFound from './NoDataFound'
import Loader from '../Component/Loader'

const HomeScreen = ({ navigation }) => {

  const route = useRoute();

  const roles = route.params?.roles || [];
  const trueStatusArr = route.params?.trueStatusArr || [];

  // console.log(roles, 'roles')
  // console.log(trueStatusArr, 'status')

  const [data, setData] = useState([])
  const [refresh, setRefresh] = useState(false)
  const [hidesearch, setHideSearch] = useState('')      // show and hide search
  const [filteredUser, setFilteredUser] = useState([])  // To get filtered user 
  const [searchQuery, setSearchQuery] = useState('')   // for the search
  // const [isLoading, setIsLoading] = useState(false)
  const [filters, setFilter] = useState({
    roles: [],
    status: []
  })
  useEffect(() => {
    setFilter({
      roles: roles || [],
      status: trueStatusArr || []
    })
  }, [])

  // Getting api data 
  const ApiData = async () => {
    try {
      const result = await axios.get(
        'https://699c3665110b5b738cc20669.mockapi.io/api/todo/users'
      )
      setData(result.data)
      setIsLoading(true);

    } catch (error) {
      console.log('error')
    }
  }

  useEffect(() => {
    ApiData()
    // setIsLoading(false)

  },[])

  // if (isLoading) {
  //   return (
      
  //       <Loader />
  //   )
  // }


  const handleRefresh = () => {
    setRefresh(true)
    ApiData()
    setRefresh(false)
  }

  //deleteing user

  const DeleteUser = async (id) => {
    const url = "https://699c3665110b5b738cc20669.mockapi.io/api/todo/users"

    let response = await fetch(`${url}/${id}`, {
      method: "delete",
    })

    response = await response.json()

    if (response) {
      // ApiData()
    }
  }

  //updating user

  const UpdateUser = async (id) => {
    const url = "https://699c3665110b5b738cc20669.mockapi.io/api/todo/users"

    try {
      const response = await axios.patch(`${url}/${id}`)
      return response.data
    } catch (error) {
      console.log('error')
    }
  }

  const handleSearch = (query) => {
    setSearchQuery(query)

    const filtered = data.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    )

    setFilteredUser(filtered)
  }

  // Filter

  // here getting filtered data of roles and status

  const filteredData = (list) => {
    return list.filter(item => {

      const roleMatch =
        filters.roles.length > 0
          ? filters.roles.includes(item.role)
          : true

      const statusMatch =
        filters.status.length > 0
          ? filters.status.includes(item.state)
          : true

      // const statusMatch =
      //   filters.status.length > 0
      //     ? filters.status.some(s =>
      //       item.status?.toLowerCase() === s.toLowerCase()
      //     )
      //     : true;

      return roleMatch && statusMatch
    })
  }

  return (
    <View style={styles.container}>


      <Pressable onPress={() => navigation.navigate('Add/Edit User')}
        style={{ position: 'absolute', top: -47, right: 5, zIndex: 1 }}>
        <Ionicons name="add-circle-outline" color={'white'} size={32} />
      </Pressable>
      <Text style={{ position: 'absolute', top: -49, right: 47, color: 'black', zIndex: 1, fontSize: 25 }}>|</Text>
      <Pressable onPress={() => navigation.navigate('Filter')}
        style={{ position: 'absolute', top: -43, right: 63, zIndex: 1 }}>
        <Ionicons name="funnel-outline" color={'white'} size={28} />
      </Pressable>
      <Text style={{ position: 'absolute', top: -49, right: 100, color: 'black', zIndex: 1, fontSize: 25 }}>|</Text>

      <Pressable onPress={() => setHideSearch(true)}
        style={{ position: 'absolute', top: -45, right: 114, zIndex: 1 }}>
        <Ionicons name="search-outline" color={'white'} size={30} />
      </Pressable>

      {/* search */}


      {hidesearch === true && (
        <View>
          <TextInput
            style={styles.searchBar}
            placeholder='Search Users'
            value={searchQuery}
            onChangeText={handleSearch}
          />

          <Pressable onPress={() => setHideSearch(false)}>
            <Ionicons
              style={{ position: 'absolute', right: 30, top: -44 }}
              name="close-outline"
              color={'black'}
              size={35}

            />
          </Pressable>
        </View>
      )}

      {/* flatlist  */}

      {
        !filteredData.lengt < 1 ? <NoDataFound /> : <FlatList
          data={filteredData(
            searchQuery.length > 0 ? filteredUser : data
          )}
          keyExtractor={(item) => item.id}
          refreshing={refresh}
          onRefresh={handleRefresh}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>

              <View style={styles.card}>
                <Image source={{ uri: item.Avatar }} style={styles.cardImg} />

                <Text style={{ marginLeft: 120, width: 250 }}>{item.name}</Text>
                <Text style={{ marginLeft: 120, width: 250 }}>{item.phone}</Text>
                <Text style={{ marginLeft: 120, width: 250 }}>{item.mail}</Text>
                <Text style={{ marginLeft: 120, width: 250 }}>{item.role}</Text>
                <Text style={{ marginLeft: 120, width: 250 }}>{item.state}</Text>
              </View>

              <View style={styles.update_delete}>

                <TouchableOpacity
                  style={styles.update}
                  onPress={() =>
                    navigation.navigate('Add/Edit User', { mode: "update", user: item })
                  }
                  onPressIn={() => { UpdateUser }}
                >
                  <Text style={{ color: 'white' }}>Update</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.delete}
                  onPress={() => DeleteUser(item.id)}
                >
                  <Text style={{ color: 'white' }}>Delete</Text>
                </TouchableOpacity>

              </View>

            </View>
          )}
        />
      }

      {/* floating button create user */}

      <View style={styles.createUserBg}>
        <Pressable
          style={styles.createUser}
          onPress={() => navigation.navigate('Add/Edit User')}
        >
          <Ionicons name="add-outline" color={'white'} size={70} />
        </Pressable>
      </View>

    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({

  container: {
    flex: 1,
    marginBottom: 90
  },

  cardWrapper: {
    borderBottomWidth: 2,
    borderColor: 'rgba(7, 84, 97, 0.96)',
    flexDirection: 'row',
    borderColor: 'white',
    elevation: 2



  },
  card: {
    width: 300,
    marginLeft: 20,
    marginBottom: 20,
    marginTop: 20,
  },
  cardImg: {
    position: 'absolute',
    height: 90,
    width: 90,
    borderRadius: 100,
    elevation: 10,



  },
  createUser: {
    height: 70,
    width: 70,
    borderWidth: 1,
    borderRadius: 50,
    backgroundColor: '#0f85cf',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 0,
    right: 60,
    position: 'absolute',
    borderColor: 'white',
    elevation: 5

  },
  update_delete: {
    justifyContent: 'space-evenly',

  },
  createUserBg: {

    position: 'absolute',
    bottom: -80,
    right: 14,
  },
  delete:
  {
    height: '30',
    width: '60',
    backgroundColor: 'rgba(76, 4, 4, 0.96)',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: 'white',
    elevation: 5

  },
  update: {
    height: 30,
    width: 60,
    backgroundColor: 'rgba(3, 43, 7, 0.96)',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: 'white',
    elevation: 5
  },
  searchBar: {
    paddingLeft: 30,
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 10,
    marginLeft: 10,
    marginRight: 10,
    color: "black",
    marginTop: 20,
    width: '75%'

  },

})



























