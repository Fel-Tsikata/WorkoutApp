import { StatusBar } from 'expo-status-bar';
import {  StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import athletic from './assets/images/athletic girl.png';
import group from './assets/images/Group.png';

import WorkoutListScreen from './screens/WorkoutListScreen';
import WorkoutDetailsScreen from './screens/WorkoutDetailsScreen';

const Stack = createNativeStackNavigator();


function WelcomeScreen({ navigation }) {
    return (
        <View style={styles.container}>

            <View style={styles.content}>

                <Text style={styles.title}>
                    Pump House
                </Text>

                <Text style={styles.subtitle}>
                    FIND OUT EXACTLY WHAT DIET & TRAINING WILL WORK
                    {'\n'}
                    SPECIFICALLY FOR YOU
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('WorkoutList')}
                >
                    <Text style={styles.buttonText}>
                        Next
                    </Text>
                </TouchableOpacity>

            </View>

            <Image
                source={group}
                style={styles.group}
                resizeMode="contain"
            />

            <Image
                source={athletic}
                style={styles.athletic}
                resizeMode="contain"
            />

        </View>
    );
}


export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator>

                <Stack.Screen
                    name="Welcome"
                    component={WelcomeScreen}
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="WorkoutList"
                    component={WorkoutListScreen}
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="WorkoutDetails"
                    component={WorkoutDetailsScreen}
                    options={{ headerShown: false }}
                />

            </Stack.Navigator>
        </NavigationContainer>
    );
}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#FF5A78',
    },

    content: {
        alignItems: 'center',
        paddingTop: 140,
    },

    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 10,
    },

    subtitle: {
        color: 'white',
        textAlign: 'center',
        fontSize: 11,
        lineHeight: 22,
        marginTop: 10,
    },

    button: {
        width: '70%',
        height: 60,
        backgroundColor: 'white',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 30,
    },

    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
    },

    athletic: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: '50%',
        alignSelf: 'center',
    },

    group: {
        position: 'absolute',
        top: 50,
        right: 0,
        width: 150,
        height: 120,
    },

});