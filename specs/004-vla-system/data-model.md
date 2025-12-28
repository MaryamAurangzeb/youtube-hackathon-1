# Data Model: Module 4 - Vision-Language-Action (VLA) System

**Feature**: 004-vla-system | **Date**: 2025-12-27 | **Plan**: [plan.md](./plan.md)

## Overview

This data model defines the key entities and relationships for the Vision-Language-Action (VLA) System educational module. The model focuses on the data structures that students will learn to work with when implementing VLA systems for humanoid robots.

## Core Entities

### VoiceCommand
Represents a user's natural language input to the VLA system.

**Attributes:**
- `id` (string): Unique identifier for the command
- `transcribedText` (string): The text transcribed from speech
- `confidenceScore` (float): Confidence level of speech recognition (0.0-1.0)
- `timestamp` (datetime): When the command was received
- `processingStatus` (enum): ['received', 'processing', 'processed', 'failed']
- `audioData` (binary): Raw audio data (optional, for processing)
- `userContext` (object): Information about the user giving the command

**Relationships:**
- 1 to 1 Intent: Each voice command maps to an intent
- 1 to many ActionSequences: Command may generate multiple action sequences

### Intent
Structured representation of what the robot should do based on the voice command.

**Attributes:**
- `id` (string): Unique identifier for the intent
- `intentType` (string): Type of action (e.g., 'navigation', 'manipulation', 'perception')
- `parameters` (object): Parameters for the action (e.g., destination, object name)
- `confidenceScore` (float): Confidence level of intent classification (0.0-1.0)
- `context` (object): Context information for the intent
- `validationStatus` (enum): ['valid', 'invalid', 'requires clarification']

**Relationships:**
- 1 to 1 VoiceCommand: Each intent comes from a voice command
- 1 to 1 TaskPlan: Intent may generate a task plan
- 1 to many ActionSequences: Intent may generate multiple action sequences

### ActionSequence
Executable plan derived from natural language command, consisting of ordered robot actions.

**Attributes:**
- `id` (string): Unique identifier for the action sequence
- `actions` (array): Ordered list of ROS 2 action calls
- `executionPriority` (integer): Priority level for execution (1-10)
- `estimatedDuration` (float): Estimated time to complete (in seconds)
- `robotCapabilitiesRequired` (array): List of required robot capabilities
- `executionStatus` (enum): ['pending', 'executing', 'completed', 'failed', 'cancelled']
- `feedback` (object): Execution feedback and results

**Relationships:**
- 1 to many Intent: Each action sequence comes from an intent
- 1 to many TaskPlans: Action sequence may be part of multiple task plans
- 1 to many RobotActions: Contains multiple individual robot actions

### TaskPlan
Detailed breakdown of complex commands into manageable steps with dependencies and sequencing.

**Attributes:**
- `id` (string): Unique identifier for the task plan
- `tasks` (array): List of sub-tasks with dependencies
- `dependencies` (array): Task dependency relationships
- `executionConstraints` (object): Constraints on task execution
- `successCriteria` (array): Conditions for successful completion
- `recoveryStrategies` (array): Strategies for handling failures
- `currentTaskIndex` (integer): Index of currently executing task

**Relationships:**
- 1 to 1 Intent: Each task plan comes from an intent
- 1 to many ActionSequences: Task plan contains multiple action sequences
- 1 to many RobotActions: Task plan coordinates multiple robot actions

### RobotAction
Individual robot action that corresponds to a ROS 2 action call.

**Attributes:**
- `id` (string): Unique identifier for the robot action
- `actionType` (string): Type of action (e.g., 'move_to_pose', 'pick_object', 'detect_person')
- `parameters` (object): Parameters for the ROS 2 action
- `rosActionName` (string): Name of the ROS 2 action interface
- `executionTimeout` (float): Maximum time to wait for completion (in seconds)
- `successConditions` (array): Conditions for successful completion
- `failureConditions` (array): Conditions that indicate failure
- `actionStatus` (enum): ['pending', 'executing', 'completed', 'failed', 'timeout']

**Relationships:**
- 1 to many ActionSequences: Each robot action belongs to an action sequence
- 1 to many TaskPlans: Robot action may be part of multiple task plans

## Module-Specific Entities

### VLAPipeline
Represents the complete Vision-Language-Action pipeline from voice input to robot execution.

**Attributes:**
- `id` (string): Unique identifier for the pipeline
- `pipelineStages` (array): ['voice_input', 'recognition', 'intent_classification', 'task_planning', 'action_execution']
- `currentStage` (string): Current stage of pipeline execution
- `pipelineStatus` (enum): ['idle', 'processing', 'executing', 'completed', 'failed']
- `executionHistory` (array): History of pipeline executions
- `configuration` (object): Pipeline configuration parameters

**Relationships:**
- 1 to many VoiceCommands: Pipeline processes multiple voice commands
- 1 to many RobotActions: Pipeline coordinates multiple robot actions

### StudentExercise
Educational exercise for students to practice VLA system concepts.

**Attributes:**
- `id` (string): Unique identifier for the exercise
- `title` (string): Title of the exercise
- `description` (string): Detailed description of the exercise
- `difficultyLevel` (enum): ['beginner', 'intermediate', 'advanced']
- `learningObjectives` (array): Learning objectives for the exercise
- `requiredComponents` (array): Components needed for the exercise
- `successCriteria` (array): Criteria for successful completion
- `estimatedTime` (integer): Estimated time to complete (in minutes)

**Relationships:**
- 1 to many VoiceCommands: Exercise may involve multiple command examples
- 1 to many RobotActions: Exercise may involve multiple robot actions

## Relationships Summary

```
VoiceCommand 1 → 1 Intent 1 → 1 TaskPlan
VoiceCommand 1 → * ActionSequence
Intent 1 → * ActionSequence
TaskPlan 1 → * ActionSequence
ActionSequence 1 → * RobotAction
TaskPlan 1 → * RobotAction
VLAPipeline 1 → * VoiceCommand
VLAPipeline 1 → * RobotAction
StudentExercise 1 → * VoiceCommand
StudentExercise 1 → * RobotAction
```

## Validation Rules

### VoiceCommand Validation
- `transcribedText` must not be empty
- `confidenceScore` must be between 0.0 and 1.0
- `timestamp` must be in the past or present
- `processingStatus` must be one of the defined enum values

### Intent Validation
- `intentType` must be a valid action type
- `confidenceScore` must be between 0.0 and 1.0
- `validationStatus` must be one of the defined enum values
- `parameters` must match the expected structure for the intent type

### ActionSequence Validation
- `actions` array must not be empty
- `executionPriority` must be between 1 and 10
- `estimatedDuration` must be positive
- `executionStatus` must be one of the defined enum values

### TaskPlan Validation
- `tasks` array must not be empty
- `dependencies` must form a valid directed acyclic graph
- `currentTaskIndex` must be within the bounds of the tasks array

### RobotAction Validation
- `actionType` must be a supported action type
- `executionTimeout` must be positive
- `actionStatus` must be one of the defined enum values

## State Transitions

### VoiceCommand States
```
received → processing → processed (success)
received → processing → failed (error)
```

### ActionSequence States
```
pending → executing → completed (success)
pending → executing → failed (error)
pending → executing → cancelled (by user)
```

### RobotAction States
```
pending → executing → completed (success)
pending → executing → failed (error)
pending → executing → timeout (timeout reached)
```

### VLAPipeline States
```
idle → processing → executing → completed (success)
idle → processing → executing → failed (error)
idle → processing → failed (at any stage)
```