# Quickstart Guide: Vision-Language-Action (VLA) System

**Feature**: 004-vla-system | **Date**: 2025-12-27 | **Plan**: [plan.md](./plan.md)

## Overview

This quickstart guide provides a rapid introduction to building Vision-Language-Action (VLA) systems for humanoid robots. It covers the essential components and concepts needed to create voice-controlled robots that can understand natural language commands and execute complex behaviors.

## Prerequisites

Before starting with the VLA system development, ensure you have:

### System Requirements
- **Operating System**: Ubuntu 20.04/22.04 or ROS 2 Humble Hawksbill compatible system
- **Memory**: 8GB RAM minimum (16GB recommended)
- **Storage**: 10GB free space for development environment
- **Internet Connection**: Required for initial setup and API access

### Software Dependencies
- **ROS 2 Humble Hawksbill**: Robot Operating System 2
- **Node.js**: Version 18+ for Docusaurus documentation
- **Python**: Version 3.8+ for VLA components
- **Git**: Version control system
- **Docker**: For containerized development (optional but recommended)

### Required Knowledge
- Basic understanding of ROS 2 concepts (covered in Module 1)
- Familiarity with Python programming
- Basic knowledge of speech recognition concepts
- Understanding of humanoid robot platforms (covered in previous modules)

## Setting Up the Development Environment

### 1. Install ROS 2 Humble Hawksbill

```bash
# Add ROS 2 repository
sudo apt update && sudo apt install -y curl gnupg lsb-release
curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key | sudo gpg --dearmor -o /usr/share/keyrings/ros-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(source /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# Install ROS 2 packages
sudo apt update
sudo apt install -y ros-humble-desktop ros-humble-ros-base
sudo apt install -y python3-colcon-common-extensions python3-rosdep
sudo rosdep init
rosdep update
```

### 2. Create ROS 2 Workspace for VLA Components

```bash
# Create workspace
mkdir -p ~/vla_ws/src
cd ~/vla_ws

# Source ROS 2 environment
source /opt/ros/humble/setup.bash

# Build workspace (initially empty)
colcon build --symlink-install
source install/setup.bash
```

### 3. Install Speech Recognition Dependencies

```bash
# Install Python packages for speech recognition
pip3 install openai-whisper vosk speechrecognition pyaudio

# Install audio system dependencies
sudo apt update
sudo apt install -y python3-pyaudio portaudio19-dev
```

### 4. Install Natural Language Processing Dependencies

```bash
# Install NLP packages
pip3 install openai spacy transformers torch

# Download spaCy model
python3 -m spacy download en_core_web_sm
```

## Basic VLA Pipeline Implementation

### 1. Create Voice Command Node

Create a basic node that captures and processes voice commands:

```python
# vla_voice_node.py
import rclpy
from rclpy.node import Node
import speech_recognition as sr
import threading
from std_msgs.msg import String

class VLAVoiceNode(Node):
    def __init__(self):
        super().__init__('vla_voice_node')

        # Create publisher for voice commands
        self.voice_pub = self.create_publisher(String, 'voice_command', 10)

        # Initialize speech recognizer
        self.recognizer = sr.Recognizer()
        self.microphone = sr.Microphone()

        # Adjust for ambient noise
        with self.microphone as source:
            self.recognizer.adjust_for_ambient_noise(source)

        # Start listening thread
        self.listening = True
        self.listen_thread = threading.Thread(target=self.listen_continuously)
        self.listen_thread.start()

        self.get_logger().info('VLA Voice Node initialized')

    def listen_continuously(self):
        """Continuously listen for voice commands"""
        while self.listening:
            try:
                with self.microphone as source:
                    self.get_logger().info('Listening for voice command...')
                    audio = self.recognizer.listen(source, timeout=5.0)

                # Recognize speech
                text = self.recognizer.recognize_google(audio)
                self.get_logger().info(f'Recognized: {text}')

                # Publish recognized text
                msg = String()
                msg.data = text
                self.voice_pub.publish(msg)

            except sr.WaitTimeoutError:
                # No speech detected, continue listening
                continue
            except sr.UnknownValueError:
                self.get_logger().warn('Could not understand audio')
                continue
            except sr.RequestError as e:
                self.get_logger().error(f'Error with speech recognition service: {e}')
                continue

def main(args=None):
    rclpy.init(args=args)
    voice_node = VLAVoiceNode()

    try:
        rclpy.spin(voice_node)
    except KeyboardInterrupt:
        pass
    finally:
        voice_node.listening = False
        voice_node.listen_thread.join()
        voice_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### 2. Create Intent Classification Node

Create a node that classifies voice commands into robot intents:

```python
# vla_intent_node.py
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
import json
import re

