import Expense from "../models/Expense.js";


// GET all expenses
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};


// CREATE expense
export const createExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body;

    const expense = await Expense.create({
      title,
      amount,
      category,
      user: req.user.id, // 🔥 attach user
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};


// UPDATE expense
export const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    if (!expense) {
      return res.status(404).json({ msg: "Expense not found" });
    }

    res.json(expense);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};


// DELETE expense
export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!expense) {
      return res.status(404).json({ msg: "Expense not found" });
    }

    res.json({ msg: "Expense deleted" });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};