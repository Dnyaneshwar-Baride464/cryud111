import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import { Dropdown } from 'react-native-element-dropdown'
import { useRoute } from '@react-navigation/native';


const User = [
    { label: 'intern', value: 'intern' },
    { label: 'tester', value: 'tester' },
    { label: 'hr', value: 'hr' },
    { label: 'developer', value: 'developer' },
    { label: 'manager', value: 'manager' },

];

const Status = [
    { label: 'Active', value: 'active' },

    { label: 'Inactive', value: 'inactive' },
]


const AddEdit_user = ({ navigation }) => {
    const route = useRoute();
    const users = route.params?.user;

    const [value, setValue] = useState('')
    const [state, setState] = useState('')
    const [name, setName] = useState('')
    const [mail, setMail] = useState('')
    const [phone, setPhone] = useState('')
    // const [status, setStatus] = useState('')
    // const [role, setRole] = useState('')



    // Validation using regex

    const [nameError, setNameError] = useState(false)
    const [mailError, setMailError] = useState(false)
    const [phoneError, setPhoneError] = useState(false)

    const validation = () => {
        let Valid = true
        const nameRegex = /^[a-zA-Z\s'-]+$/
        const mailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        const phoneRegex = /^[0-9]{10}$/


        if (!nameRegex.test(name)) {
            setNameError(true)
            Valid = false
        } else {
            setNameError(false)
        }


        if (!mailRegex.test(mail)) {
            setMailError(true)
            Valid = false;
        } else {
            setMailError(false);
        }

        if (!phoneRegex.test(phone)) {
            setPhoneError(true)
            Valid = false
        } else {
            setPhoneError(false)
        }
        return Valid;
    }



    useEffect(() => {
        if (users) {
            setName(users.name || '');
            setMail(users.mail || '');
            setPhone(users.phone || '');
            setValue(users.role || '');
            setState(users.state || '');
        }
    }, [users]);


    // put and patch method


    const Saveinfo = async () => {

        if (!validation()) return;

        let url = "https://699c3665110b5b738cc20669.mockapi.io/api/todo/users";

        let method = users ? 'PUT' : 'POST';

        if (users) {
            url = `${url}/${users.id}`;
        }

        try {
            let response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({

                    name,
                    mail,
                    phone,
                    role: value,
                    state: state
                })
            });

            await response.json();

            navigation.goBack();


        } catch (error) {
            console.log("Error:", error);
        }
    };

    const img = require('../Assets/edit-photo.jpg')





    return (
        <View style={styles.mainContainer}>

            <View style={styles.SaveUser} >
                <TouchableOpacity onPress={Saveinfo} style={styles.saveInfo}>
                    <Text style={{ color: 'white' }}>Save</Text>

                </TouchableOpacity>
            </View>
            <View >


                <View style={styles.editUser}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack('All Users')} style={styles.editBtn}>
                        <Text style={{ fontSize: 17, fontWeight: 'bold', marginTop: 8 }}>Cancel</Text>
                    </TouchableOpacity>

                </View>


            </View>


            <View style={styles.imgBG}>
                <Image source={img} style={styles.image} />


            </View>
            <TouchableOpacity style={styles.editPhoto}>
                <Text style={{ color: 'lightBlue', fontWeight: 'bold' }}> EditPhoto</Text>
            </TouchableOpacity>


            <View>
                <Text style={{ marginBottom: 4 }}>Full Name</Text>
                <TextInput
                    placeholder='Enter Full Name'
                    style={styles.inputs}
                    value={name}
                    onChangeText={(text) => setName(text)}
                />

                {nameError ? <Text style={{ color: 'red', marginBottom: 3 }}>Required Valid Name</Text> : null}

            </View>

            <View style={styles.container}>
                <Text style={{ marginBottom: 4 }}> Mail</Text>

                <TextInput
                    placeholder='Enter Email'
                    style={styles.inputs}
                    value={mail}
                    onChangeText={(value) => setMail(value)}
                />

                {mailError ? <Text style={{ color: 'red' }}>Required Valid Mail</Text> : null}

            </View>

            <View style={{ marginTop: 20, borderBottomWidth: 0.2, }}>
                <View style={{ flexDirection: 'row' }}>
                    <Text style={styles.roletxt}>Role</Text>
                    <Dropdown
                        style={styles.roledropDown}
                        data={User}
                        value={value}
                        placeholder='Select Role'
                        onChange={(item) => { setValue(item.value) }}
                        labelField='label'
                        valueField='value'
                    >
                    </Dropdown>
                </View>

                <View style={styles.phoneWrapper}>
                    <Text style={{ marginRight: 78, marginTop: 9 }}>Phone No</Text>
                    <TextInput
                        value={phone}
                        onChangeText={(text) => setPhone(text)}
                        style={styles.phoeInput} />

                </View>
                {phoneError ? <Text style={{ color: 'red', marginLeft: 163 }}>Required Valid Phone No.</Text> : null}


                <View style={{ flexDirection: 'row' }}>
                    <Text style={{ marginRight: 100, marginTop: 18, }}>Status</Text>
                    <Dropdown
                        style={styles.statusDrop}
                        data={Status}
                        value={state}
                        placeholder='Select status'
                        onChange={(item) => { setState(item.value) }}
                        labelField='label'
                        valueField='value'>

                    </Dropdown>
                </View>

            </View>



            <View style={{ marginTop: 20 }}>


                <TouchableOpacity style={styles.btn}>

                    <Text style={{ color: 'white', fontSize: 15, fontWeight: 'bold' }}>Delete User</Text>


                </TouchableOpacity>



            </View>




        </View>



    )
}