class VLAIntentNode(Node):
    def __init__(self):
        super().__init__('vla_intent_node')

        # Create subscriber for voice commands
        self.voice_sub = self.create_subscription(
            String,
            'voice_command',
            self.voice_callback,
            10
        )

        # Create publisher for intents
        self.intent_pub = self.create_publisher(String, 'robot_intent', 10)

        # Define intent patterns
        self.intent_patterns = {
            'navigation': [
                r'go to (.+)',
                r'move to (.+)',
                r'go (.+)',
                r'walk to (.+)',
                r'navigate to (.+)'
            ],
            'manipulation': [
                r'pick up (.+)',
                r'grab (.+)',
                r'take (.+)',
                r'get (.+)',
                r'lift (.+)'
            ],
            'perception': [
                r'find (.+)',
                r'search for (.+)',
                r'look for (.+)',
                r'detect (.+)',
                r'see (.+)'
            ]
        }

        self.get_logger().info('VLA Intent Node initialized')

    def voice_callback(self, msg):
        """Process voice command and classify intent"""
        command = msg.data.lower()

        intent = self.classify_intent(command)

        if intent:
            # Publish intent with parameters
            intent_msg = String()
            intent_msg.data = json.dumps(intent)
            self.intent_pub.publish(intent_msg)
            self.get_logger().info(f'Intent classified: {intent}')
        else:
            self.get_logger().warn(f'Could not classify intent for: {command}')

    def classify_intent(self, command):
        """Classify command into intent with parameters"""
        for intent_type, patterns in self.intent_patterns.items():
            for pattern in patterns:
                match = re.search(pattern, command)
                if match:
                    parameters = match.groups()
                    return {
                        'type': intent_type,
                        'parameters': parameters,
                        'original_command': command
                    }
        return None

def main(args=None):
    rclpy.init(args=args)
    intent_node = VLAIntentNode()

    try:
        rclpy.spin(intent_node)
    except KeyboardInterrupt:
        pass
    finally:
        intent_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### 3. Create Simple Action Execution Node

Create a node that executes basic robot actions based on intents:

