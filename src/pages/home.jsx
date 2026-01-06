import { useState } from 'react';
import Header from '../components/header';
import NewsInput from '../components/newsInput';
import ResultCard from '../components/resultcard';

export default function Home() {
  const [result, setResult] = useState(null);

  const handleAnalyze = (analysisResult) => {
    setResult(analysisResult);
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="container">
          <div className="content-wrapper">
            <div className="input-section">
              <NewsInput onAnalyze={handleAnalyze} />
            </div>
            
            {result && (
              <div className="result-section">
                <ResultCard result={result} />
              </div>
            )}
          </div>
          
          <div className="info-section">
            <h2>How It Works</h2>
            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon">1</div>
                <h3>Paste Article</h3>
                <p>Copy and paste the news article text you want to verify</p>
              </div>
              <div className="info-card">
                <div className="info-icon">2</div>
                <h3>AI Analysis</h3>
                <p>Our AI analyzes the text for patterns and indicators of fake news</p>
              </div>
              <div className="info-card">
                <div className="info-icon">3</div>
                <h3>Get Results</h3>
                <p>Receive a detailed analysis with confidence score and recommendations</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="footer">
        <p>&copy; 2024 Fake News Detector. Built with React & Vite.</p>
        <p className="footer-note">Always verify information from multiple trusted sources.</p>
      </footer>
    </div>
  );
}
