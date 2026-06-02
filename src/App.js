
import React, { Component } from "react";
import StudentList from "./StudentList";
import StudentForm from "./StudentForm";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      students: [],
      filterPassed: false
    };
  }

  componentDidMount() {
    console.log("App mounted");
    this.setState({
      students: [
        { id: 1, name: "Ankit", grade: 80 },
        { id: 2, name: "Priya", grade: 45 },
        { id: 3, name: "Rahul", grade: 65 }
      ]
    });
  }

  componentDidUpdate() {
    console.log("State updated");
  }

  componentWillUnmount() {
    console.log("App unmounted");
  }

  addStudent = (student) => {
    this.setState({
      students: [...this.state.students, student]
    });
  };

  updateGrade = (id, grade) => {
    if (grade < 0 || grade > 100) return alert("Grade must be 0-100");

    this.setState({
      students: this.state.students.map((s) =>
        s.id === id ? { ...s, grade: Number(grade) } : s
      )
    });
  };

  removeStudent = (id) => {
    this.setState({
      students: this.state.students.filter((s) => s.id !== id)
    });
  };

  sortStudents = () => {
    this.setState({
      students: [...this.state.students].sort((a, b) => b.grade - a.grade)
    });
  };

  render() {
    const students = this.state.filterPassed
      ? this.state.students.filter((s) => s.grade >= 50)
      : this.state.students;

    return (
      <div className="container">
        <h1>Student Grade Tracker</h1>

        <StudentForm addStudent={this.addStudent} />

        <button onClick={() => this.setState({ filterPassed: !this.state.filterPassed })}>
          Toggle Passed Filter
        </button>

        <button onClick={this.sortStudents}>Sort by Grade</button>

        <StudentList
          students={students}
          updateGrade={this.updateGrade}
          removeStudent={this.removeStudent}
        />
      </div>
    );
  }
}

export default App;