```python
# vla_action_node.py
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
import json
import time

class VLAActionNode(Node):
    def __init__(self):
        super().__init__('vla_action_node')

        # Create subscriber for intents
        self.intent_sub = self.create_subscription(
            String,
            'robot_intent',
            self.intent_callback,
            10
        )

        self.get_logger().info('VLA Action Node initialized')

    def intent_callback(self, msg):
        """Execute action based on intent"""
        try:
            intent_data = json.loads(msg.data)
            intent_type = intent_data['type']
            parameters = intent_data['parameters']

            self.get_logger().info(f'Executing {intent_type} action with parameters: {parameters}')

            # Execute action based on intent type
            if intent_type == 'navigation':
                self.execute_navigation(parameters[0] if parameters else 'unknown location')
            elif intent_type == 'manipulation':
                self.execute_manipulation(parameters[0] if parameters else 'unknown object')
            elif intent_type == 'perception':
                self.execute_perception(parameters[0] if parameters else 'unknown target')
            else:
                self.get_logger().warn(f'Unknown intent type: {intent_type}')

        except json.JSONDecodeError:
            self.get_logger().error(f'Invalid JSON in intent message: {msg.data}')
        except Exception as e:
            self.get_logger().error(f'Error executing action: {str(e)}')

    def execute_navigation(self, target_location):
        """Execute navigation action"""
        self.get_logger().info(f'Navigating to {target_location}')
        # In a real implementation, this would send goals to navigation system
        time.sleep(2)  # Simulate navigation time
        self.get_logger().info(f'Reached {target_location}')

    def execute_manipulation(self, target_object):
        """Execute manipulation action"""
        self.get_logger().info(f'Attempting to manipulate {target_object}')
        # In a real implementation, this would send goals to manipulation system
        time.sleep(2)  # Simulate manipulation time
        self.get_logger().info(f'Manipulation of {target_object} completed')

    def execute_perception(self, target_object):
        """Execute perception action"""
        self.get_logger().info(f'Looking for {target_object}')
        # In a real implementation, this would use perception system
        time.sleep(1)  # Simulate perception time
        self.get_logger().info(f'Found {target_object}')

def main(args=None):
    rclpy.init(args=args)
    action_node = VLAActionNode()

    try:
        rclpy.spin(action_node)
    except KeyboardInterrupt:
        pass
    finally:
        action_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Running the Basic VLA System

### 1. Launch the VLA Nodes

Create a launch file to start all VLA components:

```xml
<!-- vla_system_launch.py -->
from launch import LaunchDescription
from launch_ros.actions import Node
from ament_index_python.packages import get_package_share_directory
import os

def generate_launch_description():
    # Voice node
    voice_node = Node(
        package='your_robot_package',
        executable='vla_voice_node',
        name='vla_voice_node',
        output='screen'
    )

    # Intent node
    intent_node = Node(
        package='your_robot_package',
        executable='vla_intent_node',
        name='vla_intent_node',
        output='screen'
    )

    # Action node
    action_node = Node(
        package='your_robot_package',
        executable='vla_action_node',
        name='vla_action_node',
        output='screen'
    )

    return LaunchDescription([
        voice_node,
        intent_node,
        action_node
    ])
```

### 2. Test the System

1. Open a new terminal and source ROS 2:
```bash
source /opt/ros/humble/setup.bash
cd ~/vla_ws
source install/setup.bash
```

2. Run the launch file:
```bash
ros2 launch your_robot_package vla_system_launch.py
```

3. Speak voice commands like:
   - "Go to the kitchen"
   - "Find the red ball"
   - "Pick up the cup"

## Next Steps

### 1. Enhance Speech Recognition
- Add confidence scoring and rejection thresholds
- Implement multiple speech recognition models for comparison
- Add noise reduction and preprocessing

### 2. Improve Intent Classification
- Use more sophisticated NLP techniques
- Add context awareness
- Implement fallback strategies for unrecognized commands

### 3. Advanced Action Planning
- Implement complex task decomposition
- Add safety constraints and validation
- Integrate with actual robot hardware

### 4. Complete VLA Pipeline
- Add feedback mechanisms
- Implement error handling and recovery
- Create comprehensive testing framework

## Troubleshooting

### Common Issues

**Microphone Not Detected**
- Check microphone permissions and connections
- Verify audio system: `arecord -l`
- Test with: `rec test.wav`

**Speech Recognition Errors**
- Ensure good audio quality
- Check internet connection for cloud-based recognition
- Verify microphone volume levels

**ROS 2 Communication Issues**
- Verify ROS 2 domain ID: `echo $ROS_DOMAIN_ID`
- Check network configuration for multi-robot setups
- Confirm all nodes are on the same network

### Getting Help

- Check ROS 2 documentation: https://docs.ros.org/
- Speech recognition tutorials: https://github.com/Uberi/speech_recognition
- VLA system examples: [Documentation link to be added]