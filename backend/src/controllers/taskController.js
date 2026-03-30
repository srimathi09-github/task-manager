const Task = require('../models/Task');
const { taskSchema } = require('../validations/taskValidation');


// @desc Create Task
// @route POST /api/v1/tasks
exports.createTask = async (req, res, next) => {
  try {
    // ✅ Validate input
    const { error } = taskSchema.validate(req.body);
    if (error) {
      const err = new Error(error.details[0].message);
      err.statusCode = 400;
      return next(err);
    }

    const task = await Task.create({
      title: req.body.title,
      completed: req.body.completed || false,
      user: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Task created",
      data: task
    });

  } catch (err) {
    next(err);
  }
};


// @desc Get all tasks (only user's tasks)
// @route GET /api/v1/tasks
exports.getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });

  } catch (err) {
    next(err);
  }
};


// @desc Get single task
// @route GET /api/v1/tasks/:id
exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      const err = new Error("Task not found");
      err.statusCode = 404;
      return next(err);
    }

    // 🔥 IMPORTANT: Ownership check
    if (task.user.toString() !== req.user.id) {
      const err = new Error("Unauthorized access");
      err.statusCode = 403;
      return next(err);
    }

    res.status(200).json({
      success: true,
      data: task
    });

  } catch (err) {
    next(err);
  }
};


// @desc Update task
// @route PUT /api/v1/tasks/:id
exports.updateTask = async (req, res, next) => {
  try {
    // ✅ Validate input
    const { error } = taskSchema.validate(req.body);
    if (error) {
      const err = new Error(error.details[0].message);
      err.statusCode = 400;
      return next(err);
    }

    let task = await Task.findById(req.params.id);

    if (!task) {
      const err = new Error("Task not found");
      err.statusCode = 404;
      return next(err);
    }

    // 🔥 Ownership check
    if (task.user.toString() !== req.user.id) {
      const err = new Error("Unauthorized access");
      err.statusCode = 403;
      return next(err);
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: "Task updated",
      data: task
    });

  } catch (err) {
    next(err);
  }
};


// @desc Delete task
// @route DELETE /api/v1/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      const err = new Error("Task not found");
      err.statusCode = 404;
      return next(err);
    }

    // 🔥 Ownership check
    if (task.user.toString() !== req.user.id) {
      const err = new Error("Unauthorized access");
      err.statusCode = 403;
      return next(err);
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: "Task deleted"
    });

  } catch (err) {
    next(err);
  }
};