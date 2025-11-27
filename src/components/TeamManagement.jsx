import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Box,
  Avatar,
  Typography,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { addMember, removeMember } from '../redux/slices/teamSlice';
import DeleteIcon from '@mui/icons-material/Delete';

const TeamManagement = ({ teamId }) => {
  const dispatch = useDispatch();
  const [openDialog, setOpenDialog] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    role: '',
  });

  const team = useSelector((state) =>
    state.team.teams.find((t) => t.id === teamId)
  );

  const handleAddMember = () => {
    if (newMember.name && newMember.email && newMember.role) {
      const member = {
        id: Math.random().toString(),
        ...newMember,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newMember.name}`,
        status: 'active',
        joinDate: new Date().toISOString().split('T')[0],
      };
      dispatch(addMember({ teamId, member }));
      setNewMember({ name: '', email: '', role: '' });
      setOpenDialog(false);
    }
  };

  const handleRemoveMember = (memberId) => {
    dispatch(removeMember({ teamId, memberId }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'away':
        return 'warning';
      case 'offline':
        return 'default';
      default:
        return 'default';
    }
  };

  return (
    <Card sx={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '8px' }}>
      <CardHeader
        title={team?.name || 'Team'}
        action={
          <Button
            variant="contained"
            size="small"
            onClick={() => setOpenDialog(true)}
            sx={{
              backgroundColor: '#3b82f6',
            }}
          >
            Add
          </Button>
        }
        sx={{ backgroundColor: '#f9fafb' }}
      />

      <CardContent>
        <TableContainer component={Paper} sx={{ borderRadius: '6px', boxShadow: 'none', border: '1px solid #e5e7eb' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ background: '#f9fafb' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>Member</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Role</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="right">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {team?.members.map((member) => (
                <TableRow
                  key={member.id}
                  sx={{
                    '&:hover': { backgroundColor: '#f9f9f9' },
                    transition: 'background-color 0.2s',
                  }}
                >
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar src={member.avatar} alt={member.name} sx={{ width: 32, height: 32 }} />
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {member.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                          {member.email}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip label={member.role} variant="outlined" size="small" />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={member.status}
                      color={getStatusColor(member.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleRemoveMember(member.id)}
                      size="small"
                    >
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Team Member</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            fullWidth
            label="Name"
            value={newMember.name}
            onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={newMember.email}
            onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Role"
            value={newMember.role}
            onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
            margin="normal"
            variant="outlined"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            onClick={handleAddMember}
            variant="contained"
            sx={{ backgroundColor: '#3b82f6' }}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};

export default TeamManagement;
