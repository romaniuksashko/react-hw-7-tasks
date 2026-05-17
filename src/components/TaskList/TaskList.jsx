import { Component } from "react";
import { nanoid } from 'nanoid';

import { Adding } from "./TaskList.style";
import { Input } from "./TaskList.style";
import { Button } from "./TaskList.style";

import { Cell } from "./TaskList.style";
import { HeadCell } from "./TaskList.style";


class TaskList extends Component {
  state = {
    inputText: "",
    tasks: [{
      id: nanoid(2),
      text: "Піти в кінотеатр"
    }, {
      id: nanoid(2),
      text: "Зробити домашнє"
    }, {
      id: nanoid(2),
      text: "Прочитати книгу"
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
    const { inputText, tasks } = this.state;

    return (
      <>
        <Adding>
          <Input
            type="text"
            value={inputText}
            onChange={this.handleInput}
            placeholder="Напишіть своє завдання"
          />
          <Button type="button" onClick={this.handleAdd}>Додати</Button>          
        </Adding>

        <table>
          <thead>
            <tr>
              <HeadCell>Id</HeadCell>
              <HeadCell>Завдання</HeadCell>
              <HeadCell>Дії</HeadCell>
            </tr>
          </thead>
          <tbody>
          {tasks.map(({ id, text }) => {
            return (
                <tr key={id}>
                  <Cell>{id}</Cell>
                  <Cell>{text}</Cell>
                  <Cell><button type="button" onClick={() => this.handleDelete(id)}>Видалити</button></Cell>
                </tr>
              );
            })}
          </tbody>
        </table>
      </>
    );
  }
}

export default TaskList;