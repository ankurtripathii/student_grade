
import React, { Component } from "react";
import StudentItem from "./StudentItem";

class StudentList extends Component {
  render() {
    return (
      <div>
        {this.props.students.map((student) => (
          <StudentItem
            key={student.id}
            student={student}
            updateGrade={this.props.updateGrade}
            removeStudent={this.props.removeStudent}
          />
        ))}
      </div>
    );
  }
}

export default StudentList;
