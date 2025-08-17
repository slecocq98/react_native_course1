import { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Modal, Image } from 'react-native';

function GoalInput(props) {
    const [enteredGoalText, setEnteredGoalText] = useState('');

    function goalInputHandler(enteredGoalText) {
        console.log(enteredGoalText);
        setEnteredGoalText(enteredGoalText);
    }
    function addGoalHandler() {
        console.log(enteredGoalText);
        props.setCourseGoals(
            currentCourseGoals =>
                [...currentCourseGoals, { text: enteredGoalText, id: Math.random().toString() }]
        );
        setEnteredGoalText('');
        props.setIsAddMode(false);
    }
    return (
        <Modal visible={props.visible} animationType='slide'>
            <View style={styles.inputContainer}>
                <Image source={require('../assets/goal.png')} style={styles.image} />
                <TextInput
                    placeholder='Enter your goal! 🎯'
                    style={styles.inputText}
                    onChangeText={goalInputHandler}
                    value={enteredGoalText} />
                <View style={styles.buttonContainer}>
                    <View style={styles.button}>
                        <Button title='Cancel' onPress={() => props.setIsAddMode(false)} color="#f31282" />
                    </View>
                    <View style={styles.button}>
                        <Button title='Add Goal' onPress={addGoalHandler} color="#b180f0" />
                    </View>
                </View>
            </View>
        </Modal >
    )
}

const styles = StyleSheet.create({
    inputContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#311b6b',
    },
    image: {
        width: 100,
        height: 100,
        margin: 20,
    },
    inputText: {
        borderWidth: 1,
        borderColor: '#cccccc',
        width: '70%',
        marginRight: 5,
        padding: 16,
        borderRadius: 6,
        backgroundColor: '#e4d0ff',
        color: '#120438'
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'flex-end',
        marginTop: 16,
    },
    button: {
        width: '30%',
        marginHorizontal: 8
    }
})

export default GoalInput;