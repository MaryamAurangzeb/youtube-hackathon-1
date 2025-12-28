---
sidebar_position: 3
---

# Python Agents with ROS 2 Integration

This chapter explores how to integrate Python agents with ROS 2 systems using the rclpy client library. Python integration is crucial for bridging AI and machine learning algorithms with robotic systems.

## Introduction to rclpy

**rclpy** is the Python client library for ROS 2. It provides Python bindings for the ROS 2 middleware, allowing Python programs to interact with the ROS 2 ecosystem. rclpy enables Python developers to create nodes, publish and subscribe to topics, provide and call services, and work with actions.

Key features of rclpy:
- **Native Python API**: Designed specifically for Python developers
- **ROS 2 Standards**: Follows ROS 2 communication patterns and conventions
- **Cross-language Compatibility**: Works seamlessly with nodes written in other languages
- **Modern Python Support**: Compatible with Python 3.5+ and follows Python best practices

### Installation and Setup

To use rclpy, you need to have ROS 2 installed on your system. The library is typically included with a standard ROS 2 installation.

```bash
# Make sure ROS 2 environment is sourced
source /opt/ros/humble/setup.bash  # Replace 'humble' with your ROS 2 distribution

# Verify rclpy is available
python3 -c "import rclpy; print('rclpy is available')"
```

## Creating Python Nodes with rclpy

A Python node using rclpy follows a standard structure:

1. Initialize the ROS 2 client library
2. Create a node instance
3. Define publishers, subscribers, services, or actions
4. Enter the spinning loop to process callbacks
5. Clean up resources when done

### Basic Node Structure

```python
import rclpy
from rclpy.node import Node

class MyPythonNode(Node):
    def __init__(self):
        super().__init__('node_name')
        # Initialize publishers, subscribers, services, etc. here

    # Define callbacks and methods here

def main(args=None):
    rclpy.init(args=args)
    node = MyPythonNode()

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Bridging Python/AI Agents to ROS Controllers

One of the key applications of Python-ROS integration is bridging AI agents with ROS controllers. This allows sophisticated algorithms written in Python to interact with the robotic system.

### AI Agent Integration Pattern

```python
import rclpy
from rclpy.node import Node
import numpy as np
from std_msgs.msg import Float32MultiArray
from geometry_msgs.msg import Twist

class AIAgentNode(Node):
    def __init__(self):
        super().__init__('ai_agent_node')

        # Subscribe to sensor data
        self.sensor_subscription = self.create_subscription(
            Float32MultiArray,
            'sensor_data',
            self.sensor_callback,
            10
        )

        # Publish commands to robot
        self.command_publisher = self.create_publisher(
            Twist,
            'cmd_vel',
            10
        )

        # Timer for AI processing
        self.timer = self.create_timer(0.1, self.ai_processing_callback)

        # AI agent state
        self.sensor_data = None
        self.ai_model = self.initialize_ai_model()

    def sensor_callback(self, msg):
        """Receive sensor data from the robot"""
        self.sensor_data = np.array(msg.data)

    def ai_processing_callback(self):
        """Process data with AI agent and send commands"""
        if self.sensor_data is not None:
            # Process with AI model
            action = self.ai_model.predict(self.sensor_data)

            # Convert to ROS message
            cmd_msg = Twist()
            cmd_msg.linear.x = action[0]
            cmd_msg.angular.z = action[1]

            # Publish command
            self.command_publisher.publish(cmd_msg)

    def initialize_ai_model(self):
        """Initialize your AI model here"""
        # This could be a neural network, reinforcement learning agent, etc.
        pass

def main(args=None):
    rclpy.init(args=args)
    ai_agent = AIAgentNode()

    try:
        rclpy.spin(ai_agent)
    except KeyboardInterrupt:
        pass
    finally:
        ai_agent.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Service Server Example

Creating a service server in Python allows other nodes to request specific operations from your Python node:

```python
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class MinimalService(Node):
    def __init__(self):
        super().__init__('minimal_service')
        self.srv = self.create_service(
            AddTwoInts,
            'add_two_ints',
            self.add_two_ints_callback
        )

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(
            'Incoming request\na: %d b: %d' % (request.a, request.b)
        )
        return response

def main(args=None):
    rclpy.init(args=args)
    minimal_service = MinimalService()

    try:
        rclpy.spin(minimal_service)
    except KeyboardInterrupt:
        pass
    finally:
        minimal_service.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Service Client Example

Creating a service client allows your Python node to request operations from other nodes:

```python
import sys
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class MinimalClient(Node):
    def __init__(self):
        super().__init__('minimal_client')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')

        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('Service not available, waiting again...')

        self.req = AddTwoInts.Request()

    def send_request(self, a, b):
        self.req.a = a
        self.req.b = b
        future = self.cli.call_async(self.req)

        # Wait for response
        rclpy.spin_until_future_complete(self, future)
        return future.result()

