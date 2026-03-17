import React from 'react';
import { Checkbox } from 'antd';


export const TaskTodo = (props) => {
    return (
        <div key={props.id} style={{display: 'flex',  background: '#fff', width: '800px', padding: 20, justifyContent: 'space-between', alignItems: 'center', color: '#000', borderRadius: 10, marginBottom: 20}}>
            <Checkbox />
            <p value={props.value} status={props.status} style={{lineHeight: 0, fontWeight: 500, fontSize: 18}}>{props.value}</p>
            <button  onClick={() => props.removeTask(props.id)} style={{padding: 15, cursor: 'pointer', backgroundColor: '#d51010c9', color: '#fff', border: 0, fontWeight: 700, borderRadius: 10, boxShadow: '#0000006a 0 5px 5px 1px'}}>Delete Task</button>
        </div>
    )
}   