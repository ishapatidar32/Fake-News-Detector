import { useState } from 'react';

export default function NewsInput({ onAnalyze }) {
  const [newsText, setNewsText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedText = newsText.trim();
    if (!trimmedText) {
      return;
    }
    
    setIsAnalyzing(true);
    // Simulate API call - replace with actual API endpoint
    setTimeout(() => {
      const mockResult = {
        isFake: Math.random() > 0.5,
        confidence: Math.floor(Math.random() * 40) + 60, // 60-100%
        analysis: trimmedText.length > 100 
          ? "The article contains several indicators that require further verification."
          : "The article is relatively short. More context would improve accuracy.",
        text: trimmedText
      };
      setIsAnalyzing(false);
      onAnalyze(mockResult);
    }, 1500);
  };

  const handleClear = () => {
    setNewsText('');
    onAnalyze(null);
  };

  return (
    <div className="news-input-container">
      <form onSubmit={handleSubmit} className="news-form">
        <div className="input-wrapper">
          <label htmlFor="news-text" className="input-label">
            Paste or type the news article you want to verify
          </label>
          <textarea
            id="news-text"
            className="news-textarea"
            value={newsText}
            onChange={(e) => setNewsText(e.target.value)}
            placeholder="Enter the news article text here...&#10;&#10;Example: Breaking news from reliable sources indicate..."
            rows="8"
            disabled={isAnalyzing}
          />
          <div className="char-count">
            {newsText.length} characters
          </div>
        </div>
        
        <div className="button-group">
          <button
            type="button"
            onClick={handleClear}
            className="btn btn-secondary"
            disabled={isAnalyzing || !newsText.trim()}
          >
            Clear
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isAnalyzing || !newsText.trim()}
          >
            {isAnalyzing ? (
              <>
                <span className="spinner"></span>
                Analyzing...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Analyze News
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

