const Todo = require("../models/Todos");

exports.createTodo = (req, res) => {
  const todo = new Todo({ text: req.body.text });

  todo
    .save()
    .then((data) => res.json(data))
    .catch((err) => res.status(500).json(err));
};

exports.getTodos = (req, res) => {
  Todo.find()
    .then((data) => res.json(data))
    .catch((err) => res.status(500).json(err));
};

exports.updateTodo = (req, res) => {
  Todo.findByIdAndUpdate(
    req.params.id,
    { text: req.body.text },
    { new: true }
  )
    .then((data) => res.json(data))
    .catch((err) => res.status(500).json(err));
};

exports.deleteTodo = (req, res) => {
  Todo.findByIdAndDelete(req.params.id)
    .then(() => res.json({ message: "Todo deleted" }))
    .catch((err) => res.status(500).json(err));
};
