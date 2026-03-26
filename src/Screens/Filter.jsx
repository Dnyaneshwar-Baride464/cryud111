import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useRoute, useNavigation } from '@react-navigation/native';

const Filter = () => {

    const [showModal, setShowModal] = useState(false)


    // const [selectedRole, setSelectedRole]= useState(false)
    //  function for toggle 

    const [selectStatus, setselectStatus] = useState({
        status: {
            active: false,
            inActive: false
        }
    })

    // function to clear the status 

    const ClearStatus=()=>{
        setselectStatus ({
            status:{active:false, setActive:false}
        })
    }

    const selectedStatus = Object.values(selectStatus.status).filter(item => item === true).length;

    const trueStatusArr = Object.keys(selectStatus.status).filter(
        item => selectStatus.status[item] === true
    );

    const navigation = useNavigation();
    const route = useRoute();
    const roles = route.params?.roles || [];

    return (
        <View style={styles.mainView}>

            <View>

                <Text style={styles.gradeTxt}>Roles</Text>

                <Modal transparent={true} visible={showModal} animationType='slide'>
                    <View style={styles.ModalCenter}>

                        <TouchableOpacity style={styles.clearIcon}>
                            <Ionicons
                                name="close-circle-outline"
                                size={50}
                                onPress={() => setShowModal(false)}
                            />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() =>
                                setselectStatus({
                                    ...selectStatus,
                                    status: { active: true, inActive: false }
                                })
                            }
                        >
                            <View style={styles.option}>
                                <Text style={{ marginLeft: 20, fontSize: 16, color: 'white' }}>
                                    Active
                                </Text>

                                {selectStatus.status.active && (
                                    <Ionicons
                                        name="checkmark-outline"
                                        size={25}
                                        color="white"
                                        style={{ position: 'absolute', right: 10 }}
                                    />
                                )}
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() =>
                                setselectStatus({
                                    ...selectStatus,
                                    status: { active: false, inActive: true }
                                })
                            }
                        >
                            <View style={styles.option}>
                                <Text style={{ marginLeft: 20, fontSize: 16, color: 'white' }}>
                                    Inactive
                                </Text>

                                {selectStatus.status.inActive && (
                                    <Ionicons
                                        name="checkmark-outline"
                                        size={25}
                                        color="white"
                                        style={{ position: 'absolute', right: 10 }}
                                    />
                                )}
                            </View>
                        </TouchableOpacity>

                    </View>
                </Modal>

                <TouchableOpacity
                    style={styles.grade}
                    onPress={() => navigation.navigate('Role')}
                >
                    <Text style={{ color: 'white' }}>Select</Text>
                    <Ionicons name="chevron-forward-outline" size={20} color='white' />
                </TouchableOpacity>

                {roles?.length > 0 && (
                    <Text style={{ marginLeft: 40, fontSize: 17 }}>
                        Selected roles: {roles.join(', ')}
                    </Text>
                )}

            </View>

            <View style={styles.status}>
                <Text style={styles.gradeTxt}>Status</Text>

                <TouchableOpacity
                    onPress={() => setShowModal(true)}
                    style={styles.grade}
                >
                    <Text style={{ color: 'white' }}>status</Text>
                    <Ionicons name="chevron-forward-outline" size={20} color='white' />
                </TouchableOpacity>

                {selectedStatus > 0 && (
                    trueStatusArr.map((item, index) => (
                        <Text key={index} style={{ marginLeft: 40, fontSize: 17 }}>
                            Selected status: {item}
                        </Text>
                    ))
                )}

            </View>

            <View style={styles.Togglebtn}>

                <TouchableOpacity style={styles.clear} onPress={()=>ClearStatus()}>
                    <Text style={{ color: 'white' }}>Clear</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.apply}
                    onPress={() =>
                        navigation.navigate('Users_View_all', {
                            roles: roles || [],
                            trueStatusArr: trueStatusArr || []
                        })
                    }
                >
                    <Text style={{ color: 'white' }}>Apply</Text>
                </TouchableOpacity>

            </View>

        </View>
    )
}

export default Filter

const styles = StyleSheet.create({

    mainView: {
        flex: 1,
        marginTop: 20,

    },
    grade: {
        height: 40,
        borderWidth: 1,
        borderColor: '#093a59',
        borderRadius: 30,
        marginTop: 10,
        padding: 9,
        margin: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#2b9adf'
        ,
        elevation: 2


    },
    gradeTxt: {
        marginLeft: 30,
        color: 'black',
        marginTop: 20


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
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: 'white',
        elevation: 2


    },
    apply: {
        height: 40,
        width: '45%',
        borderWidth: 1,
        borderRadius: 30,
        alignItems: 'center',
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

    },
    ModalCenter: {
        backgroundColor: '#2b9adf',
        borderRadius: 20,
        width: '100%',
        height: '20%',
        justifyContent: 'space-evenly',
        position: 'absolute',
        bottom: -30,
        borderWidth: 2,
        borderColor: 'black'



    },

    clearIcon: {
        flex: 1,
        position: 'absolute',
        top: -60,
        right: 175

    },
    btnBg: {
        height: 21,
        width: 21,
        borderRadius: 40,
        backgroundColor: 'rgb(17, 15, 95)',
        margin: 1
    },
    option: {
        height: 35,
        borderColor: '#093a59',
        marginLeft: 20,
        marginRight: 20,
        borderRadius: 20,
        justifyContent: 'space-around',
        borderStartColor: 'skyBlue',
        backgroundColor: '#2b9adf',
        marginBottom: 15

    },




})




// : navigation.navigate('nothing')   