
import React, { Component } from "react";

class StudentForm extends Component {
  state = { name: "", grade: "" };

  handleSubmit = (e) => {
    e.preventDefault();

    if (!this.state.name || this.state.grade === "") {
      return alert("All fields required");
    }

    this.props.addStudent({
      id: Date.now(),
      name: this.state.name,
      grade: Number(this.state.grade)
    });

    this.setState({ name: "", grade: "" });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          placeholder="Student Name"
          value={this.state.name}
          onChange={(e) => this.setState({ name: e.target.value })}
        />

        <input
          type="number"
          placeholder="Grade"
          value={this.state.grade}
          onChange={(e) => this.setState({ grade: e.target.value })}
        />

        <button type="submit">Add Student</button>
      </form>
    );
  }
}

export default StudentForm;
