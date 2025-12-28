# API Contract: Vision-Language-Action (VLA) System

**Feature**: 004-vla-system | **Date**: 2025-12-27 | **Plan**: [plan.md](../plan.md)

## Overview

This document defines the API contracts for the Vision-Language-Action (VLA) system components. These contracts specify the interfaces that students will learn to implement when building VLA systems for humanoid robots.

## Voice Command Interface

### Voice Command Recognition Service

**Purpose**: Convert speech input to text with confidence scoring

**Input**:
- Audio data (binary, WAV format recommended)
- Configuration parameters (language, model, etc.)

**Output**:
- Transcribed text (string)
- Confidence score (float, 0.0-1.0)
- Processing status (enum: success, error, timeout)
- Alternative transcriptions (array of strings, optional)

**Success Criteria**:
- Response time under 2 seconds for typical utterances
- Accuracy above 90% in quiet environments
- Proper handling of various accents and speech patterns

**Error Conditions**:
- Audio data too noisy or unclear
- Audio format not supported
- Service unavailable or timeout

### Intent Classification Service

**Purpose**: Convert transcribed text to structured robot intent

**Input**:
- Transcribed text (string)
- Context information (object, optional)
- User preferences (object, optional)

**Output**:
- Intent type (string: navigation, manipulation, perception, etc.)
- Parameters (object: specific to intent type)
- Confidence score (float, 0.0-1.0)
- Processing status (enum: success, ambiguous, error)

**Success Criteria**:
- Correct intent classification above 85% accuracy
- Response time under 1 second
- Proper handling of ambiguous commands

**Error Conditions**:
- Command not understood
- Multiple possible interpretations
- Context information insufficient

## Action Planning Interface

### Task Decomposition Service

**Purpose**: Break down complex commands into executable sub-tasks

**Input**:
- Intent object (type, parameters, confidence)
- Robot capabilities (array of strings)
- Environmental constraints (object)
- Execution context (object)

**Output**:
- Task plan (array of sub-tasks with dependencies)
- Estimated execution time (float, seconds)
- Required resources (array of strings)
- Success probability (float, 0.0-1.0)

**Success Criteria**:
- Task decomposition accuracy above 80%
- Response time under 1 second for simple plans
- Proper handling of task dependencies

**Error Conditions**:
- Task physically impossible for robot
- Environmental constraints prevent execution
- Missing robot capabilities

### Action Sequence Generator

**Purpose**: Convert task plan to ROS 2 action sequence

**Input**:
- Task plan (array of sub-tasks)
- Robot configuration (object)
- Execution constraints (object)

**Output**:
- ROS 2 action sequence (array of action objects)
- Execution parameters (object)
- Validation results (object)

**Success Criteria**:
- Valid ROS 2 action sequence generation
- Proper validation of action feasibility
- Response time under 500ms

**Error Conditions**:
- Invalid task plan format
- Robot configuration mismatch
- Action sequence validation failure

## Robot Execution Interface

### Action Execution Service

**Purpose**: Execute ROS 2 action sequence on robot platform

**Input**:
- ROS 2 action sequence (array of action objects)
- Execution parameters (object)
- Timeout values (object)

**Output**:
- Execution status (enum: pending, executing, completed, failed)
- Progress feedback (object)
- Result summary (object)
- Error details (string, if applicable)

**Success Criteria**:
- Action execution success rate above 80%
- Proper feedback during execution
- Graceful error handling

**Error Conditions**:
- Robot unavailable or offline
- Action execution timeout
- Physical constraints violated
- Safety limits exceeded

### Action Monitoring Service

**Purpose**: Monitor ongoing action execution and provide feedback

**Input**:
- Execution ID (string)
- Monitoring parameters (object)

**Output**:
- Current execution status (enum: pending, executing, completed, failed, cancelled)
- Progress percentage (float, 0.0-1.0)
- Estimated time remaining (float, seconds)
- Current action details (object)
- Feedback messages (array of strings)

**Success Criteria**:
- Real-time status updates
- Accurate progress reporting
- Prompt error detection

**Error Conditions**:
- Execution ID not found
- Monitoring service unavailable
- Robot communication lost

## VLA Pipeline Interface

### End-to-End VLA Service

**Purpose**: Complete VLA pipeline from voice input to robot execution

**Input**:
- Voice command (audio data or transcribed text)
- Execution context (object)
- User preferences (object)

**Output**:
- Pipeline execution ID (string)
- Initial processing status (enum: accepted, rejected)
- Estimated total time (float, seconds)

**Success Criteria**:
- Complete pipeline execution
- Proper error handling at any stage
- User feedback at each stage

**Error Conditions**:
- Voice input not understood
- Intent not achievable
- Robot execution failed

### Pipeline Status Service

**Purpose**: Query status of ongoing VLA pipeline execution

**Input**:
- Pipeline execution ID (string)
- Detail level (enum: basic, detailed, full)

**Output**:
- Pipeline status (enum: idle, voice_processing, intent_classification, task_planning, action_execution, completed, failed)
- Current stage details (object)
- Overall progress (float, 0.0-1.0)
- Stage-specific results (object)
- Error information (object, if applicable)

**Success Criteria**:
- Accurate status reporting
- Consistent progress tracking
- Clear error information

**Error Conditions**:
- Pipeline ID not found
- Service unavailable
- Invalid detail level

## Data Models

### Voice Command Object
```json
{
  "id": "string",
  "transcribedText": "string",
  "confidenceScore": "float",
  "timestamp": "datetime",
  "processingStatus": "enum",
  "userContext": "object"
}
```

### Intent Object
```json
{
  "id": "string",
  "intentType": "string",
  "parameters": "object",
  "confidenceScore": "float",
  "context": "object",
  "validationStatus": "enum"
}
```

### Action Sequence Object
```json
{
  "id": "string",
  "actions": "array",
  "executionPriority": "integer",
  "estimatedDuration": "float",
  "robotCapabilitiesRequired": "array",
  "executionStatus": "enum",
  "feedback": "object"
}
```

### Task Plan Object
```json
{
  "id": "string",
  "tasks": "array",
  "dependencies": "array",
  "executionConstraints": "object",
  "successCriteria": "array",
  "recoveryStrategies": "array",
  "currentTaskIndex": "integer"
}
```

## Quality of Service Requirements

### Performance
- Voice-to-action processing: < 2 seconds
- Intent classification: < 1 second
- Task planning: < 1 second
- Action execution feedback: < 500ms

### Reliability
- Service availability: > 95%
- Proper error handling for all failure modes
- Graceful degradation when components unavailable

### Security
- Authentication for privileged actions
- Input validation to prevent injection attacks
- Privacy protection for voice data

## Testing Requirements

### Functional Tests
- Voice recognition accuracy validation
- Intent classification correctness
- Task planning completeness
- Action execution success rate

### Integration Tests
- End-to-end VLA pipeline validation
- Error handling verification
- Performance under load testing

### Edge Case Tests
- Noisy environment handling
- Multiple simultaneous commands
- Invalid input validation
- Service failure scenarios