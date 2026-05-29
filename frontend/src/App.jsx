import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AppBar, Toolbar, Typography, Button, IconButton, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Select, MenuItem, FormControl, InputLabel, Card, CardContent,
  Chip, Box, Container, Paper, LinearProgress, Snackbar, Alert, Tooltip, Stack, Divider, Link
} from '@mui/material'
import {
  Add as AddIcon, Delete as DeleteIcon, DragIndicator as DragIcon,
  ViewKanban as KanbanIcon, GitHub as GitHubIcon, LinkedIn as LinkedInIcon,
  Instagram as InstagramIcon, Code as CodeIcon, Language as GlobeIcon
} from '@mui/icons-material'
import axios from 'axios'

const COLUMNS = ['TODO', 'IN_PROGRESS', 'REVIEW', 'DONE']
const COLUMN_LABELS = { TODO: 'To Do', IN_PROGRESS: 'In Progress', REVIEW: 'Review', DONE: 'Done' }
const COLUMN_BORDER = { TODO: '#64748b', IN_PROGRESS: '#3b82f6', REVIEW: '#eab308', DONE: '#22c55e' }
const PRIORITY_COLOR = { CRITICAL: 'error', HIGH: 'warning', MEDIUM: 'primary', LOW: 'default' }

export default function App() {
  const [tasks, setTasks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', priority: 'MEDIUM', assignee: '', status: 'TODO' })
  const [draggedTask, setDraggedTask] = useState(null)
  const [dragOverCol, setDragOverCol] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'error') => {
    setToast({ message, type })
  }

  const fetchTasks = async () => {
    try { const { data } = await axios.get('/api/tasks'); setTasks(data) }
    catch (e) { console.error(e) }
  }

  useEffect(() => { fetchTasks() }, [])

  const addTask = async (e) => {
    e.preventDefault()
    if (!form.title) return
    await axios.post('/api/tasks', form)
    setForm({ title: '', description: '', priority: 'MEDIUM', assignee: '', status: 'TODO' })
    setShowForm(false)
    fetchTasks()
  }

  const moveTask = async (id, newStatus) => {
    try {
      await axios.patch(`/api/tasks/${id}/status`, { status: newStatus })
      fetchTasks()
    } catch (e) {
      const msg = e.response?.data?.error || 'Failed to move task'
      showToast(msg)
      fetchTasks()
    }
  }

  const deleteTask = async (id) => {
    await axios.delete(`/api/tasks/${id}`)
    fetchTasks()
  }

  const handleDragStart = (e, task) => {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', task.id)
  }

  const handleDragOver = (e, col) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverCol(col)
  }

  const handleDragLeave = () => setDragOverCol(null)

  const handleDrop = (e, col) => {
    e.preventDefault()
    setDragOverCol(null)
    if (draggedTask && draggedTask.status !== col) {
      moveTask(draggedTask.id, col)
    }
    setDraggedTask(null)
  }

  const handleDragEnd = () => {
    setDraggedTask(null)
    setDragOverCol(null)
  }

  const tasksByCol = COLUMNS.reduce((acc, col) => {
    acc[col] = tasks.filter(t => t.status === col)
    return acc
  }, {})

  const total = tasks.length
  const done = tasks.filter(t => t.status === 'DONE').length
  const progress = total > 0 ? Math.round((done / total) * 100) : 0

  const socialLinks = [
    { href: 'https://github.com/Rishk3', icon: <GitHubIcon sx={{ fontSize: 16 }} />, label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/Rishk3', icon: <LinkedInIcon sx={{ fontSize: 16 }} />, label: 'LinkedIn' },
    { href: 'https://www.instagram.com/rishky_an/', icon: <InstagramIcon sx={{ fontSize: 16 }} />, label: 'Instagram' },
    { href: 'https://leetcode.com/u/Rishk3', icon: <CodeIcon sx={{ fontSize: 16 }} />, label: 'LeetCode' },
    { href: 'https://rishkzone.netlify.app/', icon: <GlobeIcon sx={{ fontSize: 16 }} />, label: 'Portfolio' },
  ]

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      {/* Header */}
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'rgba(2,6,23,0.8)', backdropFilter: 'blur(16px)', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar sx={{ maxWidth: 1280, width: '100%', mx: 'auto', px: { xs: 2, md: 3 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
            <Box sx={{ width: 36, height: 36, bgcolor: 'primary.main', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <KanbanIcon sx={{ fontSize: 18, color: 'white' }} />
            </Box>
            <Typography variant="h6" fontWeight={700}>
              Task<Box component="span" sx={{ color: 'primary.main' }}>Forge</Box>
            </Typography>
          </Box>

          <Stack direction="row" alignItems="center" spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <Typography variant="caption" color="text.secondary">{done}/{total} done</Typography>
              <Box sx={{ width: 96 }}>
                <LinearProgress variant="determinate" value={progress} sx={{ height: 6, borderRadius: 3, bgcolor: 'rgba(30,41,59,1)', '& .MuiLinearProgress-bar': { borderRadius: 3 } }} />
              </Box>
              <Typography variant="caption" color="primary" fontFamily="monospace">{progress}%</Typography>
            </Stack>
            <Button variant="contained" startIcon={<AddIcon />} size="small" onClick={() => setShowForm(true)}>
              New Task
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* New Task Dialog */}
      <Dialog open={showForm} onClose={() => setShowForm(false)} maxWidth="sm" fullWidth
        PaperProps={{ sx: { bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' } }}>
        <form onSubmit={addTask}>
          <DialogTitle sx={{ fontWeight: 600 }}>New Task</DialogTitle>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField label="Task title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                fullWidth size="small" autoFocus />
              <TextField label="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                fullWidth size="small" multiline rows={3} />
              <Stack direction="row" spacing={2}>
                <FormControl size="small" fullWidth>
                  <InputLabel>Priority</InputLabel>
                  <Select value={form.priority} label="Priority" onChange={e => setForm({ ...form, priority: e.target.value })}>
                    <MenuItem value="CRITICAL">Critical</MenuItem>
                    <MenuItem value="HIGH">High</MenuItem>
                    <MenuItem value="MEDIUM">Medium</MenuItem>
                    <MenuItem value="LOW">Low</MenuItem>
                  </Select>
                </FormControl>
                <TextField label="Assignee" value={form.assignee} onChange={e => setForm({ ...form, assignee: e.target.value })}
                  fullWidth size="small" />
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setShowForm(false)} color="inherit">Cancel</Button>
            <Button type="submit" variant="contained">Create Task</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Kanban Board */}
      <Container maxWidth="xl" sx={{ py: 4, flexGrow: 1 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2 }}>
          {COLUMNS.map(col => (
            <Paper key={col} elevation={0}
              onDragOver={e => handleDragOver(e, col)}
              onDragLeave={handleDragLeave}
              onDrop={e => handleDrop(e, col)}
              sx={{
                p: 2, borderTop: 3, borderColor: COLUMN_BORDER[col],
                bgcolor: dragOverCol === col ? 'rgba(59,130,246,0.05)' : 'rgba(15,23,42,0.5)',
                outline: dragOverCol === col ? '2px solid rgba(59,130,246,0.3)' : 'none',
                borderRadius: 3, transition: 'all 0.2s',
              }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">{COLUMN_LABELS[col]}</Typography>
                <Chip label={tasksByCol[col].length} size="small" sx={{ height: 22, fontSize: 11, fontFamily: 'monospace', bgcolor: 'rgba(30,41,59,1)' }} />
              </Stack>

              <Stack spacing={1.5} sx={{ minHeight: 200 }}>
                {tasksByCol[col].map(task => (
                  <motion.div key={task.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <Card elevation={0} draggable
                      onDragStart={e => handleDragStart(e, task)}
                      onDragEnd={handleDragEnd}
                      sx={{
                        bgcolor: '#1e293b', border: '1px solid', borderColor: 'divider', cursor: 'grab',
                        opacity: draggedTask?.id === task.id ? 0.4 : 1,
                        transform: draggedTask?.id === task.id ? 'scale(0.95)' : 'none',
                        transition: 'opacity 0.2s, transform 0.2s',
                        '&:active': { cursor: 'grabbing' },
                        '&:hover .drag-icon, &:hover .delete-btn': { opacity: 1 },
                      }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 0.5 }}>
                          <Stack direction="row" alignItems="center" spacing={0.5}>
                            <DragIcon className="drag-icon" sx={{ fontSize: 14, color: 'text.disabled', opacity: 0, transition: 'opacity 0.2s' }} />
                            <Chip label={task.priority} size="small" color={PRIORITY_COLOR[task.priority]}
                              sx={{ height: 18, fontSize: 10, fontWeight: 600, '& .MuiChip-label': { px: 0.8 } }} />
                            <Typography variant="body2" fontWeight={500} sx={{ ml: 0.5 }}>{task.title}</Typography>
                          </Stack>
                          <Tooltip title="Delete" arrow>
                            <IconButton className="delete-btn" size="small" onClick={() => deleteTask(task.id)}
                              sx={{ opacity: 0, transition: 'opacity 0.2s', '&:hover': { color: 'error.main' } }}>
                              <DeleteIcon sx={{ fontSize: 14 }} />
                            </IconButton>
                          </Tooltip>
                        </Stack>

                        {task.description && (
                          <Typography variant="caption" color="text.disabled" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', mb: 1, ml: 3 }}>
                            {task.description}
                          </Typography>
                        )}

                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ ml: 3 }}>
                          {task.assignee && (
                            <Chip label={task.assignee} size="small" variant="outlined"
                              sx={{ height: 20, fontSize: 10, borderColor: 'divider' }} />
                          )}
                          <FormControl size="small" sx={{ ml: 'auto', minWidth: 100 }}>
                            <Select value={task.status} onChange={e => moveTask(task.id, e.target.value)}
                              sx={{ fontSize: 11, height: 24, '& .MuiSelect-select': { py: 0.25, px: 1 } }}>
                              {COLUMNS.map(c => <MenuItem key={c} value={c} sx={{ fontSize: 11 }}>{COLUMN_LABELS[c]}</MenuItem>)}
                            </Select>
                          </FormControl>
                        </Stack>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
                {dragOverCol === col && tasksByCol[col].length === 0 && (
                  <Box sx={{ border: '2px dashed', borderColor: 'rgba(59,130,246,0.3)', borderRadius: 2, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="caption" color="primary" sx={{ opacity: 0.5 }}>Drop here</Typography>
                  </Box>
                )}
              </Stack>
            </Paper>
          ))}
        </Box>
      </Container>

      {/* Error Toast */}
      <Snackbar open={!!toast} autoHideDuration={4000} onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setToast(null)} severity={toast?.type || 'error'} variant="filled"
          sx={{ width: '100%', borderRadius: 3 }}>
          {toast?.message}
        </Alert>
      </Snackbar>

      {/* Footer */}
      <Divider sx={{ borderColor: 'rgba(30,41,59,0.6)' }} />
      <Box component="footer" sx={{ bgcolor: 'rgba(2,6,23,0.5)', backdropFilter: 'blur(8px)', px: { xs: 2, md: 3 } }}>
        <Box sx={{ maxWidth: 1280, mx: 'auto', width: '100%', display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 3 }}>
          <Typography variant="caption" color="text.disabled">
            Built with ⚡ by{' '}
            <Link href="https://rishkzone.netlify.app/" target="_blank" rel="noopener noreferrer"
              sx={{ color: 'primary.main', fontWeight: 500, textDecoration: 'none', '&:hover': { color: 'primary.light' } }}>
              Rishikesh Kumar
            </Link>
          </Typography>
          <Stack direction="row" spacing={0.25}>
            {socialLinks.map(s => (
              <Tooltip key={s.label} title={s.label} arrow>
                <IconButton size="small" href={s.href} target="_blank" rel="noopener noreferrer"
                  sx={{ color: 'text.disabled', '&:hover': { color: 'primary.main', bgcolor: 'rgba(59,130,246,0.1)' } }}>
                  {s.icon}
                </IconButton>
              </Tooltip>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}
