import { useState } from "react";
import NewTask from "./components/NewTask";
import NoTaskSelected from "./components/NoTaskSelected";
import Sidebar from "./components/Sidebar";
import SelectedTask from "./components/SelectedTask";

function App() {
  const [taskState, setTaskState] = useState({
    selectedTaskId: undefined,
    tasks: [],
    steps: [],
  });

  function handleAddStep(text) {
    setTaskState((prevState) => {
      const stepId = Math.random();
      const newStep = {
        text: text,
        taskId: prevState.selectedTaskId,
        id: stepId,
      };
      return {
        ...prevState,
        steps: [newStep, ...prevState.steps]
      };
    });
  }

  function handleDeleteStep(id) {
    setTaskState((prevState) => {
      return {
        ...prevState,
        steps: prevState.steps.filter(
          (step) => step.id !== id),
      };
    });
  }

  function handleSelectTask(taskId) {
    setTaskState((prevState) => {
      return {
        ...prevState,
        selectedTaskId: taskId,
      };
    });
  }

  function handleStartAddTask() {
    setTaskState((prevState) => {
      const taskId = Math.random();
      return {
        ...prevState,
        selectedTaskId: null,
      };
    });
  }

  function handleCancelAddTask() {
    setTaskState((prevState) => {
      return {
        ...prevState,
        selectedTaskId: undefined,
      };
    });
  }

  function handleAddTask(taskData) {
    setTaskState((prevState) => {
      const newTask = {
        ...taskData,
        id: Math.random(),
      };
      return {
        ...prevState,
        selectedTaskId: undefined,
        tasks: [...prevState.tasks, newTask],
      };
    });
  }

  function handleDeleteTask() {
    setTaskState((prevState) => {
      return {
        ...prevState,
        selectedTaskId: undefined,
        tasks: prevState.tasks.filter(
          (task) => task.id !== prevState.selectedTaskId
        ),
      };
    });
  }

  const selectedTask = taskState.tasks.find(
    (task) => task.id === taskState.selectedTaskId
  );

  let content = <NoTaskSelected onStartAddTask={handleStartAddTask} />;

  if (taskState.selectedTaskId === null) {
    content = <NewTask onAdd={handleAddTask} onCancel={handleCancelAddTask} />;
  } else if (selectedTask) {
    content = (
      <SelectedTask
        task={selectedTask}
        onDelete={handleDeleteTask}
        onAddStep={handleAddStep}
        onDeleteStep={handleDeleteStep}
        steps={taskState.steps}
      />
    );
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <Sidebar
        onStartAddTask={handleStartAddTask}
        tasks={taskState.tasks}
        onSelectTask={handleSelectTask}
        selectedTaskId={taskState.selectedTaskId}
      />
      {content}
    </main>
  );
}

export default App;
