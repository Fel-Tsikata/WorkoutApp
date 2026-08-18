import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image} from 'react-native';
import WorkoutCard from '../components/WorkoutCard';
import hipThrusts from '../assets/images/hipThrusts.avif';
import pushUps from '../assets/images/push-ups.jpg';
import planks from '../assets/images/planks.jpg';
import russianTwists from '../assets/images/russian-twists.jpg';
import jumpingRope from '../assets/images/jumping-rope.webp';
import running from '../assets/images/running.webp';
import Group from '../assets/images/Group.png';

export default function WorkoutListScreen(){
    const workouts = [
        {
           id: '1',
           image: hipThrusts,
           title: 'Hip Thrusts',
           duration: 30,
           calories: 200,
        },
        {
              id: '2',
              image: pushUps,
              title: 'Push-ups',
              duration: 20,
              calories: 150,
        },
        {
              id: '3',
              image: planks,
              title: 'Planks',
              duration: 45,
              calories: 100,
        },
        {
              id: '4',
              image: russianTwists,
              title: 'Russian Twists',
              duration: 30,
              calories: 120,
        },
        {
              id: '5',
              image: jumpingRope,
              title: 'Jumping Rope',
              duration: 60,
              calories: 300,
        },
        {
              id: '6',
              image: running,
              title: 'Running',
              duration: 60,
              calories: 300,
        },
    ];

    return(
        <ScrollView>
            <View style={styles.container}>
               <Text style={styles.heading}>WORKOUTS</Text> 
               <Text style={styles.subheading}>Choose a workout to get started</Text>

               <Image
                    source={Group}
                    style={styles.group}
                    resizeMode="contain"
                />

            <View style={styles.cardContainer}>
                {workouts.map((workout) => (
                <WorkoutCard
                    key={workout.id}
                    image={workout.image}
                    title={workout.title}
                    duration={workout.duration}
                    calories={workout.calories}
                />
            ))}
            </View>
            
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 30,
        backgroundColor: '#FF798E',
    },

    heading: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
        color: 'white',
        marginTop: 80,
    },
    subheading: {
        fontSize: 14,
        color: 'white',
        marginBottom: 20,
    },
    cardContainer: {
        borderWidth: 1,
        borderColor: '#FFE0E5',
        borderRadius: 20,
        padding: 15,
        backgroundColor: '#FFFFFF',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 30,
        marginTop: 40,
    },
    group: {
        position: 'absolute',
        top: 30,
        right: 0,
        width: 100,
        height: 120,
    },
});
