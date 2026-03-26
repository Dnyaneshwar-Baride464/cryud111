// import { View, Text } from 'react-native'
// import React from 'react'

// const GetApiData = () => {

//       const ApiData = async () => {

//     try {
//       const result = await axios.get(
//         'https://699c3665110b5b738cc20669.mockapi.io/api/todo/users'
//       );
//       setData(result.data);
//       setIsLoading(false)

//       console.log(data)

//     } catch (error) {
//       console.log('error')
//     }

//   };

//   const handleRefresh = () => {
//     setRefresh(true)
//     ApiData()
//   }

//   useEffect(() => {
//     ApiData()
//     setIsLoading(true);

//   }, [])

//   if(isLoading){
//     return(
//       <View>
//       <ActivityIndicator size={'large'}/><Text></Text>

//       </View>
//     )
//   }

//   // delete user



//   const DeleteUser = async (id) => {
//     const url = "https://699c3665110b5b738cc20669.mockapi.io/api/todo/users";


//     let response = await fetch(`${url}/${id}`, {
//       method: "delete",

//     });

//     response = await response.json();

//     if (response) {
//       console.log("user deleted");
//       ApiData();

//     }
//   };

//   // Update userInfo

//   const UpdateUser = async (id) => {
//     const url = "https://699c3665110b5b738cc20669.mockapi.io/api/todo/users";

//     try {

//       const response = await axios.patch(`${url}/${id}`);
//       return response.data;

//     } catch (error) {

//       console.log('error')

//     }
//   };
//   return (
//     <View>
//     </View>
//   )
// }

// export default GetApiData