const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/weeklyreport')
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error:", err));

// Schema
const ReportSchema = new mongoose.Schema({
  weekDuration: String,
  department: String,
  sections: {
    generalPoints: { type: [{ point: String }], default: [] },
    facultyJoined: { type: [{ name: String, designation: String, joiningDate: String, relievingDate: String }], default: [] },
    facultyAchievements: { type: [{ name: String, achievement: String, date: String }], default: [] },
    studentAchievements: { type: [{ name: String, rollNo: String, achievement: String, date: String }], default: [] },
    departmentAchievements: { type: [{ details: String, date: String }], default: [] },

    facultyEvents: { type: [{ eventName: String, resourcePerson: String, coordinator: String, facultyCount: Number, fromDate: String, toDate: String }], default: [] },
    studentEvents: { type: [{ eventName: String, resourcePerson: String, coordinator: String, studentCount: Number, fromDate: String, toDate: String }], default: [] },
    nonTechnicalEvents: { type: [{ eventName: String, resourcePerson: String, coordinator: String, studentCount: Number, fromDate: String, toDate: String }], default: [] },
    industryVisits: { type: [{ industryName: String, coordinator: String, studentCount: Number, fromDate: String, toDate: String }], default: [] },
    hackathons: { type: [{ eventName: String, conductedBy: String, mentor: String, studentCount: Number, fromDate: String, toDate: String }], default: [] },

    facultyFDP: { type: [{ facultyName: String, workshopName: String, organizedBy: String, fromDate: String, toDate: String }], default: [] },
    facultyVisits: { type: [{ facultyName: String, location: String, fromDate: String, toDate: String }], default: [] },

    patents: { type: [{ facultyName: String, title: String, applicationNo: String, publicationDate: String }], default: [] },

    vedicStudents: { type: [{ programName: String, studentCount: Number, fromDate: String, toDate: String, centre: String }], default: [] },
    vedicFaculty: { type: [{ facultyName: String, workshopName: String, association: String, fromDate: String, toDate: String, centre: String }], default: [] },

    placements: { type: [{ company: String, studentsPlaced: Number, package: String }], default: [] },

    mous: { type: [{ organization: String, signingDate: String, validity: String, purpose: String }], default: [] },

    skillDevelopment: { type: [{ programName: String, coordinator: String, topic: String, studentCount: Number, sessions: Number }], default: [] },
  },
  createdAt: { type: Date, default: Date.now }
});

const Report = mongoose.model('Report', ReportSchema);

// Default sections
const emptySections = {
  generalPoints: [],
  facultyJoined: [],
  facultyAchievements: [],
  studentAchievements: [],
  departmentAchievements: [],
  facultyEvents: [],
  studentEvents: [],
  nonTechnicalEvents: [],
  industryVisits: [],
  hackathons: [],
  facultyFDP: [],
  facultyVisits: [],
  patents: [],
  vedicStudents: [],
  vedicFaculty: [],
  placements: [],
  mous: [],
  skillDevelopment: []
};

// GET single report
app.get('/api/report/:week/:dept', async (req, res) => {
  let report = await Report.findOne({ weekDuration: req.params.week, department: req.params.dept });

  if (!report) {
    report = new Report({
      weekDuration: req.params.week,
      department: req.params.dept,
      sections: emptySections
    });
    await report.save();
  }

  res.json(report);
});

// ADD entry
app.post('/api/report/:week/:dept/:section', async (req, res) => {
  let report = await Report.findOne({ weekDuration: req.params.week, department: req.params.dept });

  if (!report) {
    report = new Report({
      weekDuration: req.params.week,
      department: req.params.dept,
      sections: emptySections
    });
  }

  report.sections[req.params.section].push(req.body);

  await report.save();
  res.json(report);
});

// DELETE entry
app.delete('/api/report/:week/:dept/:section/:index', async (req, res) => {
  let report = await Report.findOne({ weekDuration: req.params.week, department: req.params.dept });

  if (report) {
    report.sections[req.params.section].splice(req.params.index, 1);
    await report.save();
  }

  res.json(report);
});

// FILTER
app.get('/api/report/all/:week', async (req, res) => {
  const reports = await Report.find({ weekDuration: req.params.week });
  res.json(reports);
});

// START SERVER
app.listen(5000, () => console.log("🚀 Server running on port 5000"));