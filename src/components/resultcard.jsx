const SUSPICIOUS_KEYWORDS = [
  'breaking',
  'shocking',
  'urgent',
  'miracle',
  'exclusive',
  'secret',
  'unbelievable',
  'exposed',
  'scandal',
  'outrage',
  'must see',
  'you won\'t believe',
  'warning',
  'alert',
  'shocker',
  'viral',
  'controversial',
  'guaranteed',
  'miraculous',
  'confirmed',
  'bombshell',
  'jaw-dropping',
  'sensational',
];

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildSuspiciousRegex = () => {
  const pattern = SUSPICIOUS_KEYWORDS.map(escapeRegExp).join('|');
  return pattern ? new RegExp(`\\b(${pattern})\\b`, 'gi') : null;
};

const getSuspiciousMatches = (text) => {
  if (!text) return [];
  const regex = buildSuspiciousRegex();
  if (!regex) return [];
  const matches = text.match(regex);
  if (!matches) return [];
  return Array.from(new Set(matches.map((match) => match.toLowerCase())));
};

const getHighlightedSegments = (text) => {
  if (!text) return [];
  const regex = buildSuspiciousRegex();
  if (!regex) return [text];
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return (
        <span key={`suspicious-${index}`} className="suspicious-word">
          {part}
        </span>
      );
    }
    return <span key={`text-${index}`}>{part}</span>;
  });
};

export default function ResultCard({ result }) {
  if (!result) {
    return null;
  }

  const { isFake, confidence, analysis, text } = result;
  const suspiciousMatches = getSuspiciousMatches(text);
  const highlightedText = getHighlightedSegments(text);
  
  return (
    <div className={`result-card ${isFake ? 'fake' : 'real'}`}>
      <div className="result-header">
        <div className="result-icon">
          {isFake ? (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 8V12M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
        <h2 className="result-title">
          {isFake ? 'Potentially Fake News' : 'Likely Authentic News'}
        </h2>
        <div className="confidence-badge">
          <span className="confidence-label">Confidence:</span>
          <span className="confidence-value">{confidence}%</span>
        </div>
      </div>
      
      <div className="result-body">
        <p className="result-analysis">{analysis}</p>
        
        <div className="result-recommendations">
          <h3>Recommendations:</h3>
          <ul>
            {isFake ? (
              <>
                <li>Verify information from multiple reliable sources</li>
                <li>Check the publication date and author credibility</li>
                <li>Look for fact-checking organizations' assessments</li>
                <li>Be cautious before sharing this information</li>
              </>
            ) : (
              <>
                <li>Cross-reference with other reputable news sources</li>
                <li>Check the original source and publication date</li>
                <li>Verify author credentials and publication history</li>
                <li>Consider the context and potential biases</li>
              </>
            )}
          </ul>
        </div>

        {text && (
          <div className="highlighted-text-card">
            <div className="highlighted-text-header">
              <h3>Suspicious Keywords</h3>
              <p>Attention-grabbing terms commonly seen in clickbait are highlighted below.</p>
            </div>
            
            {suspiciousMatches.length > 0 ? (
              <>
                <div className="keyword-chips">
                  {suspiciousMatches.map((keyword) => (
                    <span key={keyword} className="keyword-chip">
                      {keyword.toUpperCase()}
                    </span>
                  ))}
                </div>
                <div className="highlighted-article">
                  {highlightedText}
                </div>
              </>
            ) : (
              <p className="no-keywords">No suspicious keywords detected in this text.</p>
            )}
          </div>
        )}
      </div>
      
      <div className="result-footer">
        <p className="disclaimer">
          ⚠️ This is an AI-powered analysis. Always verify information from multiple trusted sources.
        </p>
      </div>
    </div>
  );
}

