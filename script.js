const { useState } = React;

function App() {

    const [subject, setSubject] = useState("");
    const [examDate, setExamDate] = useState("");
    const [examTime, setExamTime] = useState("");
    const [room, setRoom] = useState("");

    const [exams, setExams] = useState([]);

    // EDIT MODE
    const [editingId, setEditingId] = useState(null);

    // SEARCH
    const [search, setSearch] = useState("");


    // ================= DASHBOARD =================

    const totalExams = exams.length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingExams = exams.filter(exam => {

        const date = new Date(exam.examDate);
        date.setHours(0, 0, 0, 0);

        return date >= today;

    }).length;


    const totalRooms = new Set(
        exams.map(exam => exam.room)
    ).size;


    // ================= GET =================

    React.useEffect(() => {

        fetch("http://localhost:8080/schedules")

            .then(response => {

                if (!response.ok) {
                    throw new Error("Failed to fetch exams");
                }

                return response.json();

            })

            .then(data => {

                setExams(data);

            })

            .catch(error => {

                console.error(
                    "Error fetching exams:",
                    error
                );

            });

    }, []);


    // ================= ADD EXAM =================

    function addExam() {

        // 1. Empty field validation
        if (
            subject.trim() === "" ||
            examDate === "" ||
            examTime === "" ||
            room.trim() === ""
        ) {

            alert("Please fill all the fields");

            return;
        }


        // 2. Past date validation
        const selectedDate = new Date(examDate);
        const currentDate = new Date();

        currentDate.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);

        if (selectedDate < currentDate) {

            alert("Exam date cannot be in the past.");

            return;
        }


        // 3. Duplicate room validation
        const duplicateExam = exams.some(exam =>
            exam.examDate === examDate &&
            exam.examTime === examTime &&
            exam.room.trim().toLowerCase() === room.trim().toLowerCase()
        );


        if (duplicateExam) {

            alert(
                "This room is already booked for this date and time."
            );

            return;
        }


        // 4. Create new exam
        const newExam = {

            subject: subject.trim(),
            examDate: examDate,
            examTime: examTime,
            room: room.trim()

        };


        // 5. Send data to backend
        fetch(
            "http://localhost:8080/schedules",
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(newExam)

            }
        )

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to add exam");
            }

            return response.json();

        })

        .then(data => {

            setExams([
                ...exams,
                data
            ]);

            setSubject("");
            setExamDate("");
            setExamTime("");
            setRoom("");

            alert("Exam added successfully!");

        })

        .catch(error => {

            console.error("Error:", error);

            alert("Failed to add exam");

        });

    }


    // ================= EDIT EXAM =================

    function editExam(exam) {

        setEditingId(exam.id);

        setSubject(exam.subject);
        setExamDate(exam.examDate);
        setExamTime(exam.examTime);
        setRoom(exam.room);

        window.scrollTo({
            top: 300,
            behavior: "smooth"
        });

    }


    // ================= UPDATE EXAM =================

    function updateExam() {

        if (
            subject.trim() === "" ||
            examDate === "" ||
            examTime === "" ||
            room.trim() === ""
        ) {

            alert("Please fill all the fields");

            return;
        }


        const updatedExam = {

            subject: subject.trim(),
            examDate: examDate,
            examTime: examTime,
            room: room.trim()

        };


        fetch(
            `http://localhost:8080/schedules/${editingId}`,
            {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(updatedExam)

            }
        )

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to update exam");
            }

            return response.json();

        })

        .then(data => {

            setExams(

                exams.map(exam =>
                    exam.id === editingId
                        ? data
                        : exam
                )

            );

            setSubject("");
            setExamDate("");
            setExamTime("");
            setRoom("");

            setEditingId(null);

            alert("Exam updated successfully!");

        })

        .catch(error => {

            console.error("Error:", error);

            alert("Failed to update exam");

        });

    }


    // ================= CANCEL EDIT =================

    function cancelEdit() {

        setSubject("");
        setExamDate("");
        setExamTime("");
        setRoom("");

        setEditingId(null);

    }


    // ================= DELETE =================

    function deleteExam(id) {

        if (
            !confirm(
                "Are you sure you want to delete this exam?"
            )
        ) {
            return;
        }


        fetch(
            `http://localhost:8080/schedules/${id}`,
            {
                method: "DELETE"
            }
        )

        .then(response => {

            if (!response.ok) {
                throw new Error(
                    "Failed to delete exam"
                );
            }


            setExams(
                exams.filter(
                    exam => exam.id !== id
                )
            );


            alert(
                "Exam deleted successfully!"
            );

        })

        .catch(error => {

            console.error("Error:", error);

            alert("Failed to delete exam");

        });

    }


    // ================= SEARCH =================

    const filteredExams = exams.filter(exam => {

        const searchText =
            search.toLowerCase().trim();

        return (

            exam.subject
                .toLowerCase()
                .includes(searchText)

            ||

            exam.room
                .toLowerCase()
                .includes(searchText)

            ||

            exam.examDate
                .toLowerCase()
                .includes(searchText)

        );

    });


    // ================= HTML =================

    return (

        <div>


            {/* HEADER */}

            <header className="header">

                <h2>
                    📚 Exam Schedule
                </h2>

                <span>
                    Management System
                </span>

            </header>


            <main className="container">


                {/* DASHBOARD */}

                <div className="dashboard">


                    <div className="dashboard-card exams-card">

                        <div className="dashboard-icon">
                            📚
                        </div>

                        <div>

                            <p>
                                Total Exams
                            </p>

                            <h2>
                                {totalExams}
                            </h2>

                        </div>

                    </div>


                    <div className="dashboard-card upcoming-card">

                        <div className="dashboard-icon">
                            ⏰
                        </div>

                        <div>

                            <p>
                                Upcoming Exams
                            </p>

                            <h2>
                                {upcomingExams}
                            </h2>

                        </div>

                    </div>


                    <div className="dashboard-card rooms-card">

                        <div className="dashboard-icon">
                            🏫
                        </div>

                        <div>

                            <p>
                                Exam Rooms
                            </p>

                            <h2>
                                {totalRooms}
                            </h2>

                        </div>

                    </div>


                </div>


                {/* TITLE */}

                <div className="title">

                    <h1>
                        Exam Schedule Management System
                    </h1>

                    <p>
                        Manage your examination timetable easily
                    </p>

                </div>


                {/* FORM */}

                <div className="form-card">

                    <h2>

                        {editingId === null
                            ? "➕ Add New Exam"
                            : "✏️ Edit Exam"
                        }

                    </h2>


                    <div className="form-grid">


                        <div className="form-group">

                            <label>
                                Subject
                            </label>

                            <input
                                type="text"
                                placeholder="Enter subject"
                                value={subject}
                                onChange={(e) =>
                                    setSubject(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                Exam Date
                            </label>

                            <input
                                type="date"
                                value={examDate}
                                onChange={(e) =>
                                    setExamDate(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                Exam Time
                            </label>

                            <input
                                type="time"
                                value={examTime}
                                onChange={(e) =>
                                    setExamTime(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                Exam Room
                            </label>

                            <input
                                type="text"
                                placeholder="Example: A101"
                                value={room}
                                onChange={(e) =>
                                    setRoom(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                    </div>


                    {/* BUTTON */}

                    {editingId === null ? (

                        <button
                            className="add-btn"
                            onClick={addExam}
                        >
                            ➕ Add Exam
                        </button>

                    ) : (

                        <>

                            <button
                                className="add-btn"
                                onClick={updateExam}
                            >
                                💾 Update Exam
                            </button>


                            <button
                                className="cancel-btn"
                                onClick={cancelEdit}
                            >
                                ❌ Cancel
                            </button>

                        </>

                    )}


                </div>


                {/* TABLE CARD */}

                <div className="table-card">


                    <div className="table-header">

                        <h2>
                            📅 Exam Schedule
                        </h2>


                        {/* SEARCH */}

                        <input
                            type="text"
                            className="search-box"
                            placeholder="🔍 Search subject, room or date..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                        />

                    </div>


                    {filteredExams.length === 0 ? (

                        <p className="empty">

                            {search !== ""
                                ? "🔍 No matching exams found."
                                : "No exams added yet."
                            }

                        </p>

                    ) : (

                        <table>

                            <thead>

                                <tr>

                                    <th>
                                        ID
                                    </th>

                                    <th>
                                        Subject
                                    </th>

                                    <th>
                                        Date
                                    </th>

                                    <th>
                                        Time
                                    </th>

                                    <th>
                                        Room
                                    </th>

                                    <th>
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredExams.map(
                                    (exam, index) => (

                                        <tr
                                            key={exam.id}
                                        >

                                            <td>
                                                {index + 1}
                                            </td>

                                            <td>
                                                {exam.subject}
                                            </td>

                                            <td>
                                                {exam.examDate}
                                            </td>

                                            <td>
                                                {exam.examTime}
                                            </td>

                                            <td>
                                                {exam.room}
                                            </td>


                                            <td>


                                                {/* EDIT */}

                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        editExam(
                                                            exam
                                                        )
                                                    }
                                                >
                                                    ✏️ Edit
                                                </button>


                                                {/* DELETE */}

                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        deleteExam(
                                                            exam.id
                                                        )
                                                    }
                                                >
                                                    🗑️ Delete
                                                </button>


                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    )}

                </div>


            </main>

        </div>

    );

}


ReactDOM
    .createRoot(
        document.getElementById("root")
    )
    .render(
        <App />
    );