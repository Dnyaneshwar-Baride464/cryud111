import { StyleSheet, Text, View, ActivityIndicator } from 'react-native'
import React from 'react'

const Loader = () => {
  return (
    <View style={styles.main}>
        <ActivityIndicator />
        <Text style={{color:'black', textAlign:'center'}}> ........loading page.. Wait</Text>
    </View>
  )
}

export default Loader

const styles = StyleSheet.create({
    main:{
        flex:1,
        alignContent:'center',
        justifyContent:'center'
    }
})