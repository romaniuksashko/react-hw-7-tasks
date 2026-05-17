import { Component } from "react";
import { nanoid } from 'nanoid';

class TaskList extends Component {
  state = {
    inputText: "",
    tasks: [{
      id: nanoid(2),
      text: "Go to the cinema"
    }, {
      id: nanoid(2),
      text: "Do homework"
    }, {
      id: nanoid(2),
      text: "Read a book"
    }]
  }

  handleDelete = (taskId) => {
    this.setState({
      tasks: this.state.tasks.filter(({id}) => id !== taskId)
    })
  }

  handleInput = (event) => {
    this.setState({
      inputText: event.target.value
    })
  }

  handleAdd = () => {
    if (this.state.inputText === "") {
      return;
    } else {
      const newTask = {
        id: nanoid(2),
        text: this.state.inputText
      }

      this.setState({
        tasks: [...this.state.tasks, newTask],
        inputText: ""
      })
    }
  }

  render() {
    return (
      <>
        <input
          type="text"
          value={this.state.inputText}
          onChange={this.handleInput}
        />
        <button type="button" onClick={this.handleAdd}>Додати</button>
        <ul>
          {this.state.tasks.map(({ id, text }) => {
            return (
              <li key={id}>
                <p>{id}</p>
                <p>{text}</p>
                <button type="button" onClick={() => this.handleDelete(id)}>
                  Видалити
                </button>
              </li>
            );
          })}
        </ul>
      </>
    );
  }
}

export default TaskList;