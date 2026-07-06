function StudentCard(props) {
    return (
        <>
            <div>
                <h2>Student Card</h2>
                {props.data.map((student, index) => (
                    <div key={index} className="student-card" style ={{border: '1px solid black', padding: '10px', margin: '10px'}}>
                        <h2>{student.name}</h2>
                        <p>Course: {student.course}</p>
                        <p>Percentage: {student.percentage}</p>
                    </div>
                ))}
            </div>        
           
        </>
    );
}
export default StudentCard;