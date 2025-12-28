---
sidebar_position: 2
---

# Voice-to-Action Interfaces: Speech Recognition and Intent Classification

## Theory: Speech Recognition Fundamentals

### Introduction to Voice-to-Action Systems

Voice-to-Action interfaces form the foundation of natural human-robot interaction, converting spoken language into structured robot commands. These systems bridge the gap between natural human communication and precise robot action execution.

### Key Concepts

#### Speech Recognition Technology
Modern speech recognition systems use deep learning models to convert audio signals to text:

- **Acoustic Models**: Map audio features to phonemes
- **Language Models**: Determine likely word sequences
- **Decoder**: Combine acoustic and language models to produce transcriptions
- **Confidence Scoring**: Assess transcription reliability

#### Voice Command Processing Pipeline
The typical voice processing pipeline includes:

1. **Audio Capture**: Recording user speech with appropriate quality
2. **Preprocessing**: Noise reduction and audio normalization
3. **Recognition**: Converting speech to text
4. **Intent Classification**: Understanding user intent from text
5. **Action Mapping**: Converting intent to robot behaviors
6. **Execution**: Performing robot actions
7. **Feedback**: Reporting results to the user

#### Confidence and Validation
Effective voice systems include:

- **Confidence Thresholds**: Minimum confidence for command acceptance
- **Rejection Systems**: Handling low-confidence recognition results
- **Alternative Hypotheses**: Providing multiple possible transcriptions
- **Confirmation Mechanisms**: Verifying critical commands before execution

### Speech Recognition Approaches

#### Cloud-Based Recognition
Advantages:
- High accuracy with powerful models
- Continuous improvements
- Multi-language support
- Reduced local computational requirements

Disadvantages:
- Internet connectivity required
- Potential privacy concerns
- Network latency affects responsiveness
- Ongoing service costs

#### On-Device Recognition
Advantages:
- Privacy preservation
- Offline functionality
- Reduced latency
- Lower operational costs

Disadvantages:
- Lower accuracy than cloud systems
- Higher computational requirements on device
- Limited language support
- Storage requirements for models

## Implementation: Setting Up Voice Recognition

### Technology Options

#### OpenAI Whisper
Whisper is a state-of-the-art speech recognition model with high accuracy across multiple languages:

```bash
# Install Whisper
pip install openai-whisper

# Basic usage example
import whisper
model = whisper.load_model("base")
result = model.transcribe("audio_file.wav")
print(result["text"])
```

#### Vosk
Vosk is an open-source speech recognition toolkit that runs locally:

```bash
# Install Vosk
pip install vosk

# Basic usage example
from vosk import Model, KaldiRecognizer
import json

model = Model("model_path")
rec = KaldiRecognizer(model, 16000)

# Process audio data
if rec.AcceptWaveform(audio_data):
    result = json.loads(rec.Result())
    print(result["text"])
```

#### SpeechRecognition Library
A Python library that provides interfaces to multiple speech recognition engines:

```python
import speech_recognition as sr

r = sr.Recognizer()
with sr.Microphone() as source:
    audio = r.listen(source)

try:
    text = r.recognize_google(audio)
    print(f"Recognized: {text}")
except sr.UnknownValueError:
    print("Could not understand audio")
```

### Audio Input Configuration

Setting up audio input for optimal recognition:

```python
import pyaudio
import wave
import speech_recognition as sr

class AudioInput:
    def __init__(self):
        self.recognizer = sr.Recognizer()
        self.microphone = sr.Microphone()

        # Adjust for ambient noise
        with self.microphone as source:
            self.recognizer.adjust_for_ambient_noise(source)

    def listen_for_command(self, timeout=5):
        """Listen for a voice command with timeout"""
        try:
            with self.microphone as source:
                print("Listening for command...")
                audio = self.recognizer.listen(source, timeout=timeout)

            # Recognize speech
            text = self.recognize_speech(audio)
            confidence = self.estimate_confidence(audio)

            return {
                'text': text,
                'confidence': confidence,
                'audio': audio
            }
        except sr.WaitTimeoutError:
            return None
        except sr.UnknownValueError:
            return {'error': 'Could not understand audio'}

    def recognize_speech(self, audio):
        """Recognize speech using preferred method"""
        try:
            # Try Google Speech Recognition first
            text = self.recognizer.recognize_google(audio)
            return text
        except sr.RequestError:
            # Fallback to offline recognition if available
            try:
                text = self.recognizer.recognize_sphinx(audio)
                return text
            except sr.RequestError:
                return None

    def estimate_confidence(self, audio):
        """Estimate confidence based on audio characteristics"""
        # This is a simplified confidence estimation
        # In practice, use the recognition service's confidence score
        return 0.8  # Placeholder value
```

### Intent Classification Implementation

Converting recognized text to structured intents:

