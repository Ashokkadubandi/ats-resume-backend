const express = require('express')
const resumeRoutes = require('./routes/resumeRoutes.js')
const CORS = require('cors')
const app = express();
const PORT = process.env.PORT || 3000;


app.use(CORS({
  origin: 'https://ats-resume-frontend-mzcrpt8wi-ashoks-projects-e7299efe.vercel.app/'
}));



// Your API routes here
// app.get('/api/resume', ...)

app.listen(process.env.PORT || 3000, () => {
  console.log('Server listening');
});


// app.use(CORS())

app.use('/api', resumeRoutes);
app.use('/api/result',resumeRoutes)



app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

app.use(express.json());