export default AddEdit_user;


const styles = StyleSheet.create({


    mainContainer: {
        marginLeft: 20,
        marginRight: 20,
        marginBottom: 1,
        flex: 1
    },
    roletxt: {
        marginRight: 110,
        marginTop: 15
    },

    inputs: {
        borderWidth: 1,
        borderRadius: 10,
        height: 40,
        borderColor: '#093a59',
        marginBottom: 15,
        backgroundColor: '#2b9adf',
        elevation: 4

    },

    roledropDown: {
        height: 40,
        margin: 10,
        borderWidth: 1,
        borderRadius: 10,
        width: '55%',
        marginLeft: 17,
        paddingLeft: 60,
        backgroundColor: '#2b9adf',
        borderColor: '#093a59',



    },
    phoneWrapper: {
        flexDirection: 'row',

    },
    statusDrop: {
        height: 40,
        margin: 10,
        borderWidth: 1,
        borderRadius: 10,
        width: '35%',
        marginLeft: 86,
        paddingLeft: 30,
        backgroundColor: '#2b9adf',
        borderColor: '#093a59',
        elevation: 2
    },

    phoeInput: {
        backgroundColor: '#2b9adf',
        borderWidth: 1,
        height: 40,
        borderRadius: 10,
        width: 210,
        elevation: 5,
        borderColor: '#093a59',

    },
    btn: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 35,
        borderWidth: 1,

        borderRadius: 8,
        backgroundColor: 'red',
        borderColor: 'red'
    },
    imgBG: {
        height: 120,
        width: 130,
        borderRadius: 100,
        marginLeft: 100,
        marginTop: 30

    },
    image: {
        width: 150,
        height: 190,
        marginLeft: 10
    },

    editPhoto: {
        marginLeft: 135,
        marginTop: 85,
        height: 30,
        width: 100,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        borderColor: '#093a59',
        backgroundColor: 'white',
        marginBottom: 30,
        elevation: 2

    },
    SaveUser: {
        position: 'absolute',
        top: -13,
        justifyContent: 'flex-end',
        zIndex: 1
    },

    saveInfo: {
        height: 30,
        width: 60,
        backgroundColor: 'blue',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        left: 310,
        borderRadius: 7,
        backgroundColor: '#1e8acd',
        elevation: 2,
        borderColor: 'white',
        borderWidth: 2



    },
    editUser: {
        position: 'absolute',
        top: -33,
        justifyContent: 'center',

        zIndex: 1

    },
    editBtn: {
        position: 'absolute',

    },
    container: {

        borderBottomWidth: 0.2,
        marginTop: 10

    },









});






