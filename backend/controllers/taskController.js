const { Task, Notification } = require('../models');
const { Op } = require('sequelize');

// Helper function to format dates
const formatDate = (date) => {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

// Create task (supports recurring/daily tasks)
exports.createTask = async (req, res) => {
  try {
    const { title, description, date, durationMonths, isDaily } = req.body;
    const startDate = date ? new Date(date) : new Date();
    startDate.setHours(0, 0, 0, 0);

    // Calculate end date based on duration
    let endDate = null;
    if (durationMonths && durationMonths > 0) {
      endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + parseInt(durationMonths));
      endDate.setHours(23, 59, 59, 999);
    }

    // If it's a recurring daily task, create tasks for each day
    if (isDaily && durationMonths > 0) {
      const tasks = [];
      const currentDate = new Date(startDate);
      currentDate.setHours(0, 0, 0, 0);
      
      // Get all existing tasks for this title in the date range to avoid duplicates
      const existingTasks = await Task.findAll({
        where: {
          userId: req.user.id,
          title,
          date: {
            [Op.between]: [
              new Date(startDate.getTime()),
              new Date(endDate.getTime())
            ]
          }
        },
        attributes: ['date']
      });
      
      // Create a Set of existing dates for quick lookup
      const existingDates = new Set(
        existingTasks.map(t => {
          const d = new Date(t.date);
          d.setHours(0, 0, 0, 0);
          return d.getTime();
        })
      );
      
      // Create tasks for each day from start date to end date
      while (currentDate <= endDate) {
        const dateKey = currentDate.getTime();
        
        // Only create if it doesn't already exist
        if (!existingDates.has(dateKey)) {
          const taskDate = new Date(currentDate);
          taskDate.setHours(0, 0, 0, 0);
          
          tasks.push({
            userId: req.user.id,
            title,
            description: description || '',
            date: taskDate,
            endDate: endDate,
            isRecurring: true,
            status: 'pending'
          });
        }
        
        // Move to next day
        currentDate.setDate(currentDate.getDate() + 1);
      }

      // Bulk create all tasks at once
      if (tasks.length > 0) {
        await Task.bulkCreate(tasks, { ignoreDuplicates: true });
      }

      return res.status(201).json({
        message: `Created ${tasks.length} daily tasks from ${formatDate(startDate)} to ${formatDate(endDate)}`,
        tasksCreated: tasks.length,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString()
      });
    } else {
      // Single task
      const task = await Task.create({
        userId: req.user.id,
        title,
        description: description || '',
        date: startDate,
        endDate: endDate,
        isRecurring: false,
        status: 'pending'
      });

      return res.status(201).json(task);
    }
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user's tasks (with pagination for 5+ years of data)
exports.getTasks = async (req, res) => {
  try {
    const { date, status, page = 1, limit = 50, startDate, endDate } = req.query;
    const whereClause = { userId: req.user.id };

    // Support both single date and date range
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      whereClause.date = { [Op.between]: [start, end] };
    } else if (startDate && endDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      whereClause.date = { [Op.between]: [start, end] };
    }

    if (status) {
      whereClause.status = status;
    }

    const pageNum = parseInt(page);
    const limitNum = Math.min(parseInt(limit), 100); // Max 100 per page
    const offset = (pageNum - 1) * limitNum;

    // Get total count for pagination
    const totalCount = await Task.count({ where: whereClause });

    const tasks = await Task.findAll({
      where: whereClause,
      order: [['date', 'DESC'], ['createdAt', 'DESC']],
      attributes: ['id', 'userId', 'title', 'description', 'date', 'status', 'completedAt', 'createdAt', 'updatedAt'],
      limit: limitNum,
      offset: offset
    });

    res.json({
      tasks,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(totalCount / limitNum),
        totalItems: totalCount,
        itemsPerPage: limitNum,
        hasNextPage: pageNum * limitNum < totalCount,
        hasPrevPage: pageNum > 1
      }
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get today's tasks
exports.getTodayTasks = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tasks = await Task.findAll({
      where: {
        userId: req.user.id,
        date: { [Op.gte]: today, [Op.lt]: tomorrow }
      },
      order: [['createdAt', 'DESC']],
      attributes: ['id', 'userId', 'title', 'description', 'date', 'status', 'completedAt', 'createdAt', 'updatedAt']
    });

    res.json(tasks);
  } catch (error) {
    console.error('Get today tasks error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update task status
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, title, description, date } = req.body;

    const task = await Task.findOne({ where: { id: parseInt(id), userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (status !== undefined) {
      task.status = status;
      if (status === 'completed' && !task.completedAt) {
        task.completedAt = new Date();
      } else if (status === 'pending') {
        task.completedAt = null;
      }
    }

    // Update title - if title changed, update all instances of recurring tasks with same old title
    if (title !== undefined && title.trim() && title.trim() !== task.title) {
      const oldTitle = task.title;
      task.title = title.trim();
      
      // If this is a recurring task, update all other instances with the same title
      if (task.isRecurring) {
        await Task.update(
          { title: title.trim() },
          {
            where: {
              userId: req.user.id,
              title: oldTitle,
              id: { [Op.ne]: task.id } // Exclude current task
            }
          }
        );
      }
    }

    // Update description - update all instances if recurring
    if (description !== undefined) {
      const newDescription = description.trim() || '';
      task.description = newDescription;
      
      if (task.isRecurring) {
        await Task.update(
          { description: newDescription },
          {
            where: {
              userId: req.user.id,
              title: task.title,
              id: { [Op.ne]: task.id }
            }
          }
        );
      }
    }

    if (date !== undefined) task.date = new Date(date);

    await task.save();
    res.json(task);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { deleteAllRecurring } = req.query; // Optional: delete all instances if recurring

    const task = await Task.findOne({ 
      where: { id: parseInt(id), userId: req.user.id },
      attributes: ['id', 'userId', 'title', 'isRecurring']
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // If it's a recurring task and deleteAllRecurring is true, delete all instances
    if (task.isRecurring && deleteAllRecurring === 'true') {
      const deletedCount = await Task.destroy({
        where: {
          userId: req.user.id,
          title: task.title
        }
      });
      return res.json({ 
        message: `Deleted ${deletedCount} task instance(s) successfully`,
        deletedCount 
      });
    } else {
      // Delete single task
      await task.destroy();
      return res.json({ message: 'Task deleted successfully' });
    }
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user analytics (for user dashboard)
exports.getUserAnalytics = async (req, res) => {
  try {
    const { period = 'overall' } = req.query;
    const userId = req.user.id;

    let startDate, endDate, previousStartDate, previousEndDate;
    const now = new Date();

    switch (period) {
      case 'daily':
        startDate = new Date(now);
        startDate.setHours(0, 0, 0, 0);
        endDate = new Date(now);
        endDate.setHours(23, 59, 59, 999);
        // Previous day
        previousStartDate = new Date(now);
        previousStartDate.setDate(previousStartDate.getDate() - 1);
        previousStartDate.setHours(0, 0, 0, 0);
        previousEndDate = new Date(previousStartDate);
        previousEndDate.setHours(23, 59, 59, 999);
        break;
      case 'weekly':
        startDate = new Date(now);
        startDate.setDate(now.getDate() - 7);
        startDate.setHours(0, 0, 0, 0);
        endDate = new Date();
        // Previous week
        previousStartDate = new Date(startDate);
        previousStartDate.setDate(previousStartDate.getDate() - 7);
        previousEndDate = new Date(startDate);
        previousEndDate.setDate(previousEndDate.getDate() - 1);
        previousEndDate.setHours(23, 59, 59, 999);
        break;
      case 'monthly':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
        // Previous month
        previousStartDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        previousEndDate = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);
        break;
      default:
        startDate = null;
        endDate = null;
        previousStartDate = null;
        previousEndDate = null;
    }

    // Get current period tasks - Optimized for large datasets
    const whereClause = { userId };
    if (startDate && endDate) {
      whereClause.date = { [Op.between]: [startDate, endDate] };
    }

    // For overall period, limit to last 5 years for performance
    if (period === 'overall') {
      const fiveYearsAgo = new Date();
      fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5);
      fiveYearsAgo.setHours(0, 0, 0, 0);
      if (!whereClause.date) {
        whereClause.date = {};
      }
      whereClause.date[Op.gte] = fiveYearsAgo;
    }

    const tasks = await Task.findAll({ 
      where: whereClause,
      attributes: ['id', 'userId', 'title', 'description', 'date', 'status', 'completedAt', 'createdAt', 'updatedAt'],
      order: [['date', 'ASC']],
      limit: period === 'overall' ? 10000 : undefined // Limit overall to 10k tasks for performance
    });

    // Get previous period tasks for comparison - Only fetch counts, not full data
    let previousTasks = [];
    if (previousStartDate && previousEndDate) {
      previousTasks = await Task.findAll({
        where: {
          userId,
          date: { [Op.between]: [previousStartDate, previousEndDate] }
        },
        attributes: ['id', 'status', 'date', 'completedAt'],
        limit: 5000 // Limit previous period queries
      });
    }

    // Calculate basic metrics
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const pendingTasks = totalTasks - completedTasks;
    const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    // Previous period metrics for comparison
    const prevCompleted = previousTasks.filter(t => t.status === 'completed').length;
    const prevTotal = previousTasks.length;
    const prevCompletionRate = prevTotal > 0 ? (prevCompleted / prevTotal) * 100 : 0;
    const completionRateChange = completionRate - prevCompletionRate;
    const tasksChange = totalTasks - prevTotal;

    // Calculate streaks
    let currentStreak = 0;
    let bestStreak = 0;
    let tempStreak = 0;
    
    // Get completed tasks sorted by date - Optimized: Only get last 2 years for streak calculation
    const twoYearsAgo = new Date();
    twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);
    twoYearsAgo.setHours(0, 0, 0, 0);
    
    const allTasks = await Task.findAll({
      where: { 
        userId,
        date: { [Op.gte]: twoYearsAgo } // Only last 2 years for streak calculation
      },
      attributes: ['date', 'status'],
      order: [['date', 'DESC']],
      limit: 2000 // Reasonable limit for streak calculation
    });

    const completedByDate = {};
    allTasks.forEach(task => {
      const dateKey = new Date(task.date).toISOString().split('T')[0];
      if (!completedByDate[dateKey]) {
        completedByDate[dateKey] = { total: 0, completed: 0 };
      }
      completedByDate[dateKey].total++;
      if (task.status === 'completed') {
        completedByDate[dateKey].completed++;
      }
    });

    // Calculate current streak (days with all tasks completed)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let checkDate = new Date(today);
    
    while (true) {
      const dateKey = checkDate.toISOString().split('T')[0];
      const dayTasks = completedByDate[dateKey];
      if (dayTasks && dayTasks.total > 0 && dayTasks.completed === dayTasks.total) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    // Calculate best streak
    const sortedDates = Object.keys(completedByDate).sort().reverse();
    for (const dateKey of sortedDates) {
      const dayTasks = completedByDate[dateKey];
      if (dayTasks && dayTasks.total > 0 && dayTasks.completed === dayTasks.total) {
        tempStreak++;
        bestStreak = Math.max(bestStreak, tempStreak);
      } else {
        tempStreak = 0;
      }
    }

    // Calculate average tasks per day
    const uniqueDays = new Set(tasks.map(t => new Date(t.date).toISOString().split('T')[0]));
    const avgTasksPerDay = uniqueDays.size > 0 ? (totalTasks / uniqueDays.size).toFixed(1) : 0;

    // Calculate most productive day of week
    const dayOfWeekCounts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 }; // Sunday = 0
    tasks.filter(t => t.status === 'completed').forEach(task => {
      const dayOfWeek = new Date(task.date).getDay();
      dayOfWeekCounts[dayOfWeek]++;
    });
    const mostProductiveDay = Object.keys(dayOfWeekCounts).reduce((a, b) => 
      dayOfWeekCounts[a] > dayOfWeekCounts[b] ? a : b
    );
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    // Daily breakdown with completion rate per day
    const dailyData = {};
    tasks.forEach(task => {
      const dateKey = new Date(task.date).toISOString().split('T')[0];
      if (!dailyData[dateKey]) {
        dailyData[dateKey] = { completed: 0, pending: 0, total: 0, completionRate: 0 };
      }
      dailyData[dateKey].total++;
      if (task.status === 'completed') {
        dailyData[dateKey].completed++;
      } else {
        dailyData[dateKey].pending++;
      }
      dailyData[dateKey].completionRate = dailyData[dateKey].total > 0 
        ? (dailyData[dateKey].completed / dailyData[dateKey].total) * 100 
        : 0;
    });

    // Weekly data for checkbook view
    const weeklyTasks = {};
    if (period === 'weekly' || period === 'overall') {
      tasks.forEach(task => {
        const dateKey = new Date(task.date).toISOString().split('T')[0];
        if (!weeklyTasks[dateKey]) {
          weeklyTasks[dateKey] = [];
        }
        weeklyTasks[dateKey].push({
          id: task.id,
          title: task.title,
          description: task.description,
          status: task.status,
          createdAt: task.createdAt
        });
      });
    }

    res.json({
      period,
      totalTasks,
      completedTasks,
      pendingTasks,
      completionRate: Math.round(completionRate * 100) / 100,
      // New metrics
      currentStreak,
      bestStreak,
      avgTasksPerDay: parseFloat(avgTasksPerDay),
      mostProductiveDay: dayNames[parseInt(mostProductiveDay)],
      completionRateChange: Math.round(completionRateChange * 100) / 100,
      tasksChange,
      previousPeriod: {
        totalTasks: prevTotal,
        completedTasks: prevCompleted,
        completionRate: Math.round(prevCompletionRate * 100) / 100
      },
      dailyData: Object.keys(dailyData).sort().map(date => ({
        date,
        ...dailyData[date]
      })),
      weeklyTasks
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get weekly checkbook data (multiple weeks, tasks as rows)
exports.getWeeklyCheckbook = async (req, res) => {
  try {
    const { weekStart, weeksCount = 2 } = req.query;
    const userId = req.user.id;

    let startDate;
    if (weekStart) {
      startDate = new Date(weekStart);
    } else {
      startDate = new Date();
      startDate.setDate(startDate.getDate() - startDate.getDay()); // Start of week (Sunday)
    }
    startDate.setHours(0, 0, 0, 0);

    const weeks = parseInt(weeksCount) || 2;
    const totalDays = weeks * 7;
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + totalDays);
    endDate.setHours(23, 59, 59, 999);

    // Get all tasks in the date range
    const tasks = await Task.findAll({
      where: {
        userId,
        date: { [Op.between]: [startDate, endDate] }
      },
      order: [['title', 'ASC'], ['date', 'ASC']],
      attributes: ['id', 'userId', 'title', 'description', 'date', 'status', 'completedAt', 'createdAt', 'updatedAt']
    });

    // Get unique task titles (group by title)
    const uniqueTaskTitles = [...new Set(tasks.map(t => t.title))];

    // Build checkbook structure: tasks as rows, days as columns
    const checkbookData = {};
    
    // Initialize all days
    const allDays = [];
    for (let i = 0; i < totalDays; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);
      const dateKey = currentDate.toISOString().split('T')[0];
      allDays.push({
        date: currentDate,
        dateKey,
        dayName: currentDate.toLocaleDateString('en-US', { weekday: 'short' }),
        fullDate: currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      });
    }

    // For each unique task, create a row with status for each day
    uniqueTaskTitles.forEach(taskTitle => {
      const taskInstances = tasks.filter(t => t.title === taskTitle);
      const taskRow = {
        title: taskTitle,
        description: taskInstances[0]?.description || '',
        days: {}
      };

      allDays.forEach(day => {
        const taskForDay = taskInstances.find(t => {
          const taskDate = new Date(t.date).toISOString().split('T')[0];
          return taskDate === day.dateKey;
        });

        taskRow.days[day.dateKey] = taskForDay ? {
          id: taskForDay.id,
          status: taskForDay.status,
          completedAt: taskForDay.completedAt
        } : null;
      });

      checkbookData[taskTitle] = taskRow;
    });

    res.json({
      weekStart: startDate.toISOString(),
      weekEnd: endDate.toISOString(),
      weeksCount: weeks,
      days: allDays,
      tasks: checkbookData
    });
  } catch (error) {
    console.error('Get weekly checkbook error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
