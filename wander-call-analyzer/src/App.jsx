import React, { useState } from 'react';
import { Loader2, PhoneCall, TrendingUp, AlertCircle, CheckCircle, MessageSquare, FileText } from 'lucide-react';

// Playbook reference for the AI
const PLAYBOOK_CONTEXT = `
# Wander Sites BDR Cold Call Framework

## Core Script Structure (from Playbook: Cold Call and SPI)

**Opening:**
"Hi, {{Prospect}}?"
"Hi, it's {{BDR}}. From Wander. Not sure if my name rings a bell, I sent an email recently. I know you weren't expecting me, I'll be brief."

**Value Prop:**
"I'm reaching out because we've built a simple way to drive more direct bookings. We built a website blueprint that plugs right into your {{PMS}} to drive more direct bookings in a number of ways and allows you to fully own your guest relationships instead of handing it off to Airbnb and other platforms."

## SPI Framework (Situation, Problem, Impact)

### Situation
Understand their current reality with neutral, factual questions:
- "Where do most of your bookings come from today - Airbnb, VRBO, or your own site?"
- "What does your website do for you right now?"
- "How do you usually fill slower periods?"

### Problem
Gently surface gaps, friction, or limitations:
- "How much control does that really give you over demand?"
- "When someone lands on your site, how confident are you they'll book?"
- "Does it ever feel like growth resets every month?"

### Impact
Connect the problem to something meaningful:
- "In slower periods, how much can you really do to change that?"
- "What does that mean for your growth over the next year?"
- "How many opportunities do you think slip through the cracks?"

### Close
Summarize what you heard, empathize, and position the meeting:
"So it sounds like most of your demand is coming from other platforms, and your site isn't really acting as a booking channel. When things slow down, there isn't much you can proactively do, and you're missing opportunities you should be able to capture. That's pretty common – a lot of strong operators are in that exact spot. That's exactly the gap Wander Sites is built to solve. Let's get a call set up so I can show you what this would look like for your business."

## Key Evaluation Criteria

1. **Need Identification**: Did they uncover a real business problem?
2. **Impact Discovery**: Did they help the prospect understand why it matters?
3. **Timing**: Did they establish urgency or a timeframe?
4. **Consultative Approach**: Did they ask questions and listen vs. pitch?
5. **SPI Structure**: Did they follow Situation → Problem → Impact flow?
6. **Meeting Close**: Did they confidently position the next step?
`;

