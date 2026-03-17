import React from 'react';
import { Input, Button } from 'antd';

export const TodoList = (props) => {
    return (
        <div stye={{display: 'flex', flexDIrection: 'row' }}>
            <Input placeholder="write a task" style={{ width: 700, marginTop: 30, padding: 10, marginRight: 10 }} onChange={e => props.setTodo(e.target.value)}/>
            <Button onClick={() => props.addTask()}  style={{padding: 20, backgroundColor: '#c51111',  border: 0, boxShadow: '#7a0d0d88 0px 5px 1px 0px', color: '#fff', fontWeight: 700}}>
                Add tasks
            </Button>
        </div>
    )
}