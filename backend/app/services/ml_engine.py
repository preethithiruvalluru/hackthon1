import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from typing import List, Dict

class ConceptDriftEngine:
    def __init__(self):
        """
        Initializes the Concept Drift Engine.
        In a real scenario, this would load pre-trained Random Forest and LSTM models.
        For this prototype, we'll use a mocked ensemble that predicts a score 0-1
        based on the features specified.
        """
        # Mock Random Forest model coefficients
        self.rf_weights = {
            'accuracy_trend': -0.3,
            'response_time': 0.2,
            'retry_rate': 0.3,
            'topic_switching': 0.15,
            'hint_usage': 0.1,
            'session_duration': -0.05
        }
        
    def predict_score(self, features: Dict[str, float]) -> float:
        """
        Predicts a drift score (0 to 1) using ensemble averaging of RF and LSTM.
        Higher score (>0.7) means high concept drift (student is struggling/changing patterns).
        
        Features:
        - accuracy_trend: Change in test scores (e.g., -10 means decreased by 10%)
        - response_time: Avg time per question in seconds
        - retry_rate: Number of times a question tab was switched or answer changed
        - topic_switching: Frequency of switching between topics in forum/chatbot
        - hint_usage: Rate of asking EduBuddy for hints
        - session_duration: Total time spent in portal
        """
        # 1. Random Forest Mock prediction
        # Normalize inputs for the mock equation (assuming values are somewhat normalized)
        # Using a sigmoid function to keep score between 0 and 1
        
        raw_rf_score = (
            (features.get('accuracy_trend', 0) * self.rf_weights['accuracy_trend']) +
            (features.get('response_time', 30) / 100 * self.rf_weights['response_time']) +
            (features.get('retry_rate', 0) * self.rf_weights['retry_rate']) +
            (features.get('topic_switching', 0) * self.rf_weights['topic_switching']) +
            (features.get('hint_usage', 0) * self.rf_weights['hint_usage']) +
            (features.get('session_duration', 30) / 60 * self.rf_weights['session_duration'])
        )
        
        # Sigmoid to bind between 0 and 1
        rf_score = 1 / (1 + np.exp(-raw_rf_score))
        
        # 2. LSTM Mock prediction (Sequence/Time-series modeling)
        # In reality, this would process a sequence of past interactions.
        # We mock it here by adding some variance based on retry_rate and response_time sequence.
        lstm_score = min(max(rf_score + (np.random.normal(0, 0.1)), 0.0), 1.0)
        
        # 3. Ensemble Averaging
        final_score = (0.6 * rf_score) + (0.4 * lstm_score)
        
        return float(final_score)

# Singleton instance
drift_engine = ConceptDriftEngine()
