function EmployeeId(props) {
    return (
        <>
            {props.info.map((employee) => (
                <div key={employee.id}>
                    <p>Employee ID: {employee.id}</p>
                    <p>Name: {employee.name}</p>
                    <p>Designation: {employee.designation}</p>
                    <p>Experience: {employee.experience}</p>
                    <p>Skills: {employee.skills.join(", ")}</p>
                </div>
            )
            )
            }
        </>
    )
}


export default EmployeeId;