```python
import re
import json
from enum import Enum

class IntentType(Enum):
    NAVIGATION = "navigation"
    MANIPULATION = "manipulation"
    PERCEPTION = "perception"
    INFORMATION = "information"

class IntentClassifier:
    def __init__(self):
        # Define intent patterns
        self.intent_patterns = {
            IntentType.NAVIGATION: [
                r'go to (.+)',
                r'move to (.+)',
                r'go (.+)',
                r'walk to (.+)',
                r'navigate to (.+)'
            ],
            IntentType.MANIPULATION: [
                r'pick up (.+)',
                r'grab (.+)',
                r'take (.+)',
                r'get (.+)',
                r'lift (.+)'
            ],
            IntentType.PERCEPTION: [
                r'find (.+)',
                r'search for (.+)',
                r'look for (.+)',
                r'detect (.+)',
                r'see (.+)'
            ],
            IntentType.INFORMATION: [
                r'what is (.+)',
                r'tell me about (.+)',
                r'how (.+)',
                r'where (.+)'
            ]
        }

    def classify_intent(self, text):
        """Classify text into intent with parameters"""
        text_lower = text.lower()

        for intent_type, patterns in self.intent_patterns.items():
            for pattern in patterns:
                match = re.search(pattern, text_lower)
                if match:
                    parameters = match.groups()
                    return {
                        'type': intent_type.value,
                        'parameters': parameters,
                        'confidence': 0.9,  # High confidence for pattern match
                        'original_text': text
                    }

        # If no pattern matches, return unknown intent
        return {
            'type': 'unknown',
            'parameters': [],
            'confidence': 0.0,
            'original_text': text
        }

# Example usage
classifier = IntentClassifier()
result = classifier.classify_intent("Go to the kitchen")
print(json.dumps(result, indent=2))
```

## Applications: Practical Voice Command Processing

### Complete Voice Command Pipeline

Implementing a complete voice command processing system:

```python
import speech_recognition as sr
import threading
import time
from enum import Enum

class VoiceCommandProcessor:
    def __init__(self):
        self.recognizer = sr.Recognizer()
        self.microphone = sr.Microphone()
        self.intent_classifier = IntentClassifier()

        # Adjust for ambient noise
        with self.microphone as source:
            self.recognizer.adjust_for_ambient_noise(source)

    def process_voice_command(self):
        """Process a single voice command from capture to intent"""
        try:
            with self.microphone as source:
                print("Listening for command...")
                audio = self.recognizer.listen(source, timeout=5.0)

            # Recognize speech
            text = self.recognizer.recognize_google(audio)
            print(f"Recognized: {text}")

            # Classify intent
            intent = self.intent_classifier.classify_intent(text)
            print(f"Intent: {intent}")

            return intent

        except sr.WaitTimeoutError:
            print("No speech detected within timeout")
            return None
        except sr.UnknownValueError:
            print("Could not understand audio")
            return None
        except sr.RequestError as e:
            print(f"Error with speech recognition service: {e}")
            return None

    def continuous_listening(self, callback=None):
        """Continuously listen for voice commands"""
        def listen_loop():
            while True:
                intent = self.process_voice_command()
                if intent and intent['confidence'] > 0.7:  # Confidence threshold
                    if callback:
                        callback(intent)
                    else:
                        print(f"Processing intent: {intent}")

                time.sleep(1)  # Brief pause between listening attempts

        # Start listening in a separate thread
        listener_thread = threading.Thread(target=listen_loop, daemon=True)
        listener_thread.start()
        return listener_thread

# Example usage
def handle_intent(intent):
    """Handle the classified intent"""
    print(f"Handling intent: {intent['type']} with params {intent['parameters']}")

processor = VoiceCommandProcessor()
# For demonstration, we'll just process one command
intent = processor.process_voice_command()
if intent:
    handle_intent(intent)
```

### Audio Preprocessing for Better Recognition

Implementing audio preprocessing to improve recognition quality:

