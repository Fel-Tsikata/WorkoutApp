import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity
} from 'react-native';

import { useState } from 'react';

export default function WorkoutDetailsScreen({ route }) {
    const workout = route?.params?.workout || {
        image: null,
        title: 'Workout Details',
        duration: 0,
        calories: 0,
    };

    const [completed, setCompleted] = useState(false);

    return (
        <View style={styles.container}>

            {workout.image ? (
                <Image
                    source={workout.image}
                    style={styles.image}
                />
            ) : null}

            <View style={styles.content}>

                <Text style={styles.title}>
                    {workout.title}
                </Text>

                <View style={styles.infoContainer}>

                    <Text style={styles.info}>
                        {workout.duration} min
                    </Text>

                    <Text style={styles.info}>
                        {workout.calories} kcal
                    </Text>

                </View>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => setCompleted(!completed)}
                >
                    <Text style={styles.buttonText}>
                        {completed ? 'Completed' : 'Start Workout'}
                    </Text>
                </TouchableOpacity>

            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },

    image: {
        width: '100%',
        height: 300,
        resizeMode: 'cover',
    },

    content: {
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#222222',
        marginBottom: 15,
    },

    infoContainer: {
        flexDirection: 'row',
        gap: 30,
        marginBottom: 30,
    },

    info: {
        fontSize: 16,
        color: '#666666',
    },

    button: {
        width: '100%',
        height: 55,
        backgroundColor: '#FF5A78',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },

    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },

});