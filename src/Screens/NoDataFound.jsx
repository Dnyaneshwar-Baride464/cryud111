import { StyleSheet, Image, View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import {useNavigation } from '@react-navigation/native';
const NoDataFound = () => {


  const navigation= useNavigation()
  const img = require("../Assets/No_data.jpg")
  return (
    <View style={styles.Bgr}>
      <Image source={img} style={styles.imgBgr} />
      <Text style={{marginTop:10
        
      }}> No Data Found</Text>

      <TouchableOpacity style={styles.btnBg} onPress={()=>navigation.navigate('Users_View_all')}>
        <Text style={styles.btntxt}>Clear Parameter</Text>
        </TouchableOpacity>
    </View>
  )
}

export default NoDataFound

const styles = StyleSheet.create({
  imgBgr: {
    width: '400',
    height: "250",
  },
  Bgr:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },
  btntxt:{
    textAlign:'center'
  },
  btnBg:{
    height:30,
    width:150,
    justifyContent:'center',
borderWidth:1 ,
marginTop:20,
borderRadius:8
 }
})