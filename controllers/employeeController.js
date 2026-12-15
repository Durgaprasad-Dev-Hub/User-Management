const Employee = require('../models/Employee')

const addEmployee = async (req, res) => {
  try {
    const {name, email, department, salary, experience} = req.body

    if (
      name === undefined ||
      name === '' ||
      email === undefined ||
      email === '' ||
      department === undefined ||
      department === '' ||
      salary === undefined ||
      salary === null ||
      experience === undefined ||
      experience === null
    ) {
      return res.status(400).json({message: 'Missing required fields'})
    }

    const allowedDepartments = ['IT', 'HR', 'Finance', 'Marketing']
    if (!allowedDepartments.includes(department)) {
      return res.status(400).json({message: 'Invalid department'})
    }

    if (typeof salary !== 'number' || Number.isNaN(salary) || salary < 20000) {
      return res.status(400).json({message: 'Salary must be at least 20000'})
    }

    let position = 'Junior'
    if (experience >= 2 && experience <= 5) {
      position = 'Mid-level'
    } else if (experience > 5) {
      position = 'Senior'
    }

    const newEmployee = new Employee({
      name,
      email,
      department,
      salary,
      experience,
      position,
    })

    const savedEmployee = await newEmployee.save()
    return res.status(201).json(savedEmployee)
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({message: 'Email already exists'})
    }
    return res.status(500).json({message: error.message})
  }
}

module.exports = {addEmployee}
