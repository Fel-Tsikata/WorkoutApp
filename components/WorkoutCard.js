import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function WorkoutCard({
    image,
    title,
    duration,
    calories
}) {
    const navigation = useNavigation();
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <View style={styles.cardWrapper}>
            <TouchableOpacity
                style={styles.container}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('WorkoutDetails', {
                    workout: {
                        image,
                        title,
                        duration,
                        calories
                    }
                })}
            >
                <Image
                    source={image}
                    style={styles.image}
                />

                <TouchableOpacity
                    style={styles.favoriteButton}
                    activeOpacity={0.8}
                    onPress={() => setIsFavorite(!isFavorite)}
                >
                    <Ionicons
                        name={isFavorite ? "heart" : "heart-outline"}
                        size={25}
                        color={isFavorite ? "red" : "black"}
                    />
                </TouchableOpacity>

                <Text style={styles.titleText}>
                    {title}
                </Text>

                <Text style={styles.durationText}>
                    {duration} min
                </Text>

                <Text style={styles.caloriesText}>
                    {calories} kcal
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    cardWrapper: {
        width: '100%',
        marginBottom: 20,
    },

    container: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 15,
        position: 'relative',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },

    image: {
        width: '100%',
        height: 180,
        borderRadius: 12,
        resizeMode: 'cover',
    },

    favoriteButton: {
        position: 'absolute',
        top: 25,
        right: 25,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },

    titleText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 12,
        color: '#222222',
    },

    durationText: {
        fontSize: 15,
        marginTop: 6,
        color: '#666666',
    },

    caloriesText: {
        fontSize: 15,
        marginTop: 4,
        color: '#666666',
    },
});