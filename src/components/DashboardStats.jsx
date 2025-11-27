import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  Box,
  Typography,
  LinearProgress,
  Chip,
} from '@mui/material';
import { useSelector } from 'react-redux';
import AssignmentIcon from '@mui/icons-material/Assignment';
import GroupIcon from '@mui/icons-material/Group';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

const DashboardStats = () => {
  const teams = useSelector((state) => state.team.teams);
  const tasks = useSelector((state) => state.team.tasks);
  const projects = useSelector((state) => state.team.projects);

  const stats = [
    {
      title: 'Total Teams',
      value: teams.length,
      icon: <GroupIcon sx={{ fontSize: 32 }} />,
      bg: '#dbeafe',
      color: '#1e40af',
    },
    {
      title: 'Total Tasks',
      value: tasks.length,
      icon: <AssignmentIcon sx={{ fontSize: 32 }} />,
      bg: '#fce7f3',
      color: '#be185d',
    },
    {
      title: 'Active Projects',
      value: projects.filter((p) => p.status === 'in-progress').length,
      icon: <TaskAltIcon sx={{ fontSize: 32 }} />,
      bg: '#d1fae5',
      color: '#065f46',
    },
  ];

  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const completionRate = tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;

  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {stats.map((stat, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card
            sx={{
              height: '100%',
              backgroundColor: stat.bg,
              borderRadius: '8px',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ color: stat.color }}>{stat.icon}</Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    {stat.title}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: stat.color }}>
                    {stat.value}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}

      <Grid item xs={12}>
        <Card sx={{ borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
          <CardHeader
            title="Completion Rate"
            sx={{ backgroundColor: '#f9fafb' }}
          />
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ flex: 1 }}>
                <LinearProgress
                  variant="determinate"
                  value={completionRate}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#e5e7eb',
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: '#3b82f6',
                    },
                  }}
                />
              </Box>
              <Chip
                label={`${completionRate.toFixed(0)}%`}
                size="small"
                sx={{
                  fontWeight: 'bold',
                  backgroundColor: '#dbeafe',
                  color: '#1e40af',
                }}
              />
            </Box>
            <Typography variant="caption" sx={{ color: '#9ca3af', mt: 1, display: 'block' }}>
              {completedTasks} of {tasks.length} tasks completed
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default DashboardStats;
