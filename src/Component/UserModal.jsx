// import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
// import React from 'react'
// import Ionicons from 'react-native-vector-icons/Ionicons'
// import { useState } from 'react'

// //  Actual modal dialogue box
// const UserModal = (props) => {
//     const [hide, setHide]= useState({
//         active:false,
//         inActive:false
//     })

//     const isChoice = Object.keys(hide).filter((item)=> hide[item]===true)
//     console.log(isChoice," selected status");
    


//     return (

//         <View style={styles.ModalCenter}>

//             {/* setShowModal function passed through props and done it 'false' to close the dialogue box  */}

        
//             <TouchableOpacity style={styles.clearIcon}>
//                 <Ionicons name="close-circle-outline" size={50} onPress={() => props.setShowModal(false)}></Ionicons>
//             </TouchableOpacity>

//             <TouchableOpacity onPress={() => setHide(prev => ({...prev,active:!prev.active}))}>
//                 <View style={styles.option}>
//                     <Text style={{ marginLeft: 20, fontSize: 16, color: 'white' }}>Active</Text>
//                     <View style={{ marginLeft: 200, position: 'absolute', alignSelf: 'flex-end', right: 10 }}>


//                         <Ionicons name="ellipse-outline" size={30} color='white'></Ionicons>
//                         {
//                             hide==false ? <Ionicons name="checkmark-outline" size={25} color="white" style={{ marginTop: -28, marginLeft: 4 }}></Ionicons> : null
//                         }
//                     </View>
//                 </View>
//             </TouchableOpacity>



//             <TouchableOpacity onPress={() => setHide(prev => ({...prev,inActive:!prev.inActive}))} style={{ marginTop: 29 }}>
//                 <View style={styles.option}>
//                     <Text style={{ marginLeft: 20, fontSize: 16, color: 'white' }}>Inactive</Text>
//                     <View style={{ marginLeft: 200, position: 'absolute', alignSelf: 'flex-end', right: 10 }}>

//                         <Ionicons name="ellipse-outline" size={30} color='white'></Ionicons>
//                         {
//                             hide==false ? <Ionicons name="checkmark-outline" size={25} color="white" style={{ marginTop: -28, marginLeft: 4 }}></Ionicons> : null
//                         }
//                     </View>
//                 </View>
//             </TouchableOpacity>


//         </View>
//     )
// }

// export default UserModal

// const styles = StyleSheet.create({
//     ModalCenter: {
//         backgroundColor: '#2b9adf',        
//         borderRadius: 20,
//         width: '100%',
//         height: '20%',
//         justifyContent: 'space-evenly',
//         position: 'absolute',
//         bottom: -30,
//         borderWidth: 2,
//         borderColor: 'black'



//     },

//     clearIcon: {
//         flex: 1,
//         position: 'absolute',
//         top: -60,
//         right: 175

//     },
//     btnBg: {
//         height: 21,
//         width: 21,
//         borderRadius: 40,
//         backgroundColor: 'rgb(17, 15, 95)',
//         margin: 1
//     },
//     option: {
//         height: 35,
//         borderColor: '#093a59',
//         marginLeft: 20,
//         marginRight: 20,
//         borderRadius: 20,
//         justifyContent: 'space-around',
//         borderStartColor: 'skyBlue',
//         backgroundColor: '#2b9adf',
//         marginBottom:15

//     },
// })