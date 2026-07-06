import React from 'react';

export default function EmployeeCard(props) {
    return (
        <>
            <ul>
                {props.skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                ))}
            </ul>

            <h1>

                {props.employee.name}

            </h1>

            <button onClick={props.greet}>Click</button>
        </>
    )
}
