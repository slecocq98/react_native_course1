import { StyleSheet, View, Button, FlatList } from 'react-native';
import { useState } from 'react';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);
  const [isAddMode, setIsAddMode] = useState(false);

  function startAddGoalHandler() {
    setIsAddMode(true);
  }

  return (
    <View style={styles.appContainer}>
      <StatusBar style="light" />
      <Button
        title='Add New Goal'
        color="#a065ec"
        onPress={startAddGoalHandler}
      />
      {isAddMode && <GoalInput
        courseGoals={courseGoals}
        setCourseGoals={setCourseGoals}
        visible={isAddMode}
        setIsAddMode={setIsAddMode} />}

      <View style={styles.goalsContainer}>
        <FlatList
          data={courseGoals}
          keyExtractor={(item, index) => {
            return item.id;
          }}
          renderItem={itemData => {
            return <GoalItem text={itemData.item.text} onDeleteItem={() => {
              setCourseGoals(currentCourseGoals => {
                console.log("deleted")
                return currentCourseGoals.filter((goal) => goal.id !== itemData.item.id);
              });
            }} />
          }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 70,
    paddingHorizontal: 16,
    backgroundColor: '#1e085a'
  },
  goalsContainer: {
    flex: 6
  }
});