```python
import numpy as np
import scipy.signal as signal
from scipy.io import wavfile

class AudioPreprocessor:
    def __init__(self):
        self.sample_rate = 16000  # Standard for speech recognition

    def denoise_audio(self, audio_data, noise_reduction_factor=0.1):
        """Apply basic noise reduction to audio data"""
        # Apply spectral subtraction for noise reduction
        fft_data = np.fft.fft(audio_data)
        magnitude = np.abs(fft_data)
        phase = np.angle(fft_data)

        # Estimate noise floor and reduce it
        noise_floor = np.mean(magnitude) * noise_reduction_factor
        magnitude_enhanced = np.maximum(magnitude - noise_floor, 0)

        # Reconstruct the signal
        enhanced_fft = magnitude_enhanced * np.exp(1j * phase)
        enhanced_audio = np.real(np.fft.ifft(enhanced_fft))

        return enhanced_audio.astype(audio_data.dtype)

    def normalize_audio(self, audio_data):
        """Normalize audio to standard levels"""
        max_val = np.max(np.abs(audio_data))
        if max_val > 0:
            normalized = audio_data / max_val
            # Scale to typical range
            normalized = normalized * 0.8  # Avoid clipping
            return (normalized * 32767).astype(np.int16)
        return audio_data

    def apply_preprocessing(self, audio_data):
        """Apply all preprocessing steps"""
        # Denoise
        denoised = self.denoise_audio(audio_data)
        # Normalize
        normalized = self.normalize_audio(denoised)
        return normalized

# Integration with speech recognition
def preprocess_and_recognize(audio_file_path):
    """Preprocess audio file and perform recognition"""
    sample_rate, audio_data = wavfile.read(audio_file_path)

    preprocessor = AudioPreprocessor()
    processed_audio = preprocessor.apply_preprocessing(audio_data)

    # Save processed audio temporarily
    processed_file = "temp_processed.wav"
    wavfile.write(processed_file, sample_rate, processed_audio)

    # Perform recognition on processed audio
    recognizer = sr.Recognizer()
    with sr.AudioFile(processed_file) as source:
        audio = recognizer.record(source)

    try:
        text = recognizer.recognize_google(audio)
        return text
    except sr.UnknownValueError:
        return "Could not understand audio"
    except sr.RequestError as e:
        return f"Error: {e}"
```

### Intent-to-Action Mapping

Mapping classified intents to specific robot actions:

```python
class IntentToActionMapper:
    def __init__(self):
        self.action_mapping = {
            'navigation': self.handle_navigation,
            'manipulation': self.handle_manipulation,
            'perception': self.handle_perception,
            'information': self.handle_information
        }

    def handle_navigation(self, parameters):
        """Handle navigation intents"""
        if parameters:
            destination = parameters[0]
            print(f"Planning navigation to: {destination}")
            # In a real system, this would send goals to navigation stack
            return {
                'action': 'navigate_to',
                'destination': destination,
                'status': 'planning'
            }
        return {'error': 'No destination specified'}

    def handle_manipulation(self, parameters):
        """Handle manipulation intents"""
        if parameters:
            object_name = parameters[0]
            print(f"Planning manipulation of: {object_name}")
            # In a real system, this would send goals to manipulation stack
            return {
                'action': 'manipulate_object',
                'object': object_name,
                'status': 'planning'
            }
        return {'error': 'No object specified'}

    def handle_perception(self, parameters):
        """Handle perception intents"""
        if parameters:
            target = parameters[0]
            print(f"Searching for: {target}")
            # In a real system, this would activate perception modules
            return {
                'action': 'detect_object',
                'target': target,
                'status': 'searching'
            }
        return {'error': 'No target specified'}

    def handle_information(self, parameters):
        """Handle information intents"""
        if parameters:
            query = parameters[0]
            print(f"Processing information request: {query}")
            # In a real system, this might query a knowledge base
            return {
                'action': 'provide_information',
                'query': query,
                'status': 'processing'
            }
        return {'error': 'No query specified'}

    def map_intent_to_action(self, intent):
        """Map intent to specific action"""
        intent_type = intent.get('type', 'unknown')

        if intent_type in self.action_mapping:
            parameters = intent.get('parameters', [])
            return self.action_mapping[intent_type](parameters)
        else:
            return {'error': f'Unknown intent type: {intent_type}'}

# Example usage
mapper = IntentToActionMapper()
test_intent = {
    'type': 'navigation',
    'parameters': ['kitchen'],
    'confidence': 0.9
}

action = mapper.map_intent_to_action(test_intent)
print(f"Mapped action: {action}")
```

## Practical Exercise

### Exercise: Build a Voice Command System

Create a complete voice command processing system that:

1. Captures audio from microphone
2. Processes audio for noise reduction
3. Recognizes speech using a chosen technology
4. Classifies intents from recognized text
5. Maps intents to robot actions
6. Provides feedback to the user

**Steps:**
1. Set up audio input with proper configuration
2. Implement speech recognition with confidence scoring
3. Create intent classification patterns
4. Map intents to specific robot actions
5. Test with various voice commands
6. Evaluate recognition accuracy and response time

**Expected Outcome:**
- Working voice command system with 90%+ recognition accuracy in quiet environments
- Proper intent classification with 85%+ accuracy
- Appropriate robot action mapping
- Clear feedback to users about command processing

## Summary

Voice-to-Action interfaces provide the foundation for natural human-robot interaction:
- Speech recognition technology converts voice to text
- Intent classification understands user commands
- Action mapping converts intents to robot behaviors
- Proper audio preprocessing improves recognition accuracy
- Confidence scoring ensures reliable command processing

This chapter established the theoretical foundation and practical implementation skills needed to create effective voice-controlled robot systems.