export default function ColdCallAnalyzer() {
  const [transcript, setTranscript] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);

  const analyzeCall = async () => {
    if (!transcript.trim()) {
      setError('Please paste a call transcript');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);

    try {
      const prompt = `You are analyzing a cold call for Wander Sites based on the BDR playbook framework. 

${PLAYBOOK_CONTEXT}

Here is the call transcript to analyze:

${transcript}

Please analyze this call and provide:

1. **Overall Rating (1-100)**: Based on adherence to the playbook, discovery quality, and effectiveness

2. **Discovery Summary** (1-2 sentences each):
   - **Need Identified**: What specific problem or pain point was uncovered?
   - **Impact (Why it matters)**: Why does this problem matter to their business?
   - **Timing (Why now)**: What creates urgency or makes this timely?
   
   If any of these weren't identified, respond with exactly "Unidentified"

3. **What Went Well**: Specific examples of what the caller did effectively (2-4 bullet points)

4. **Areas for Improvement**: Constructive feedback on what could be better (2-4 bullet points)

5. **Additional Discovery Questions**: 2-3 specific questions that would have strengthened the discovery

6. **AE Handoff Summary**: A single paragraph for the AE including:
   - Contact name, title, company name (if identified)
   - Current situation (where bookings come from, current setup)
   - Pain points and impact
   - PMS they're using
   - Any other relevant context
   
   For any information not available in the transcript, state "Unidentified" for that specific detail. Do not make up or infer information that wasn't explicitly stated.

Provide the analysis in JSON format only, no other text:
{
  "rating": number,
  "need": "string",
  "impact": "string", 
  "timing": "string",
  "wentWell": ["string"],
  "improvements": ["string"],
  "additionalQuestions": ["string"],
  "aeHandoff": "string"
}`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          messages: [
            { 
              role: "user", 
              content: prompt
            }
          ],
        })
      });

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message || 'Failed to analyze call');
      }

      const content = data.content.find(block => block.type === 'text')?.text || '';
      
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const analysisData = JSON.parse(jsonMatch[0]);
        setAnalysis(analysisData);
      } else {
        throw new Error('Unable to parse analysis results. Please try again.');
      }
      
    } catch (err) {
      setError(err.message || 'An error occurred during analysis');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getRatingColor = (rating) => {
    if (rating >= 80) return 'from-emerald-500 to-green-600';
    if (rating >= 60) return 'from-blue-500 to-indigo-600';
    if (rating >= 40) return 'from-amber-500 to-orange-600';
    return 'from-rose-500 to-red-600';
  };

  const getRatingLabel = (rating) => {
    if (rating >= 80) return 'Excellent';
    if (rating >= 60) return 'Good';
    if (rating >= 40) return 'Needs Work';
    return 'Poor';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-4">
            <PhoneCall className="w-5 h-5 text-blue-300" />
            <span className="text-blue-100 font-medium tracking-wide">Wander Sites BDR</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
            Cold Call Analyzer
          </h1>
          <p className="text-blue-200 text-lg">
            Get instant AI-powered feedback based on the playbook
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8 mb-6">
          <label className="block text-slate-800 font-semibold mb-3 text-lg">
            Call Transcript
          </label>
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Paste the full call transcript here..."
            rows={12}
            className="w-full px-4 py-3 border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all text-slate-800 resize-y font-mono text-sm"
          />
          <p className="text-slate-600 text-sm mt-2">
            Copy and paste the complete transcript from your call recording
          </p>

          <button
            onClick={analyzeCall}
            disabled={isAnalyzing || !transcript.trim()}
            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-lg"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Call...
              </>
            ) : (
              <>
                <TrendingUp className="w-5 h-5" />
                Analyze Call
              </>
            )}
          </button>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-500/10 border-2 border-red-500/50 rounded-2xl p-6 mb-6 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-200 font-semibold mb-1">Analysis Error</h3>
                <p className="text-red-300">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Analysis Results */}
        {analysis && (
          <div className="space-y-6">
            {/* Rating Card */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 text-center">
              <div className="inline-block mb-4">
                <div className={`text-6xl font-bold bg-gradient-to-r ${getRatingColor(analysis.rating)} bg-clip-text text-transparent`}>
                  {analysis.rating}
                </div>
                <div className="text-slate-600 font-medium mt-1">
                  {getRatingLabel(analysis.rating)}
                </div>
              </div>
            </div>

            {/* Discovery Summary */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-blue-600" />
                Discovery Summary
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-slate-700 mb-2">Need Identified:</h3>
                  <p className="text-slate-600 leading-relaxed">{analysis.need}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-700 mb-2">Impact (Why it matters):</h3>
                  <p className="text-slate-600 leading-relaxed">{analysis.impact}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-700 mb-2">Timing (Why now):</h3>
                  <p className="text-slate-600 leading-relaxed">{analysis.timing}</p>
                </div>
              </div>
            </div>

            {/* What Went Well */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
                What Went Well
              </h2>
              <ul className="space-y-3">
                {analysis.wentWell.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-slate-600 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas for Improvement */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-orange-600" />
                Areas for Improvement
              </h2>
              <ul className="space-y-3">
                {analysis.improvements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-slate-600 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Additional Discovery Questions */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-purple-600" />
                Suggested Discovery Questions
              </h2>
              <ul className="space-y-3">
                {analysis.additionalQuestions.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-slate-600 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* AE Handoff Summary */}
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6" />
                AE Handoff Summary
              </h2>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <p className="text-white leading-relaxed whitespace-pre-line">
                  {analysis.aeHandoff}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-blue-200/60 text-sm">
          <p>Powered by Claude • Wander Sites BDR Playbook</p>
        </div>
      </div>
    </div>
  );
}
