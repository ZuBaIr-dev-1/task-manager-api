const Task = require("../models/Task");

// CREATE TASK
exports.createTask = async (req, res, next) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    if (
      req.body.completed !== undefined &&
      typeof req.body.completed !== "boolean"
    ) {
      return res.status(400).json({
        message: "Completed must be true or false",
      });
    }

    const allowedFields = ["title", "completed"];

    const hasUnexpectedField = Object.keys(req.body).some(
      (field) => !allowedFields.includes(field),
    );

    if (hasUnexpectedField) {
      return res.status(400).json({
        message: "Unexpected field provided",
      });
    }

    const task = await Task.create({
      title: req.body.title,
      completed: req.body.completed,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Task created successfully",
      task: task,
    });
  } catch (err) {
    next(err);
  }
};

// GET ALL TASKS
exports.getAllTasks = async (req, res, next) => {
  try {
    const filter = {
      user: req.user.id,
    };

    if (req.query.completed) {
      filter.completed = req.query.completed === "true";
    }

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const totalTasks = await Task.countDocuments(filter);
    const totalPages = Math.ceil(totalTasks / limit);

    const tasks = await Task.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      status: "success",
      results: tasks.length,
      currentPage: page,
      totalPages: totalPages,
      data: {
        tasks: tasks,
      },
    });
  } catch (err) {
    next(err);
  }
};


// GET TASK BY ID
exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      const err = new Error("Task not found");
      err.statusCode = 404;
      return next(err);
    }

    res.status(200).json({
      status: "success",
      data: {
        task: task,
      },
    });
  } catch (err) {
    next(err);
  }
};

// UPDATE TASK
exports.updateTask = async (req, res, next) => {
  try {
    if (
      req.body.completed !== undefined &&
      typeof req.body.completed !== "boolean"
    ) {
      return res.status(400).json({
        message: "Completed must be true or false",
      });
    }

    const allowedFields = ["title", "completed"];

    const hasUnexpectedField = Object.keys(req.body).some(
      (field) => !allowedFields.includes(field),
    );

    if (hasUnexpectedField) {
      return res.status(400).json({
        message: "Unexpected field provided",
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        title: req.body.title,
        completed: req.body.completed,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!task) {
      const err = new Error("Task not found");
      err.statusCode = 404;
      return next(err);
    }

    res.status(200).json({
      status: "success",
      data: {
        task: task,
      },
    });
  } catch (err) {
    next(err);
  }
};

// PATCH TASK
exports.patchTask = async (req, res, next) => {
  try {
    if (
      req.body.completed !== undefined &&
      typeof req.body.completed !== "boolean"
    ) {
      return res.status(400).json({
        message: "Completed must be true or false",
      });
    }

    const allowedFields = ["title", "completed"];

    const hasUnexpectedField = Object.keys(req.body).some(
      (field) => !allowedFields.includes(field),
    );

    if (hasUnexpectedField) {
      return res.status(400).json({
        message: "Unexpected field provided",
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!task) {
      const err = new Error("Task not found");
      err.statusCode = 404;
      return next(err);
    }

    res.status(200).json({
      status: "success",
      data: {
        task: task,
      },
    });
  } catch (err) {
    next(err);
  }
};

// DELETE TASK
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      const err = new Error("Task not found");
      err.statusCode = 404;
      return next(err);
    }

    res.status(200).json({
      status: "success",
      message: "Task deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

