function StudentList({ students, onEdit, onDelete, hasSearch }) {
    if (students.length === 0) {
        return (
            <p className="status">
                {hasSearch
                    ? "No students match your search."
                    : "No students added yet."}
            </p>
        );
    }

    return (
        <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Branch</th>
                        <th>Semester</th>
                        <th>Mobile</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.branch}</td>
                            <td>{student.semester}</td>
                            <td>{student.mobile}</td>
                            <td>
                                <div className="action-buttons">
                                    <button
                                        type="button"
                                        className="edit-btn"
                                        onClick={() => onEdit(student)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-btn"
                                        onClick={() => onDelete(student.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default StudentList;
