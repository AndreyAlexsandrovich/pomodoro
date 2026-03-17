import { Layout } from 'antd'
import { CountDown } from '../countDown'
import { TodoList } from '../TodoList';
import { useState } from 'react'
import { TaskTodo } from '../task';





export const AppContent = () => {
    const [tasks, setTask] = useState([])
    const [todo, setTodo] = useState('')


    function addTask() {
        let todoTask = {
            id: Math.random(),
            value: todo,
            status: false,
        }
        let newTasks = [todoTask, ...tasks]
        setTask(newTasks)
        setTodo('')
    }

    function removeTask(id) {
            let remove =  tasks.filter(e => e.id !== id)
            setTask(remove)
    }



    const contentStyle = {
        textAlign: 'center',
        minHeight: 'calc(100vh - 60px)',
        lineHeight: '120px',
        color: '#fff',
        backgroundColor: '#9c1414',
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'center'
    };


    const taskTodoRender = tasks.map(e => <TaskTodo key={e.id} value={e.value} status={e.status} id={e.id} removeTask={removeTask} />)

    return (
        <Layout.Content style={contentStyle}>
            <CountDown />
            <TodoList addTask={addTask} todo={todo} setTodo={setTodo} />
            {taskTodoRender}
        </Layout.Content>
    )
}