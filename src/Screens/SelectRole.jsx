import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useState } from 'react'
const SelectRole = ({ navigation }) => {


    const [manager, setManager] = useState(false)

    const [developer, setdeveloper] = useState(false)

    const [hr, setHr] = useState(false)

    const [tester, setTester] = useState(false)

    const [intern, setintern] = useState(false)

    // store roles in roles array in selectedRole

    const selectedRole = () => {
        let roles = []
        if (manager)
            roles.push('manager')

        if (developer)
            roles.push('developer')

        if (hr)
            roles.push('hr')

        if (tester)
            roles.push('tester')

        if (intern)
            roles.push('intern')

        return roles;

    }
    console.log(selectedRole(), 'selected role')

    const onClear = () => {
        setManager(false)
        setdeveloper(false)
        setHr(false)
        setTester(false)
        setintern(false)
    }
console.log(onClear)

    return (
        <View style={styles.Container}>
            <TouchableOpacity onPress={() => setManager(!manager)}>
                <View style={styles.option}>
                    <Text style={{ marginLeft: 20, fontSize: 16, color: 'white' }}>Manager</Text>
                    <View style={{ marginLeft: 200, position: 'absolute', alignSelf: 'flex-end', right: 10 }}>
                        <Ionicons name="ellipse-outline" size={30} color='white'></Ionicons>
                        {
                            manager && <Ionicons name="checkmark-outline" size={25} color="white" style={{ marginTop: -28, marginLeft: 4 }}></Ionicons>
                        }
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setdeveloper(!developer)}>
                <View style={styles.option}>
                    <Text style={{ marginLeft: 20, fontSize: 16, color: 'white' }}>Developer</Text>
                    <View style={{ marginLeft: 200, position: 'absolute', alignSelf: 'flex-end', right: 10 }}>
                        <Ionicons name="ellipse-outline" size={30} color='white'></Ionicons>
                        {
                            developer && <Ionicons name="checkmark-outline" size={25} color="white" style={{ marginTop: -28, marginLeft: 4 }}></Ionicons>
                        }
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setHr(!hr)}>
                <View style={styles.option}>
                    <Text style={{ marginLeft: 20, fontSize: 16, color: 'white' }}>HR</Text>
                    <View style={{ marginLeft: 200, position: 'absolute', alignSelf: 'flex-end', right: 10 }}>


                        <Ionicons name="ellipse-outline" size={30} color='white'></Ionicons>
                        {
                            hr && <Ionicons name="checkmark-outline" size={25} color="white" style={{ marginTop: -28, marginLeft: 4 }}></Ionicons>
                        }
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setTester(!tester)}>
                <View style={styles.option}>
                    <Text style={{ marginLeft: 20, fontSize: 16, color: 'white' }}>
                        Tester
                    </Text>
                    <View style={{ marginLeft: 200, position: 'absolute', alignSelf: 'flex-end', right: 10 }}>


                        <Ionicons name="ellipse-outline" size={30} color='white'></Ionicons>
                        {
                            tester && <Ionicons name="checkmark-outline" size={25} color="white" style={{ marginTop: -28, marginLeft: 4 }}></Ionicons>

                        }
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setintern(!intern)}>
                <View style={styles.option}>
                    <Text style={{ marginLeft: 20, fontSize: 16, color: 'white' }}>intern</Text>
                    <View style={{ marginLeft: 200, position: 'absolute', alignSelf: 'flex-end', right: 10 }}>


                        <Ionicons name="ellipse-outline" size={30} color='white'></Ionicons>
                        {
                            intern && <Ionicons name="checkmark-outline" size={25} color="white" style={{ marginTop: -28, marginLeft: 4 }}></Ionicons>
                        }
                    </View>
                </View>
            </TouchableOpacity>

            <View style={styles.Togglebtn}>

                <TouchableOpacity style={styles.clear} onPress={() => onClear()}>

                    <Text style={{ position: 'absolute', left: 50, color: 'white' }}>Clear Filter</Text>


                </TouchableOpacity>
                <TouchableOpacity style={styles.confirm} onPress={() => navigation.navigate('Filter', { roles: selectedRole() })}>


                    <Text style={{ position: 'absolute', left: 50, color: 'white' }}>Confirm</Text>

                </TouchableOpacity>


            </View>





        </View>



    )
}

export default SelectRole

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        marginTop: 10

    },
    option: {
        height: 35,
        borderWidth: 2,
        borderColor: '#093a59',
        marginLeft: 20,
        marginRight: 20,
        borderRadius: 20,
        marginTop: 20,
        justifyContent: 'space-around',
        borderStartColor: 'skyBlue',
        backgroundColor: '#2b9adf',
        elevation: 10

    },
    CheckBox: {
        height: 20,
        width: 20,
        borderWidth: 1,
        borderRadius: 40,
        elevation: 2,
    },
    checking: {
        height: 17,
        width: 18,
        radius: 40,
        backgroundColor: 'white',
        borderRadius: 40
    },
    Togglebtn: {

        height: 120,
        width: '100%',
        borderWidth: 2,
        backgroundColor: '#2b9adf',
        bottom: 0,
        borderRadius: 20,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        elevation: 5,
        borderColor: '#093a59',
        position: 'absolute'


    },
    clear: {
        height: 40,
        width: '45%',
        borderWidth: 1,
        borderRadius: 30,
        alignContent: 'center',
        justifyContent: 'center',
        borderColor: 'white',
        elevation: 2


    },
    confirm: {
        height: 40,
        width: '45%',
        borderWidth: 1,
        borderRadius: 30,
        alignContent: 'center',
        justifyContent: 'center',
        borderColor: 'white',
        elevation: 2

    },
    btnBg1: {
        height: 38,
        width: "100%",
        borderColor: 'white',
        borderRadius: 30,
        backgroundColor: 'grey',
        color: 'black'

    }

})