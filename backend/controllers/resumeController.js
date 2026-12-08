const fs = require('fs');
const pdfParse = require('pdf-parse');
const Tesseract = require('tesseract.js');
const { Resume } = require('../database/db');
const aiService = require('../services/aiService');

const analyzeResume = async (req, res) => {
  try {
    let resumeText = '';
    let fileName = 'Pasted Text';

    if (req.file) {
      fileName = req.file.originalname;
      const fileType = req.file.mimetype;
      
      if (fileType === 'application/pdf' || fileName.toLowerCase().endsWith('.pdf')) {
        const dataBuffer = fs.readFileSync(req.file.path);
        const pdfData = await pdfParse(dataBuffer);
        resumeText = pdfData.text;
      } else if (fileType.startsWith('image/') || fileName.toLowerCase().match(/\.(png|jpg|jpeg)$/)) {
        const result = await Tesseract.recognize(req.file.path, 'eng');
        resumeText = result.data.text;
      } else {
        try { fs.unlinkSync(req.file.path); } catch (e) { console.error('Failed to delete temp file:', e); }
        return res.status(400).json({ message: 'Only PDF and Image files (PNG, JPG) are supported for CV upload.' });
      }
      
      // Clean up uploaded temp file
      try {
        fs.unlinkSync(req.file.path);
      } catch (e) {
        console.error('Failed to delete temp file:', e);
      }
    } else if (req.body.text) {
      resumeText = req.body.text;
    } else {
      return res.status(400).json({ message: 'Please upload a resume file or paste your resume text' });
    }

    if (resumeText.trim().length < 50) {
      return res.status(400).json({ message: 'Resume content is too short. Please provide more detailed CV information.' });
    }

    // Call AI Service
    const analysis = await aiService.analyzeResume(resumeText);

    // Save to Database
    const savedResume = await Resume.create({
      userId: req.user.id,
      fileName,
      missingSections: analysis.missingSections || [],
      skills: analysis.skills || [],
      experienceLevel: analysis.experienceLevel || 'Junior / Entry Level',
      grammarIssues: analysis.grammarIssues || [],
      feedback: analysis.feedback || [],
      score: analysis.score || 70
    });

    res.status(200).json({
      message: 'Resume analyzed successfully',
      analysis: savedResume
    });
  } catch (error) {
    console.error('Resume analysis error:', error);
    res.status(500).json({ message: 'Server error during resume analysis' });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await Resume.find({ userId: req.user.id });
    // Sort manually if mongoose proxy is not sorting
    const sorted = Array.isArray(history) 
      ? history.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      : history;
    res.json(sorted);
  } catch (error) {
    console.error('Resume history fetch error:', error);
    res.status(500).json({ message: 'Server error fetching resume history' });
  }
};

module.exports = {
  analyzeResume,
  getHistory
};
