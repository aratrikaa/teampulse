import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { assignTask } from '../redux/slices/membersSlice';
import './TaskForm.css';

const TaskForm = () => {
  const dispatch = useDispatch();
  const members = useSelector(state => state.members.members);
  const [formData, setFormData] = useState({
    memberId: '',
    title: '',
    dueDate: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.memberId && formData.title && formData.dueDate) {
      dispatch(assignTask(formData));
      setFormData({ memberId: '', title: '', dueDate: '' });
      alert('Task assigned successfully!');
    } else {
      alert('Please fill in all fields');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>Assign New Task</h3>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="memberId">Select Member</label>
          <select
            id="memberId"
            name="memberId"
            value={formData.memberId}
            onChange={handleChange}
            required
          >
            <option value="">Choose a member...</option>
            {members.map(member => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="title">Task Title</label>
          <input
            id="title"
            type="text"
            name="title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due Date</label>
          <input
            id="dueDate"
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <button type="submit" className="submit-btn">
        📌 Assign Task
      </button>
    </form>
  );
};

export default TaskForm;