def main(args=None):
    rclpy.init(args=args)
    minimal_client = MinimalClient()

    # Get values from command line arguments
    a = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    b = int(sys.argv[2]) if len(sys.argv) > 2 else 2

    response = minimal_client.send_request(a, b)

    if response:
        minimal_client.get_logger().info(
            'Result of add_two_ints: %d + %d = %d' %
            (a, b, response.sum)
        )
    else:
        minimal_client.get_logger().info('Service call failed')

    minimal_client.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Publishers and Subscribers in Python

### Publisher Implementation

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
import time

class DataPublisher(Node):
    def __init__(self):
        super().__init__('data_publisher')
        self.publisher = self.create_publisher(String, 'data_topic', 10)
        self.timer = self.create_timer(0.5, self.timer_callback)
        self.counter = 0

    def timer_callback(self):
        msg = String()
        msg.data = f'Data message {self.counter}: {time.time()}'
        self.publisher.publish(msg)
        self.get_logger().info(f'Published: {msg.data}')
        self.counter += 1

def main(args=None):
    rclpy.init(args=args)
    publisher = DataPublisher()

    try:
        rclpy.spin(publisher)
    except KeyboardInterrupt:
        pass
    finally:
        publisher.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Subscriber Implementation

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class DataSubscriber(Node):
    def __init__(self):
        super().__init__('data_subscriber')
        self.subscription = self.create_subscription(
            String,
            'data_topic',
            self.listener_callback,
            10
        )
        self.subscription  # Prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info(f'Received: {msg.data}')

def main(args=None):
    rclpy.init(args=args)
    subscriber = DataSubscriber()

    try:
        rclpy.spin(subscriber)
    except KeyboardInterrupt:
        pass
    finally:
        subscriber.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Python Agent Bridging Concepts

### State Management

When bridging Python agents to ROS systems, proper state management is crucial:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import Float32MultiArray
from geometry_msgs.msg import Twist
import threading

class StatefulAgentNode(Node):
    def __init__(self):
        super().__init__('stateful_agent_node')

        # Thread-safe state management
        self._lock = threading.RLock()
        self._agent_state = {
            'sensor_data': None,
            'agent_memory': [],
            'current_goal': None,
            'action_history': []
        }

        # Publishers and subscribers
        self.cmd_publisher = self.create_publisher(Twist, 'cmd_vel', 10)
        self.sensor_sub = self.create_subscription(
            Float32MultiArray, 'sensor_input', self.sensor_callback, 10
        )

        # Timer for agent processing
        self.agent_timer = self.create_timer(0.1, self.agent_step)

    def sensor_callback(self, msg):
        with self._lock:
            self._agent_state['sensor_data'] = list(msg.data)

    def agent_step(self):
        with self._lock:
            if self._agent_state['sensor_data'] is not None:
                # Process with agent
                action = self.compute_action(self._agent_state['sensor_data'])

                # Publish action
                cmd_msg = Twist()
                cmd_msg.linear.x = action[0]
                cmd_msg.angular.z = action[1]
                self.cmd_publisher.publish(cmd_msg)

                # Update state
                self._agent_state['action_history'].append(action)

    def compute_action(self, sensor_data):
        # Your AI agent logic here
        # This could implement reinforcement learning, neural networks, etc.
        return [0.5, 0.1]  # Example action
```

## Theory → Implementation → Applications Flow

### Theory
Python-ROS integration enables the connection of high-level AI and machine learning algorithms with low-level robotic systems. The rclpy library provides the necessary abstractions to implement this bridge effectively.

### Implementation
The examples demonstrate how to create nodes that can act as bridges between Python-based AI agents and ROS-based robotic controllers, using publishers, subscribers, services, and proper state management.

### Applications
This integration pattern is essential for modern robotics applications where AI algorithms need to interact with physical robots, such as autonomous navigation, robotic manipulation, and adaptive control systems.

## Learning Outcomes

After completing this chapter, you should be able to:
1. Create Python nodes using rclpy
2. Implement publishers, subscribers, services, and clients in Python
3. Bridge AI agents to ROS controllers
4. Manage state effectively in Python ROS nodes
5. Handle service requests and responses in Python

## Practical Exercises

1. Create a Python node that subscribes to sensor data and publishes velocity commands based on a simple control algorithm
2. Implement a service that takes sensor readings as input and returns a calculated action
3. Create a Python agent that learns to navigate using reinforcement learning principles
4. Implement a multi-threaded Python node that processes data from multiple sensors simultaneously