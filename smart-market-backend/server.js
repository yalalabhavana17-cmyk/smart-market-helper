require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.FRONTEND_URL || '*' },
});

// Request schema
const RequestSchema = new mongoose.Schema({
  description: String,
  imageBase64: String,
  imagePreview: String,
  market: String,
  status: { type: String, default: 'open' }, // open, accepted, searching, found, notified, completed
  userEmail: String,
  type: { type: String, default: 'new' }, // 'new' or 'secondhand'
  assignedAgent: String,
  createdAt: { type: Date, default: Date.now },
});
const Request = mongoose.model('Request', RequestSchema);

// Socket.io connection
io.on('connection', (socket) => {
  console.log('socket connected', socket.id);

  socket.on('join', ({ email, role }) => {
    if (!email) return;
    socket.join(`user:${email}`);
    if (role === 'agent') socket.join('agents');
    console.log(`socket ${socket.id} joined user:${email} and role ${role}`);
  });

  socket.on('disconnect', () => {
    console.log('socket disconnected', socket.id);
  });
});

// Create request
app.post('/api/requests', async (req, res) => {
  try {
    const body = req.body;
    const request = new Request(body);
    await request.save();

    io.to('agents').emit('newRequest', request);
    res.json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get requests with optional filters
app.get('/api/requests', async (req, res) => {
  try {
    const { userEmail, status, market, type } = req.query;
    const filter = {};
    if (userEmail) filter.userEmail = userEmail;
    if (status) filter.status = status;
    if (market) filter.market = market;
    if (type) filter.type = type;
    const requests = await Request.find(filter).sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Agent accepts a request (optional, can also use status endpoint)
app.patch('/api/requests/:id/accept', async (req, res) => {
  try {
    const { agentEmail } = req.body;
    const id = req.params.id;
    const reqDoc = await Request.findById(id);
    if (!reqDoc) return res.status(404).json({ error: 'Not found' });

    reqDoc.status = 'accepted';
    reqDoc.assignedAgent = agentEmail;
    await reqDoc.save();

    io.to(`user:${reqDoc.userEmail}`).emit('requestUpdated', reqDoc);
    io.to('agents').emit('requestUpdated', reqDoc);

    res.json(reqDoc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// NEW: Update request status (for multi-step tracking)
app.patch('/api/requests/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const id = req.params.id;
    const reqDoc = await Request.findById(id);
    if (!reqDoc) return res.status(404).json({ error: 'Not found' });

    reqDoc.status = status;
    // if accepting for first time, assign agent if not already assigned
    if (!reqDoc.assignedAgent) reqDoc.assignedAgent = req.body.agentEmail || null;

    await reqDoc.save();

    // Notify user and agents
    io.to(`user:${reqDoc.userEmail}`).emit('requestUpdated', reqDoc);
    io.to('agents').emit('requestUpdated', reqDoc);

    res.json(reqDoc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// MongoDB connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smartMarket';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    server.listen(PORT, () => console.log(`🚀 Server listening on port ${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });
